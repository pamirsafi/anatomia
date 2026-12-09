// Anatomia Build: BodyParts3D-OBJ -> vereinfachtes, komprimiertes GLB + structures.json
// Aufruf: node build.mjs <bp3d-ordner>
import fs from 'node:fs';
import path from 'node:path';
import { Document, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { quantize, reorder, meshopt } from '@gltf-transform/functions';
import { MeshoptSimplifier, MeshoptEncoder } from 'meshoptimizer';
import { describeElement, SYSTEMS } from './terms.mjs';

const SRC = process.argv[2];
const OUT = path.resolve(import.meta.dirname, '..', 'app', 'data');
const DIRS = ['obj/partof_BP3D_4.0_obj_99', 'isa/isa_BP3D_4.0_obj_99'].map((d) => path.join(SRC, d));

await MeshoptSimplifier.ready;
await MeshoptEncoder.ready;

/* 1) Elemente einlesen (dedupliziert nach FJ-ID) */
const files = new Map();
for (const d of DIRS) {
  if (!fs.existsSync(d)) { console.warn('fehlt:', d); continue; }
  for (const f of fs.readdirSync(d)) if (f.endsWith('.obj') && !files.has(f)) files.set(f, path.join(d, f));
}
console.log('OBJ-Dateien:', files.size);

function parseObj(txt) {
  const name = (/English name\s*:\s*(.+)/.exec(txt) || [])[1]?.trim() || '';
  const concept = (/Concept ID\s*:\s*(\S+)/.exec(txt) || [])[1] || '';
  const pos = []; const idx = [];
  let i = 0; const n = txt.length;
  while (i < n) {
    let e = txt.indexOf('\n', i); if (e < 0) e = n;
    if (txt.charCodeAt(i) === 118 && txt.charCodeAt(i + 1) === 32) { // 'v '
      const p = txt.slice(i + 2, e).trim().split(/\s+/);
      // BodyParts3D: Z oben, -Y vorne (mm) -> three: Y oben, +Z vorne
      pos.push(+p[0], +p[2], -p[1]);
    } else if (txt.charCodeAt(i) === 102 && txt.charCodeAt(i + 1) === 32) { // 'f '
      const p = txt.slice(i + 2, e).trim().split(/\s+/).map((s) => parseInt(s, 10) - 1);
      for (let k = 1; k + 1 < p.length; k++) idx.push(p[0], p[k], p[k + 1]);
    }
    i = e + 1;
  }
  return { name, concept, pos, idx };
}

/* 2) Elemente benennen/klassifizieren und zu Strukturen gruppieren */
const groups = new Map(); // itemId -> {item, parts:[]}
let skipped = 0;
for (const [f, p] of files) {
  const txt = fs.readFileSync(p, 'utf8');
  const el = parseObj(txt);
  if (!el.name || el.name.startsWith('#')) {
    // kaputter Header (bei wenigen Dateien) – Namen aus Konzept-Liste nachschlagen
    el.name = el.name.startsWith('#') ? '' : el.name;
  }
  const item = describeElement(el.name, el.concept, f.replace('.obj', ''));
  if (!item) { skipped++; continue; }
  if (!groups.has(item.id)) groups.set(item.id, { item, parts: [] });
  groups.get(item.id).parts.push(el);
}
console.log('Strukturen:', groups.size, 'übersprungen:', skipped);

/* 3) Geometrie zusammenführen, vereinfachen */
function mergeParts(parts) {
  let vCount = 0; const P = []; const I = [];
  for (const pt of parts) {
    for (const v of pt.pos) P.push(v);
    for (const ix of pt.idx) I.push(ix + vCount);
    vCount += pt.pos.length / 3;
  }
  return { pos: new Float32Array(P), idx: new Uint32Array(I) };
}
function weld(pos, idx) {
  const map = new Map(); const remap = new Uint32Array(pos.length / 3); const out = [];
  for (let v = 0; v < pos.length / 3; v++) {
    const k = `${Math.round(pos[v * 3] * 50)},${Math.round(pos[v * 3 + 1] * 50)},${Math.round(pos[v * 3 + 2] * 50)}`;
    let j = map.get(k);
    if (j === undefined) { j = out.length / 3; map.set(k, j); out.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]); }
    remap[v] = j;
  }
  const ni = new Uint32Array(idx.length);
  for (let i = 0; i < idx.length; i++) ni[i] = remap[idx[i]];
  return { pos: new Float32Array(out), idx: ni };
}
function compact(pos, idx) {
  const used = new Int32Array(pos.length / 3).fill(-1); const P = []; const I = new Uint32Array(idx.length);
  for (let i = 0; i < idx.length; i++) {
    let j = used[idx[i]];
    if (j < 0) { j = used[idx[i]] = P.length / 3; P.push(pos[idx[i] * 3], pos[idx[i] * 3 + 1], pos[idx[i] * 3 + 2]); }
    I[i] = j;
  }
  return { pos: new Float32Array(P), idx: I };
}

const doc = new Document();
const buffer = doc.createBuffer();
const scene = doc.createScene('Anatomia');
let trisIn = 0, trisOut = 0;
const items = [];
for (const [id, g] of groups) {
  let { pos, idx } = weld(...Object.values(mergeParts(g.parts)));
  trisIn += idx.length / 3;
  const tris = idx.length / 3;
  // Ziel: kleine Teile kaum, große stark vereinfachen
  const ratio = tris > 60000 ? 0.08 : tris > 20000 ? 0.12 : tris > 6000 ? 0.2 : tris > 1500 ? 0.35 : 0.7;
  const target = Math.max(Math.min(tris, 240), Math.floor(tris * ratio)) * 3;
  if (target < idx.length) {
    const [simp] = MeshoptSimplifier.simplify(idx, pos, 3, target, 0.02, ['LockBorder']);
    if (simp.length >= 36) idx = simp;
  }
  ({ pos, idx } = compact(pos, idx));
  trisOut += idx.length / 3;
  const posAcc = doc.createAccessor().setType('VEC3').setArray(pos).setBuffer(buffer);
  const idxAcc = doc.createAccessor().setType('SCALAR').setArray(pos.length / 3 < 65535 ? new Uint16Array(idx) : idx).setBuffer(buffer);
  const prim = doc.createPrimitive().setAttribute('POSITION', posAcc).setIndices(idxAcc);
  const mesh = doc.createMesh(id).addPrimitive(prim);
  scene.addChild(doc.createNode(id).setMesh(mesh));
  items.push(g.item);
}
console.log(`Dreiecke: ${trisIn} -> ${trisOut}`);

/* 4) Paare (links/rechts) verknüpfen */
const byBase = new Map();
for (const it of items) if (it.side) { const k = it.base; if (!byBase.has(k)) byBase.set(k, []); byBase.get(k).push(it); }
for (const arr of byBase.values()) if (arr.length === 2 && arr[0].side !== arr[1].side) { arr[0].pair = arr[1].id; arr[1].pair = arr[0].id; }

/* 5) Schreiben */
doc.createExtension(KHRMeshQuantization).setRequired(true);
doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
await doc.transform(reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14 }), meshopt({ encoder: MeshoptEncoder, level: 'high' }));
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
fs.mkdirSync(OUT, { recursive: true });
const glb = await io.writeBinary(doc);
fs.writeFileSync(path.join(OUT, 'anatomia.glb'), glb);

const clean = items.map(({ base, ...r }) => r).sort((a, b) => a.sys.localeCompare(b.sys) || a.de.localeCompare(b.de, 'de'));
fs.writeFileSync(path.join(OUT, 'structures.json'), JSON.stringify({ version: 1, glbBytes: glb.byteLength, systems: SYSTEMS, items: clean }));
const bySys = {}; for (const it of clean) bySys[it.sys] = (bySys[it.sys] || 0) + 1;
console.log('GLB', (glb.byteLength / 1048576).toFixed(2), 'MB', bySys);
const untranslated = clean.filter((i) => i.auto).length;
console.log('ohne kuratierte Übersetzung:', untranslated);

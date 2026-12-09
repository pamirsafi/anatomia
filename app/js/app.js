import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const $ = (s) => document.querySelector(s);
const isTouch = matchMedia('(hover: none)').matches;
const DATA_VERSION = '1';

/* ---------- Renderer & Szene ---------- */
const canvas = $('#scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;

const camera = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, 1, 20000);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.rotateSpeed = 0.7;
controls.zoomSpeed = 0.9;
controls.screenSpacePanning = true;
controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x1a1f33, 0.9));
const key = new THREE.DirectionalLight(0xfff3e6, 2.2); key.position.set(600, 1400, 1200); scene.add(key);
const fill = new THREE.DirectionalLight(0xb8c8ff, 0.7); fill.position.set(-900, 400, 600); scene.add(fill);
const rim = new THREE.DirectionalLight(0x9fe8ff, 1.6); rim.position.set(-300, 900, -1400); scene.add(rim);

// weicher Lichtschein unter den Füßen
function makeGlow() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(124,212,200,0.35)'); grd.addColorStop(0.45, 'rgba(120,140,255,0.10)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = -1;
  return m;
}
const glow = makeGlow(); scene.add(glow);

/* ---------- Zustand ---------- */
const state = {
  data: null,
  items: new Map(),      // id -> item (aus structures.json)
  meshes: new Map(),     // id -> Mesh
  systems: new Map(),    // key -> {def, on, opacity, count}
  selected: null,
  isolated: null,
  xray: false,
  viewIdx: 0,
  quiz: null,
  bodyCenter: new THREE.Vector3(),
  bodySize: 1700,
};

/* ---------- Materialien ---------- */
const matCache = new Map();
function baseMaterial(sysKey, color) {
  const k = sysKey + '|' + color;
  if (matCache.has(k)) return matCache.get(k);
  const sys = state.systems.get(sysKey).def;
  const p = sys.material || {};
  const m = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness: p.roughness ?? 0.5,
    metalness: 0,
    clearcoat: p.clearcoat ?? 0.15,
    clearcoatRoughness: 0.45,
    sheen: p.sheen ?? 0,
    sheenColor: new THREE.Color(p.sheenColor || '#ffffff'),
    sheenRoughness: 0.6,
    side: THREE.FrontSide,
  });
  m.userData.sys = sysKey;
  matCache.set(k, m);
  applyOpacity(m, state.systems.get(sysKey).opacity);
  return m;
}
function applyOpacity(m, o) {
  m.opacity = o; m.transparent = o < 0.999; m.depthWrite = o >= 0.999; m.needsUpdate = true;
}

const ghostMat = new THREE.ShaderMaterial({
  uniforms: { color: { value: new THREE.Color('#8fd8ff') }, strength: { value: 0.55 } },
  vertexShader: `varying vec3 vN; varying vec3 vV;
    void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `uniform vec3 color; uniform float strength; varying vec3 vN; varying vec3 vV;
    void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.4); gl_FragColor = vec4(color, f*strength + 0.015); }`,
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
});

const selMat = new THREE.MeshPhysicalMaterial({ color: '#7cd4c8', emissive: '#2bb3a3', emissiveIntensity: 0.55, roughness: 0.35, clearcoat: 0.6 });
const quizOkMat = new THREE.MeshPhysicalMaterial({ color: '#5fe0a5', emissive: '#1f9e66', emissiveIntensity: 0.7, roughness: 0.4 });
const quizBadMat = new THREE.MeshPhysicalMaterial({ color: '#ff6b7a', emissive: '#a5212f', emissiveIntensity: 0.7, roughness: 0.4 });

/* ---------- Laden ---------- */
const progressBar = $('#progress-bar'), progressText = $('#progress-text');
async function load() {
  const data = await fetch(`data/structures.json?v=${DATA_VERSION}`).then((r) => r.json());
  state.data = data;
  for (const s of data.systems) state.systems.set(s.key, { def: s, on: s.defaultOn !== false, opacity: 1, count: 0 });
  for (const it of data.items) { it._n = norm([it.de, it.la, it.en, ...(it.syn || [])].join(' ')); state.items.set(it.id, it); }

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await new Promise((res, rej) => loader.load(`data/anatomia.glb?v=${DATA_VERSION}`, res, (e) => {
    const total = e.total || data.glbBytes || 1;
    const p = Math.min(1, e.loaded / total);
    progressBar.style.width = (p * 100).toFixed(1) + '%';
    progressText.textContent = `Lade 3D-Modell … ${(e.loaded / 1048576).toFixed(1)} MB`;
  }, rej));

  progressText.textContent = 'Bereite Szene vor …';
  const root = gltf.scene;
  root.traverse((o) => {
    if (!o.isMesh) return;
    const it = state.items.get(o.name);
    if (!it) { o.visible = false; return; }
    o.geometry.computeBoundingSphere();
    if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
    o.userData.id = it.id;
    o.matrixAutoUpdate = false; o.updateMatrix();
    state.meshes.set(it.id, o);
    state.systems.get(it.sys).count++;
    it.hidden = false; it.ghost = false;
  });
  scene.add(root);
  root.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(root);
  box.getCenter(state.bodyCenter);
  state.bodySize = box.getSize(new THREE.Vector3()).y;
  glow.position.set(state.bodyCenter.x, box.min.y - 2, state.bodyCenter.z);
  glow.scale.setScalar(state.bodySize * 0.55);
  controls.minDistance = 40;
  controls.maxDistance = state.bodySize * 4;

  buildSystemsUI();
  buildQuizUI();
  refreshAll();
  setView(0, false);
  $('#loader').classList.add('done');
  setTimeout(() => $('#loader').remove(), 800);

  const m = /#s=([\w-]+)/.exec(location.hash);
  if (m && state.items.has(m[1])) select(m[1], { focus: true });
}

/* ---------- Darstellung aktualisieren ---------- */
function materialFor(it) {
  if (state.quiz?.flash?.id === it.id) return state.quiz.flash.ok ? quizOkMat : quizBadMat;
  if (state.selected === it.id) return selMat;
  const ghosted = it.ghost || state.xray || (state.isolated && !state.isolated.has(it.id));
  if (ghosted) return ghostMat;
  return baseMaterial(it.sys, it.color || state.systems.get(it.sys).def.color);
}
function refreshItem(it) {
  const m = state.meshes.get(it.id); if (!m) return;
  const sys = state.systems.get(it.sys);
  const isolatedIn = state.isolated && state.isolated.has(it.id);
  m.visible = !it.hidden && (sys.on || isolatedIn || state.selected === it.id);
  m.material = materialFor(it);
  m.renderOrder = m.material === ghostMat ? 2 : (m.material.transparent ? 1 : 0);
}
function refreshAll() { for (const it of state.items.values()) refreshItem(it); }

/* ---------- Systeme ---------- */
function buildSystemsUI() {
  const nav = $('#systems');
  nav.innerHTML = '<h4>Systeme</h4>';
  for (const [key, s] of state.systems) {
    if (!s.count) continue;
    const el = document.createElement('div');
    el.className = 'sys' + (s.on ? '' : ' off');
    el.style.setProperty('--c', s.def.color);
    el.innerHTML = `<div class="swatch"></div><div><div class="name">${s.def.name}</div><div class="count">${s.count} Strukturen</div></div><div class="toggle"></div>
      <div class="sys-opacity"><input type="range" min="0.05" max="1" step="0.05" value="1" aria-label="Deckkraft ${s.def.name}"><span>100 %</span></div>`;
    const range = el.querySelector('input'), lbl = el.querySelector('.sys-opacity span');
    el.addEventListener('click', (e) => {
      if (e.target.closest('.sys-opacity')) return;
      s.on = !s.on; el.classList.toggle('off', !s.on);
      if (!s.on && state.selected && state.items.get(state.selected).sys === key) deselect();
      refreshAll();
      toast(`${s.def.name} ${s.on ? 'eingeblendet' : 'ausgeblendet'}`);
    });
    range.addEventListener('input', () => {
      s.opacity = +range.value; lbl.textContent = Math.round(s.opacity * 100) + ' %';
      for (const m of matCache.values()) if (m.userData.sys === key) applyOpacity(m, s.opacity);
      refreshAll();
    });
    nav.appendChild(el);
  }
}

/* ---------- Auswahl & Info ---------- */
function select(id, { focus = false } = {}) {
  const it = state.items.get(id); if (!it) return;
  const prev = state.selected;
  state.selected = id;
  it.hidden = false;
  if (prev && state.items.has(prev)) refreshItem(state.items.get(prev));
  refreshItem(it);
  showInfo(it);
  if (focus) focusOn(id);
  history.replaceState(null, '', '#s=' + id);
}
function deselect() {
  const prev = state.selected; state.selected = null;
  if (prev) refreshItem(state.items.get(prev));
  $('#info').classList.add('hidden'); document.body.classList.remove('info-open');
  history.replaceState(null, '', location.pathname + location.search);
}
function sideLabel(it) { return it.side === 'l' ? 'links' : it.side === 'r' ? 'rechts' : ''; }
function showInfo(it) {
  const sys = state.systems.get(it.sys).def;
  const info = $('#info');
  info.style.setProperty('--c', sys.color);
  $('#info-system').textContent = sys.name;
  $('#info-region').textContent = [it.region, sideLabel(it)].filter(Boolean).join(' · ');
  $('#info-de').textContent = it.de;
  $('#info-la').textContent = it.la || '';
  $('#info-la').classList.toggle('hidden', !it.la);
  $('#info-desc').textContent = it.desc || '';
  $('#info-en').textContent = it.en ? `Englisch: ${it.en}` : '';
  $('#act-isolate').classList.toggle('on', !!state.isolated);
  $('#act-isolate').lastChild.textContent = state.isolated ? 'Isolierung aufheben' : 'Isolieren';
  info.classList.remove('hidden');
  if (isTouch) document.body.classList.add('info-open');
  info.scrollTop = 0;
}
$('#info-close').onclick = deselect;
$('#act-hide').onclick = () => {
  const id = state.selected; if (!id) return;
  const it = state.items.get(id); deselect(); it.hidden = true; refreshItem(it);
  toast(`${it.de} ausgeblendet`, 'Rückgängig', () => { it.hidden = false; refreshItem(it); });
};
$('#act-ghost').onclick = () => {
  const id = state.selected; if (!id) return;
  const it = state.items.get(id); deselect(); it.ghost = true; refreshItem(it);
  toast(`${it.de} transparent`, 'Rückgängig', () => { it.ghost = false; refreshItem(it); });
};
$('#act-isolate').onclick = () => {
  const id = state.selected; if (!id) return;
  if (state.isolated) { state.isolated = null; }
  else {
    const it = state.items.get(id);
    // Paar (links/rechts) mit isolieren, wenn vorhanden
    const set = new Set([id]);
    if (it.pair && state.items.has(it.pair)) set.add(it.pair);
    state.isolated = set;
    focusOn(id);
  }
  refreshAll(); showInfo(state.items.get(id));
};
$('#act-focus').onclick = () => state.selected && focusOn(state.selected);

/* ---------- Kamera ---------- */
let tween = null;
function animateCamera(toPos, toTarget, ms = 800) {
  const fromPos = camera.position.clone(), fromTarget = controls.target.clone();
  const t0 = performance.now();
  tween = (now) => {
    let t = Math.min(1, (now - t0) / ms); t = 1 - Math.pow(1 - t, 3);
    camera.position.lerpVectors(fromPos, toPos, t);
    controls.target.lerpVectors(fromTarget, toTarget, t);
    if (t >= 1) tween = null;
  };
}
function focusOn(id) {
  const m = state.meshes.get(id); if (!m) return;
  const s = m.geometry.boundingSphere.clone().applyMatrix4(m.matrixWorld);
  const r = Math.max(s.radius, 25);
  const mobile = innerWidth <= 760;
  const dist = r / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * (mobile ? 1.9 : 1.3);
  const dir = camera.position.clone().sub(controls.target).normalize();
  const tgt = s.center.clone();
  if (mobile) {
    // Auf dem Handy liegt unten die Infokarte: Struktur in die obere Bildhälfte rücken
    const worldPerPx = (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / innerHeight;
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    tgt.addScaledVector(up, -innerHeight * 0.22 * worldPerPx);
  }
  animateCamera(tgt.clone().add(dir.multiplyScalar(dist)), tgt);
}
const VIEWS = [['Vorne', 0], ['Rechts', Math.PI / 2], ['Hinten', Math.PI], ['Links', -Math.PI / 2]];
function setView(i, animate = true) {
  state.viewIdx = i;
  const [label, ang] = VIEWS[i];
  $('#view-label').textContent = label;
  const c = state.bodyCenter;
  // Körper vollständig einpassen (Höhe bzw. Breite inkl. Platz für die Bedienelemente)
  const vfov = THREE.MathUtils.degToRad(camera.fov);
  const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
  // Anteil des Bildschirms, den Kopfzeile bzw. untere Bedienleisten verdecken
  const mobile = innerWidth <= 760;
  const topPx = 70, botPx = mobile ? 170 : 90;
  const freeFrac = Math.max(0.4, (innerHeight - topPx - botPx) / innerHeight);
  const h = state.bodySize * 1.06 / freeFrac, w = state.bodySize * 0.55;
  const dist = Math.max(h / 2 / Math.tan(vfov / 2), w / 2 / Math.tan(hfov / 2));
  // Ziel so verschieben, dass der Körper mittig im freien Bereich steht
  const worldPerPx = (2 * dist * Math.tan(vfov / 2)) / innerHeight;
  const tgt = c.clone(); tgt.y -= ((botPx - topPx) / 2) * worldPerPx;
  const pos = new THREE.Vector3(tgt.x + Math.sin(ang) * dist, tgt.y, tgt.z + Math.cos(ang) * dist);
  if (animate) animateCamera(pos, tgt); else { camera.position.copy(pos); controls.target.copy(tgt); }
}
$('#btn-view').onclick = () => setView((state.viewIdx + 1) % VIEWS.length);
$('#btn-reset').onclick = () => { setView(0); };
$('#btn-xray').onclick = (e) => {
  state.xray = !state.xray; e.currentTarget.classList.toggle('on', state.xray); refreshAll();
  toast(state.xray ? 'Röntgenmodus an – tippe zum Auswählen' : 'Röntgenmodus aus');
};
$('#btn-showall').onclick = () => {
  state.isolated = null; state.xray = false; $('#btn-xray').classList.remove('on');
  for (const it of state.items.values()) { it.hidden = false; it.ghost = false; }
  for (const [, s] of state.systems) s.on = true;
  document.querySelectorAll('.sys').forEach((el) => el.classList.remove('off'));
  refreshAll(); toast('Alle Strukturen eingeblendet');
};

/* ---------- Picking ---------- */
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
function pick(clientX, clientY, { includeGhost = false } = {}) {
  ndc.set((clientX / innerWidth) * 2 - 1, -(clientY / innerHeight) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const cands = [];
  for (const m of state.meshes.values()) if (m.visible && (includeGhost || m.material !== ghostMat)) cands.push(m);
  let hits = raycaster.intersectObjects(cands, false);
  if (!hits.length && !includeGhost) return pick(clientX, clientY, { includeGhost: true });
  return hits.length ? hits[0].object.userData.id : null;
}
let down = null;
canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now(), n: e.isPrimary }; });
canvas.addEventListener('pointerup', (e) => {
  if (!down) return;
  const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
  const dt = performance.now() - down.t; down = null;
  if (moved > 8 || dt > 500 || e.button > 0) return;
  closeSearch();
  const id = pick(e.clientX, e.clientY);
  if (state.quiz) { quizTap(id); return; }
  if (id) select(id); else deselect();
});
// Hover-Tooltip (nur Maus)
let hoverReq = null, lastMove = null;
const tip = $('#tooltip');
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || e.buttons) { tip.classList.add('hidden'); return; }
  lastMove = e;
  if (hoverReq) return;
  hoverReq = setTimeout(() => {
    hoverReq = null;
    if (state.quiz) { tip.classList.add('hidden'); return; }
    const id = pick(lastMove.clientX, lastMove.clientY);
    if (!id) { tip.classList.add('hidden'); canvas.style.cursor = ''; return; }
    const it = state.items.get(id);
    tip.innerHTML = `${esc(it.de)}<i>${esc(it.la || '')}</i>`;
    tip.style.left = lastMove.clientX + 'px'; tip.style.top = lastMove.clientY + 'px';
    tip.classList.remove('hidden'); canvas.style.cursor = 'pointer';
  }, 60);
});
canvas.addEventListener('pointerleave', () => tip.classList.add('hidden'));

/* ---------- Suche ---------- */
function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const searchInput = $('#search'), resultsEl = $('#search-results');
let results = [], activeIdx = -1;
function doSearch() {
  const q = norm(searchInput.value);
  $('#search-clear').classList.toggle('hidden', !searchInput.value);
  if (!q) { closeSearch(); return; }
  const terms = q.split(' ');
  const scored = [];
  for (const it of state.items.values()) {
    if (!terms.every((t) => it._n.includes(t))) continue;
    const de = norm(it.de), la = norm(it.la);
    let s = 0;
    if (de === q || la === q) s += 100;
    if (de.startsWith(q)) s += 50; else if (la.startsWith(q)) s += 40;
    if ((' ' + de).includes(' ' + terms[0])) s += 20;
    if (it.quiz) s += 8;
    s -= it.de.length * 0.05;
    scored.push([s, it]);
  }
  scored.sort((a, b) => b[0] - a[0]);
  results = scored.slice(0, 40).map((x) => x[1]);
  activeIdx = results.length ? 0 : -1;
  renderResults(q);
}
function hl(text, q) {
  const t = esc(text); const first = q.split(' ')[0];
  if (!first) return t;
  const i = norm(text).indexOf(first);
  return i < 0 || norm(text).length !== text.length ? t : esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + first.length)) + '</mark>' + esc(text.slice(i + first.length));
}
function renderResults(q) {
  resultsEl.innerHTML = results.length ? results.map((it, i) => {
    const sys = state.systems.get(it.sys).def;
    const side = sideLabel(it);
    return `<li role="option" data-i="${i}" class="${i === activeIdx ? 'active' : ''}"><span class="dot" style="background:${sys.color}"></span><span class="t"><b>${hl(it.de, q)}${side ? ` <span class="muted">(${side})</span>` : ''}</b><i>${esc(it.la || it.en || '')} · ${sys.name}</i></span></li>`;
  }).join('') : '<li class="empty">Keine Treffer</li>';
  resultsEl.classList.remove('hidden');
}
function closeSearch() { resultsEl.classList.add('hidden'); }
function chooseResult(i) {
  const it = results[i]; if (!it) return;
  const sys = state.systems.get(it.sys);
  if (!sys.on) { sys.on = true; document.querySelectorAll('.sys').forEach((el) => { if (el.querySelector('.name').textContent === sys.def.name) el.classList.remove('off'); }); }
  it.ghost = false; it.hidden = false;
  if (state.isolated && !state.isolated.has(it.id)) state.isolated = null;
  refreshAll();
  select(it.id, { focus: true });
  closeSearch(); searchInput.blur();
}
searchInput.addEventListener('input', doSearch);
searchInput.addEventListener('focus', () => { if (searchInput.value) doSearch(); });
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { activeIdx = Math.min(results.length - 1, activeIdx + 1); renderResults(norm(searchInput.value)); e.preventDefault(); }
  else if (e.key === 'ArrowUp') { activeIdx = Math.max(0, activeIdx - 1); renderResults(norm(searchInput.value)); e.preventDefault(); }
  else if (e.key === 'Enter') chooseResult(Math.max(0, activeIdx));
  else if (e.key === 'Escape') { closeSearch(); searchInput.blur(); }
});
resultsEl.addEventListener('pointerdown', (e) => { const li = e.target.closest('li[data-i]'); if (li) { e.preventDefault(); chooseResult(+li.dataset.i); } });
$('#search-clear').onclick = () => { searchInput.value = ''; doSearch(); searchInput.focus(); };
addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== searchInput) { e.preventDefault(); searchInput.focus(); }
  if (e.key === 'Escape' && document.activeElement !== searchInput) { if (state.quiz) endQuiz(); else deselect(); }
});

/* ---------- Quiz ---------- */
function buildQuizUI() {
  const sel = $('#quiz-system');
  sel.innerHTML = '<option value="">Alle sichtbaren Systeme</option>' + [...state.systems].filter(([, s]) => s.count).map(([k, s]) => `<option value="${k}">${s.def.name}</option>`).join('');
  sel.onchange = () => { if (state.quiz) { state.quiz.sys = sel.value; nextQuestion(); } };
  $('#quiz-mode').onchange = (e) => { if (state.quiz) { state.quiz.mode = e.target.value; nextQuestion(); } };
}
function quizPool() {
  const q = state.quiz;
  const seen = new Set();
  const pool = [];
  for (const it of state.items.values()) {
    if (!it.quiz) continue;
    if (q.sys ? it.sys !== q.sys : !state.systems.get(it.sys).on) continue;
    if (it.hidden) continue;
    const k = it.pair && it.pair < it.id ? it.pair : it.id; // links/rechts zählt einmal
    if (seen.has(k)) continue; seen.add(k);
    pool.push(it);
  }
  return pool;
}
function startQuiz() {
  deselect();
  state.quiz = { mode: $('#quiz-mode').value, sys: $('#quiz-system').value, score: 0, total: 0, streak: 0, target: null, tries: 0, flash: null, recent: [] };
  $('#quiz').classList.remove('hidden');
  $('#btn-quiz').classList.add('on');
  nextQuestion();
}
function endQuiz() {
  const q = state.quiz; state.quiz = null;
  $('#quiz').classList.add('hidden'); $('#btn-quiz').classList.remove('on');
  if (q?.target) { state.isolated = null; }
  refreshAll();
}
function pickTarget(pool) {
  const q = state.quiz;
  const fresh = pool.filter((p) => !q.recent.includes(p.id));
  const arr = fresh.length ? fresh : pool;
  const t = arr[Math.floor(Math.random() * arr.length)];
  q.recent.push(t.id); if (q.recent.length > 12) q.recent.shift();
  return t;
}
function nextQuestion() {
  const q = state.quiz; if (!q) return;
  q.flash = null; q.tries = 0; state.selected = null;
  const pool = quizPool();
  const prompt = $('#quiz-prompt'), opts = $('#quiz-options');
  prompt.className = 'quiz-prompt'; opts.innerHTML = '';
  if (pool.length < 4) { prompt.textContent = 'Zu wenige Strukturen sichtbar – blende mehr Systeme ein.'; refreshAll(); return; }
  q.target = pickTarget(pool);
  if (q.mode === 'find') {
    prompt.innerHTML = `Tippe auf: ${esc(q.target.de)}${q.target.la ? `<i>${esc(q.target.la)}</i>` : ''}`;
    refreshAll();
  } else {
    state.selected = q.target.id;
    refreshAll();
    focusOn(q.target.id);
    prompt.textContent = 'Was ist markiert?';
    const others = pool.filter((p) => p.id !== q.target.id && p.de !== q.target.de).sort(() => Math.random() - 0.5);
    // bevorzugt Strukturen aus demselben System als Ablenker
    others.sort((a, b) => (b.sys === q.target.sys) - (a.sys === q.target.sys));
    const choices = [q.target, ...others.slice(0, 3)].sort(() => Math.random() - 0.5);
    for (const c of choices) {
      const b = document.createElement('button'); b.textContent = c.de;
      b.onclick = () => answerName(c, b); opts.appendChild(b);
    }
  }
  updateScore();
}
function updateScore() {
  const q = state.quiz;
  $('#quiz-score').textContent = `${q.score} / ${q.total} richtig`;
  $('#quiz-streak').textContent = q.streak >= 3 ? `🔥 ${q.streak} in Folge` : '';
}
function flash(id, ok, ms = 1100, then) {
  const q = state.quiz; if (!q || !id) { then && then(); return; }
  q.flash = { id, ok }; refreshItem(state.items.get(id));
  setTimeout(() => { if (state.quiz !== q) return; const f = q.flash; q.flash = null; if (f) refreshItem(state.items.get(f.id)); then && then(); }, ms);
}
function isMatch(id, target) { return id === target.id || id === target.pair || (state.items.get(id)?.de === target.de); }
function quizTap(id) {
  const q = state.quiz; if (!q || q.mode !== 'find' || !q.target || q.flash) return;
  const prompt = $('#quiz-prompt');
  if (!id) return;
  if (isMatch(id, q.target)) {
    q.total++; if (q.tries === 0) { q.score++; q.streak++; } else q.streak = 0;
    prompt.className = 'quiz-prompt ok'; prompt.innerHTML = `Richtig! ${esc(q.target.de)}`;
    updateScore();
    flash(id, true, 1100, nextQuestion);
  } else {
    q.tries++;
    const it = state.items.get(id);
    prompt.className = 'quiz-prompt bad';
    prompt.innerHTML = `Das ist ${esc(it.de)}.<i>Gesucht: ${esc(q.target.de)}${q.tries >= 2 ? ' – hier ist sie' : ' – versuch es nochmal'}</i>`;
    flash(id, false, 900, () => {
      if (q.tries >= 2) {
        q.total++; q.streak = 0; updateScore();
        focusOn(q.target.id);
        flash(q.target.id, true, 1800, nextQuestion);
      }
    });
  }
}
function answerName(choice, btn) {
  const q = state.quiz; if (!q || q.flash) return;
  const ok = choice.de === q.target.de;
  q.total++;
  if (ok) { q.score++; q.streak++; btn.classList.add('ok'); }
  else {
    q.streak = 0; btn.classList.add('bad');
    [...$('#quiz-options').children].find((b) => b.textContent === q.target.de)?.classList.add('ok');
  }
  const p = $('#quiz-prompt');
  p.className = 'quiz-prompt ' + (ok ? 'ok' : 'bad');
  p.innerHTML = ok ? `Richtig! ${esc(q.target.de)}<i>${esc(q.target.la || '')}</i>` : `Leider falsch – ${esc(q.target.de)}<i>${esc(q.target.la || '')}</i>`;
  updateScore();
  state.selected = null;
  flash(q.target.id, ok, ok ? 1100 : 1900, nextQuestion);
}
$('#btn-quiz').onclick = () => (state.quiz ? endQuiz() : startQuiz());
$('#quiz-close').onclick = endQuiz;
$('#quiz-skip').onclick = () => { if (state.quiz) { state.quiz.total++; state.quiz.streak = 0; nextQuestion(); } };

/* ---------- Toast ---------- */
let toastTimer = null;
function toast(msg, actionLabel, action) {
  const t = $('#toast');
  t.innerHTML = esc(msg) + (actionLabel ? ` <button class="chip-btn small" style="margin-left:8px">${esc(actionLabel)}</button>` : '');
  if (actionLabel) t.querySelector('button').onclick = () => { action(); t.classList.add('hidden'); };
  t.style.pointerEvents = actionLabel ? 'auto' : 'none';
  t.classList.remove('hidden');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), actionLabel ? 4000 : 1800);
}

/* ---------- Info-Dialog ---------- */
$('#btn-about').onclick = () => $('#about').showModal();
$('#about').addEventListener('click', (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

/* ---------- Loop ---------- */
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
const clock = new THREE.Clock();
renderer.setAnimationLoop((now) => {
  const t = clock.getElapsedTime();
  if (tween) tween(performance.now());
  controls.update();
  selMat.emissiveIntensity = 0.35 + Math.sin(t * 3.2) * 0.2;
  renderer.render(scene, camera);
});

window.__anatomia = { camera, controls, state, scene, setView };
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');

load().catch((err) => {
  console.error(err);
  progressText.textContent = 'Fehler beim Laden: ' + err.message;
});

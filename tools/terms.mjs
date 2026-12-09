// Anatomia – Benennung, Übersetzung und Systemzuordnung der BodyParts3D-Elemente.
// Alle deutschen Texte sind eigene Formulierungen (CC BY-SA 4.0).
import { DICT } from './dict.mjs';

export const SYSTEMS = [
  { key: 'skelett', name: 'Skelett', color: '#e9dcc3', material: { roughness: 0.62, clearcoat: 0.08 } },
  { key: 'baender', name: 'Knorpel & Bänder', color: '#a9d6e3', material: { roughness: 0.4, clearcoat: 0.35 } },
  { key: 'muskeln', name: 'Muskeln', color: '#c4504c', material: { roughness: 0.48, clearcoat: 0.2, sheen: 0.6, sheenColor: '#ff9a8a' } },
  { key: 'organe', name: 'Organe', color: '#d9907e', material: { roughness: 0.42, clearcoat: 0.35 } },
  { key: 'nerven', name: 'Gehirn & Nerven', color: '#f1c75b', material: { roughness: 0.5, clearcoat: 0.25 } },
  { key: 'arterien', name: 'Arterien', color: '#e0363f', material: { roughness: 0.35, clearcoat: 0.5 } },
  { key: 'venen', name: 'Venen', color: '#3d6fd9', material: { roughness: 0.35, clearcoat: 0.5 } },
  { key: 'haut', name: 'Haut & Haare', color: '#e8b89a', defaultOn: false, material: { roughness: 0.6, clearcoat: 0.1, sheen: 0.4 } },
];

const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const ordIdx = (w) => ORD.indexOf(w);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ---------- Systemzuordnung über Namen ---------- */
const BRAIN = /gyrus|lobule|occipital lobe|ventricle$|^lateral ventricle|^third ventricle|^fourth ventricle|cerebell|pons|medulla oblongata|midbrain|thalam|hippocamp|amygdala|caudate nucleus|putamen|globus pallidus|corpus callosum|fornix|commissure|colliculus|geniculate|pineal|habenula|internal capsule|white matter|insula|tuber cinereum|mammillary|aqueduct|central canal|stria |stria$|septum of telencephalon|lamina terminalis|decussation|peduncle|choroid plexus|dura mater|optic chiasm|optic tract|optic nerve|hindbrain|metencephalon|segment of brain|subarachnoid|brachium of|nerve|ganglion|hypothalam|spinal cord/;
const LIG = /cartilage|intervertebral disk|ligament|membrane|tendon|retinaculum|iliotibial tract|raphe|conus elasticus|tendinous ring|tarsal plate|trochlea of superior oblique|tendinous arch|interosseous membrane|taenia|mesocolon|mesentery|mesoappendix/;
const BONE = /vertebra|\brib\b|phalanx|metacarpal|metatarsal|bone|femur|tibia|fibula|patella|humerus|radius|ulna|scapula|clavicle|sternum|manubrium|xiphoid|sacrum|mandible|maxilla|vomer|ethmoid|hyoid|calcaneus|talus|capitate|hamate|lunate|pisiform|scaphoid|trapezium|trapezoid|triquetral|atlas|axis|tooth|nasal concha|sesamoid/;
const HEART = /valve|papillary muscle|wall of (atrium|ventricle)|cavity of (atrium|ventricle)/;
const VEIN = /vein|venous|vena cava|coronary sinus|portal|tributary of/;
const ARTERY = /arter|aorta|arch of aorta|celiac trunk|thyrocervical trunk|costocervical trunk|pulmonary trunk|palmar arterial arch|plantar arch|deep palmar arch|trunk of (coronary|branch of coronary|hepatic|renal|superior mesenteric|gastroduodenal|thoraco-acromial|inferior terminal)|branch of/;
const ORGAN = /lung|bronch|trachea|liver|hepat|biliary|bile|cystic duct|gallbladder|pancrea|stomach|esophag|duoden|jejun|ile(um|ocecal)|cecum|colon|appendix|rectum|spleen|kidney|ureter|bladder|urethra|prostate|testis|epididymis|deferent|seminal|penis|glans|thymus|thyroid gland|adrenal|suprarenal gland|pituitary|gland|tongue|gingiva|eye|cornea|iris|lens|sclera|choroid$|retina|vitreous|anterior chamber|lacrimal (lake|canaliculus|sac)|nasolacrimal|corona ciliaris|parenchyma|external ear|subdivision of (mouth|pharynx)|anatomical conduit|diaphragm/;

export function systemOf(n) {
  if (/^(skin|hair of|eyebrow|pubic hair)/.test(n)) return 'haut';
  if (n === 'diaphragm') return 'muskeln';
  if (HEART.test(n)) return 'organe';
  if (/hepatovenous segment|biliary tree|hepatic duct|cystic duct|pancreatic duct|caudate lobe of liver|duct of caudate/.test(n)) return 'organe';
  if (/\b(vein|veins|venous|vena)\b|coronary sinus|portal vein|tributary of/.test(n)) return 'venen';
  if (/arter|aorta/.test(n) || (/branch of|trunk of/.test(n) && !/nerve|ganglion/.test(n))) return 'arterien';
  if (/epiglottis|linea alba|tentorium/.test(n)) return 'baender';
  if (/^lip$/.test(n)) return 'organe';
  if (BRAIN.test(n)) return 'nerven';
  if (VEIN.test(n)) return 'venen';
  if (ARTERY.test(n)) return 'arterien';
  if (/tooth/.test(n)) return 'skelett';
  if (LIG.test(n)) return 'baender';
  if (BONE.test(n) && !/muscle|head of|interosse(i|ous of)/.test(n)) return 'skelett';
  if (ORGAN.test(n)) return 'organe';
  return 'muskeln';
}

/* ---------- Farbe je nach Organ ---------- */
function colorOf(n, sys) {
  const C = [
    [/liver|hepatovenous|caudate lobe of liver/, '#8f3a32'], [/biliary|hepatic duct|cystic duct|gallbladder|duct of caudate/, '#5f9e4f'],
    [/bronch|trachea/, '#f0c2a8'], [/lung|parenchyma/, '#e8a2a8'], [/stomach|esophag|duoden|jejun|ile|cecum|appendix/, '#de9384'],
    [/colon|rectum/, '#c98472'], [/spleen/, '#7c2f48'], [/pancrea/, '#e7b77a'], [/kidney/, '#9a3c3c'], [/ureter|bladder|urethra/, '#e2b35f'],
    [/prostate|testis|epididymis|deferent|seminal|penis|glans|corpus cav|corpus spong/, '#d59a9a'], [/thymus/, '#e6c3a2'],
    [/gland|pituitary/, '#d6a258'], [/tongue/, '#d77a7e'], [/gingiva/, '#e59aa0'], [/sclera/, '#f1eee6'], [/iris/, '#4b7cb4'],
    [/cornea|lens|vitreous|anterior chamber/, '#bfe3ff'], [/choroid$|retina|corona ciliaris/, '#7a3b4a'], [/lacrimal|nasolacrimal/, '#9fc7e8'],
    [/valve|leaflet|cusp/, '#efd2b8'], [/papillary/, '#b9474e'], [/cavity of/, '#5b1622'], [/wall of (atrium|ventricle)/, '#b8333c'],
    [/external ear/, '#e7b49a'], [/mouth|pharynx|conduit/, '#d98c8c'],
    [/ventricle$|aqueduct|central canal/, '#7fb6ff'], [/white matter|corpus callosum|internal capsule|fornix|commissure/, '#f3e7d6'],
    [/gyrus|lobule|occipital lobe|insula|cerebell|hippocamp/, '#e9b3a6'], [/thalam|putamen|pallidus|caudate nucleus|amygdala|geniculate|colliculus|pons|midbrain|medulla|mammillary|tuber|pineal|habenula|peduncle|brain/, '#e2a296'],
    [/dura mater/, '#d8c9b8'], [/tooth/, '#f6f1e3'], [/intervertebral disk/, '#8ec6d8'], [/tendon|tract|retinaculum|aponeur|ligament|raphe|ring/, '#ddd3b6'],
    [/hair|eyebrow/, '#3a2b24'], [/portal|mesenteric vein|splenic vein|gastric vein|colic vein|ileal vein|sigmoid vein|pancreaticoduodenal vein|gastroepiploic vein/, '#6b4fc9'],
    [/pulmonary (vein|artery|trunk)/, sys === 'venen' ? '#c4384a' : '#5577dd'],
  ];
  for (const [re, c] of C) if (re.test(n)) return c;
  return undefined;
}

/* ---------- Generische Beschreibungen ---------- */
function genericDesc(n, sys) {
  if (/segmental bronchial tree|bronchial tree/.test(n)) return 'Verzweigung des Bronchialbaums, die ein einzelnes Lungensegment mit Atemluft versorgt. Segmente sind funktionell eigenständige Einheiten – wichtig etwa bei Lungenoperationen.';
  if (/segmental (artery|vein)|segmental artery|segmental vein|lingular (artery|vein)/.test(n) && /lung|segment|lingular|basal|apical/.test(n)) return sys === 'arterien'
    ? 'Ast der Lungenarterie, der sauerstoffarmes Blut in ein bestimmtes Lungensegment führt. Die Lungenarterien verlaufen eng mit den Bronchien.'
    : 'Ast der Lungenvenen, der sauerstoffreiches Blut aus einem Lungensegment zum linken Vorhof zurückführt. Die Venen verlaufen zwischen den Segmenten.';
  if (/hepatovenous segment/.test(n)) return 'Eines der funktionellen Lebersegmente nach Couinaud. Jedes Segment hat eine eigene Blutzufuhr und einen eigenen Gallenabfluss und kann daher chirurgisch einzeln entfernt werden.';
  if (/biliary tree/.test(n)) return 'Gallengang innerhalb der Leber, der die Galle eines Lebersegments sammelt und zum Hauptgallengang leitet.';
  if (/portal vein|branch of portal/.test(n)) return 'Ast der Pfortader. Die Pfortader bringt nährstoffreiches Blut aus Magen, Darm und Milz zur Leber, wo es verarbeitet und entgiftet wird.';
  if (/hepatic vein|tributary of (middle )?hepatic/.test(n)) return 'Teil der Lebervenen, die das in der Leber verarbeitete Blut zur unteren Hohlvene abführen.';
  if (/hepatic artery|segmental hepatic/.test(n)) return 'Ast der Leberarterie, die das Lebergewebe mit sauerstoffreichem Blut versorgt (etwa ein Viertel der Leberdurchblutung).';
  if (/coronary|interventricular|cardiac vein|marginal branch|conus|septal branch|ventricular branch/.test(n)) return sys === 'venen'
    ? 'Herzvene: sammelt sauerstoffarmes Blut aus dem Herzmuskel und leitet es über den Sinus coronarius in den rechten Vorhof.'
    : 'Ast der Herzkranzgefäße, die den Herzmuskel selbst mit Blut versorgen. Ein Verschluss führt zum Herzinfarkt im Versorgungsgebiet.';
  if (/cerebral|callosomarginal|pericallosal|choroidal|cerebellar|pontine|basilar|communicating|thalamo|frontobasal|parietal artery|temporal (artery|branch)|occipital artery|sulcus|prefrontal|splenial|precuneal|vermian|polar temporal/.test(n)) return 'Hirnarterie: Teil des Gefäßnetzes, das das Gehirn mit sauerstoffreichem Blut versorgt. Durchblutungsstörungen in diesem Gebiet können einen Schlaganfall auslösen.';
  if (/gyrus|lobule/.test(n)) return 'Windung der Großhirnrinde. Die Furchung vergrößert die Oberfläche des Gehirns; einzelne Windungen übernehmen spezialisierte Aufgaben.';
  if (/intervertebral disk/.test(n)) return 'Bandscheibe: Faserknorpelscheibe zwischen zwei Wirbelkörpern mit gallertartigem Kern. Sie federt Stöße ab und macht die Wirbelsäule beweglich.';
  if (/thoracic vertebra/.test(n)) return 'Brustwirbel: trägt seitlich Gelenkflächen für die Rippen. Die zwölf Brustwirbel bilden zusammen mit Rippen und Brustbein den Brustkorb.';
  if (/cervical vertebra/.test(n)) return 'Halswirbel: kleiner, sehr beweglicher Wirbel mit Löchern in den Querfortsätzen, durch die die Wirbelarterie zieht.';
  if (/lumbar vertebra/.test(n)) return 'Lendenwirbel: der kräftigste Wirbeltyp. Er trägt die Last des Oberkörpers und ist häufig von Rückenschmerzen betroffen.';
  if (/costal cartilage/.test(n)) return 'Rippenknorpel: verbindet die Rippe elastisch mit dem Brustbein und ermöglicht so die Atembewegung des Brustkorbs.';
  if (/\brib\b/.test(n)) return 'Rippe: gebogener Knochen des Brustkorbs. Die Rippen schützen Herz und Lunge und heben sich beim Einatmen.';
  if (/phalanx/.test(n)) return /toe/.test(n) ? 'Zehenglied: kleiner Röhrenknochen der Zehe. Großzehen haben zwei, die übrigen Zehen drei Glieder.' : 'Fingerglied: kleiner Röhrenknochen des Fingers. Der Daumen hat zwei, die anderen Finger je drei Glieder.';
  if (/metacarpal/.test(n)) return 'Mittelhandknochen: einer von fünf Röhrenknochen, die die Handfläche bilden und Handwurzel und Finger verbinden.';
  if (/metatarsal/.test(n)) return 'Mittelfußknochen: einer von fünf Röhrenknochen des Mittelfußes; sie bilden mit der Fußwurzel das Fußgewölbe.';
  if (/tooth/.test(n)) return 'Zahn des bleibenden Gebisses. Der Erwachsene hat 32 Zähne: Schneide-, Eck-, Vorbacken- und Backenzähne.';
  if (/palmar digital|plantar digital|dorsal digital/.test(n)) return sys === 'venen' ? 'Kleine Vene an Fingern oder Zehen, die Blut aus der Haut und den Gelenken abführt.' : 'Kleine Arterie, die entlang der Finger bzw. Zehen verläuft und diese mit Blut versorgt.';
  if (/valve|leaflet|cusp/.test(n)) return 'Teil einer Herzklappe. Die Klappen wirken wie Ventile und sorgen dafür, dass das Blut nur in eine Richtung durch das Herz fließt.';
  if (/papillary muscle/.test(n)) return 'Papillarmuskel: kegelförmiger Muskel in der Herzkammer, der über Sehnenfäden die Segelklappen hält, damit sie nicht in den Vorhof durchschlagen.';
  if (/nerve/.test(n)) return 'Nerv der Augenhöhle bzw. des Kopfes. Hirnnerven entspringen direkt dem Gehirn und versorgen vor allem Kopf und Hals.';
  if (sys === 'arterien') return 'Arterie: Blutgefäß, das sauerstoffreiches Blut vom Herzen in die Organe und Gewebe transportiert.';
  if (sys === 'venen') return 'Vene: Blutgefäß, das Blut aus dem Gewebe zum Herzen zurückführt. Venenklappen verhindern dabei den Rückfluss.';
  if (sys === 'muskeln') return 'Skelettmuskel: bewegt durch Zusammenziehen die Knochen über die Gelenke. Er ist willkürlich steuerbar.';
  if (sys === 'skelett') return 'Knochen des Skeletts. Knochen geben dem Körper Halt, schützen Organe und speichern Mineralstoffe.';
  if (sys === 'baender') return 'Bindegewebige Struktur aus Knorpel, Band oder Sehne, die Knochen verbindet, Gelenke stabilisiert oder Zug überträgt.';
  if (sys === 'nerven') return 'Teil des zentralen Nervensystems, das Informationen aufnimmt, verarbeitet und Bewegungen steuert.';
  if (sys === 'organe') return 'Teil eines inneren Organs.';
  return '';
}

/* ---------- Musterregeln für Serien ---------- */
const SEG = {
  'apical': ['Spitzensegment', 'apicalis', 'I'], 'posterior': ['hinteren Segment', 'posterior', 'II'], 'anterior': ['vorderen Segment', 'anterior', 'III'],
  'lateral': ['seitlichen Segment', 'lateralis', 'IV'], 'medial': ['inneren Segment', 'medialis', 'V'], 'superior': ['oberen Segment', 'superior', 'VI'],
  'medial basal': ['inneren Basalsegment', 'basalis medialis', 'VII'], 'anterior basal': ['vorderen Basalsegment', 'basalis anterior', 'VIII'],
  'lateral basal': ['seitlichen Basalsegment', 'basalis lateralis', 'IX'], 'posterior basal': ['hinteren Basalsegment', 'basalis posterior', 'X'],
  'superior lingular': ['oberen Lingulasegment', 'lingularis superior', 'IV'], 'inferior lingular': ['unteren Lingulasegment', 'lingularis inferior', 'V'],
};
const SEGNAME = { 'apical': 'Spitzensegment', 'posterior': 'Hinteres Segment', 'anterior': 'Vorderes Segment', 'lateral': 'Seitliches Segment', 'medial': 'Inneres Segment', 'superior': 'Oberes Segment' };
const FINGER = { thumb: ['Daumens', 'pollicis', 'I'], 'index finger': ['Zeigefingers', 'digiti II manus', 'II'], 'middle finger': ['Mittelfingers', 'digiti III manus', 'III'], 'ring finger': ['Ringfingers', 'digiti IV manus', 'IV'], 'little finger': ['kleinen Fingers', 'digiti minimi manus', 'V'] };
const TOE = { 'big toe': ['der Großzehe', 'hallucis', 'I'], 'second toe': ['der 2. Zehe', 'digiti II pedis', 'II'], 'third toe': ['der 3. Zehe', 'digiti III pedis', 'III'], 'fourth toe': ['der 4. Zehe', 'digiti IV pedis', 'IV'], 'little toe': ['der kleinen Zehe', 'digiti minimi pedis', 'V'] };
const PHAL = { distal: ['Endglied', 'distalis'], middle: ['Mittelglied', 'media'], proximal: ['Grundglied', 'proximalis'] };
const LOBE = { 'ii': 'II', 'iii': 'III', 'iv': 'IV', 'v': 'V', 'vi': 'VI', 'vii': 'VII', 'viii': 'VIII', 'ix': 'IX' };
const HEPSEG = { anterior: 'vordere', posterior: 'hintere', lateral: 'seitliche', medial: 'mittlere', inferior: 'untere', superior: 'obere' };
const HEPSEG_LA = { anterior: 'anterior', posterior: 'posterior', lateral: 'lateralis', medial: 'medialis', inferior: 'inferior', superior: 'superior' };
const ORD_DE = (i) => `${i + 1}.`;

function rules(n) {
  let m;
  if ((m = /^(\w+) (thoracic|cervical|lumbar) vertebra$/.exec(n)) && ordIdx(m[1]) >= 0) {
    const i = ordIdx(m[1]); const t = { thoracic: ['Brustwirbel', 'thoracica', 'T'], cervical: ['Halswirbel', 'cervicalis', 'C'], lumbar: ['Lendenwirbel', 'lumbalis', 'L'] }[m[2]];
    return { de: `${ORD_DE(i)} ${t[0]} (${t[2]}${i + 1})`, la: `Vertebra ${t[1]} ${ROM[i]}`, quiz: true };
  }
  if ((m = /^intervertebral disk of (\w+) (thoracic|cervical|lumbar) vertebra$/.exec(n))) {
    const i = ordIdx(m[1]); const t = { thoracic: 'T', cervical: 'C', lumbar: 'L' }[m[2]];
    return { de: `Bandscheibe ${t}${i + 1}/${t === 'L' && i === 4 ? 'S1' : t === 'C' && i === 6 ? 'T1' : t === 'T' && i === 11 ? 'L1' : t + (i + 2)}`, la: 'Discus intervertebralis' };
  }
  if (n === 'intervertebral disk of axis') return { de: 'Bandscheibe C2/C3', la: 'Discus intervertebralis' };
  if (n === 'intervertebral disk') return { de: 'Bandscheibe', la: 'Discus intervertebralis' };
  if ((m = /^(\w+) rib$/.exec(n)) && ordIdx(m[1]) >= 0) { const i = ordIdx(m[1]); return { de: `${ORD_DE(i)} Rippe`, la: `Costa ${ROM[i]}`, quiz: true }; }
  if ((m = /^(\w+) costal cartilage$/.exec(n)) && ordIdx(m[1]) >= 0) { const i = ordIdx(m[1]); return { de: `Rippenknorpel der ${ORD_DE(i)} Rippe`, la: `Cartilago costalis ${ROM[i]}` }; }
  if ((m = /^(distal|middle|proximal) phalanx of (thumb|index finger|middle finger|ring finger|little finger)$/.exec(n))) {
    const p = PHAL[m[1]], f = FINGER[m[2]]; return { de: `${p[0]} des ${f[0]}`, la: `Phalanx ${p[1]} ${f[1]}`, quiz: m[1] === 'proximal' };
  }
  if ((m = /^(distal|middle|proximal) phalanx of (big toe|second toe|third toe|fourth toe|little toe)$/.exec(n))) {
    const p = PHAL[m[1]], f = TOE[m[2]]; return { de: `${p[0]} ${f[0]}`, la: `Phalanx ${p[1]} ${f[1]}` };
  }
  if ((m = /^(\w+) (metacarpal|metatarsal) bone$/.exec(n))) {
    const i = ordIdx(m[1]); return m[2] === 'metacarpal' ? { de: `${ORD_DE(i)} Mittelhandknochen`, la: `Os metacarpi ${ROM[i]}`, quiz: true } : { de: `${ORD_DE(i)} Mittelfußknochen`, la: `Os metatarsi ${ROM[i]}`, quiz: true };
  }
  if ((m = /^(upper|lower) (central|lateral)? ?(first|second)? ?secondary (incisor|canine|premolar|molar) tooth$/.exec(n))) {
    const jaw = m[1] === 'upper' ? ['Oberer', 'maxillaris'] : ['Unterer', 'mandibularis'];
    const t = { incisor: ['Schneidezahn', 'Dens incisivus'], canine: ['Eckzahn', 'Dens caninus'], premolar: ['Vorbackenzahn', 'Dens premolaris'], molar: ['Backenzahn', 'Dens molaris'] }[m[4]];
    const pos = m[2] === 'central' ? 'mittlerer ' : m[2] === 'lateral' ? 'seitlicher ' : m[3] === 'first' ? 'erster ' : m[3] === 'second' ? 'zweiter ' : '';
    const posLa = m[2] === 'central' ? ' medialis' : m[2] === 'lateral' ? ' lateralis' : m[3] === 'first' ? ' primus' : m[3] === 'second' ? ' secundus' : '';
    return { de: `${jaw[0]} ${pos}${t[0]}`, la: `${t[1]}${posLa} (${jaw[1]})` };
  }
  // Lungensegmente
  if ((m = /^(apical|posterior|anterior|lateral|medial|superior|medial basal|anterior basal|lateral basal|posterior basal|superior lingular|inferior lingular) (segmental )?(bronchial tree|artery|vein)$/.exec(n))) {
    const s = SEG[m[1]]; if (!s) return null;
    if (m[3] === 'bronchial tree') return { de: `Segmentbronchus zum ${s[0]}`, la: `Bronchus segmentalis ${s[1]}`, quiz: false };
    if (m[3] === 'artery') return { de: `Segmentarterie zum ${s[0]}`, la: `Arteria segmentalis ${s[1]}` };
    return { de: `Segmentvene aus dem ${s[0]}`, la: `Ramus ${s[1]} venae pulmonalis` };
  }
  if ((m = /^(anterior|posterior|apical|inferior|superior|lateral|medial|accessory subsuperior|basal|subsegmental) (part|branch) of (.+)$/.exec(n))) {
    const parent = rules(m[3]) || (DICT[m[3]] && { de: DICT[m[3]][0], la: DICT[m[3]][1] });
    if (parent) {
      const w = { anterior: 'Vorderer', posterior: 'Hinterer', apical: 'Apikaler', inferior: 'Unterer', superior: 'Oberer', lateral: 'Seitlicher', medial: 'Innerer', 'accessory subsuperior': 'Zusätzlicher', basal: 'Basaler', subsegmental: 'Subsegmentaler' }[m[1]];
      const wl = { anterior: 'anterior', posterior: 'posterior', apical: 'apicalis', inferior: 'inferior', superior: 'superior', lateral: 'lateralis', medial: 'medialis', 'accessory subsuperior': 'accessorius', basal: 'basalis', subsegmental: 'subsegmentalis' }[m[1]];
      return { de: `${w} Ast – ${parent.de}`, la: parent.la ? `Ramus ${wl} (${parent.la})` : '', quiz: false };
    }
  }
  if ((m = /^(laterobasal|mediobasal) branch of (.+)$/.exec(n))) {
    const parent = rules(m[2]);
    if (parent) return { de: `${m[1] === 'laterobasal' ? 'Seitlich-basaler' : 'Innen-basaler'} Ast – ${parent.de}`, la: `Ramus ${m[1] === 'laterobasal' ? 'laterobasalis' : 'mediobasalis'} (${parent.la})`, quiz: false };
  }
  if ((m = /^(superior|inferior) (part|branch) of (.+)$/.exec(n))) return null;
  if ((m = /^(superior|inferior) part of (anterior|medial) segmental vein$/.exec(n))) return null;
  // Leber
  if ((m = /^hepatovenous segment (ii|iii|iv|v|vi|vii|viii|ix)$/.exec(n))) return { de: `Lebersegment ${LOBE[m[1]]}`, la: `Segmentum hepatis ${LOBE[m[1]]}`, quiz: false };
  if ((m = /^(anterior|posterior|lateral|medial) (inferior|superior) (segmental branch of portal vein|segmental hepatic artery|segmental tributary of (?:middle )?hepatic vein|tributary of hepatic biliary tree)$/.exec(n))) {
    const pos = `${HEPSEG[m[1]]}s ${HEPSEG[m[2]]}s`.replace('es', 'e').replace(/s /, ' ');
    const posTxt = `${HEPSEG[m[1]]}n ${HEPSEG[m[2]]}n`; // "vorderen unteren"
    const posLa = `${HEPSEG_LA[m[1]]} ${HEPSEG_LA[m[2]]}`;
    void pos;
    if (/portal/.test(m[3])) return { de: `Pfortaderast zum ${posTxt} Lebersegment`, la: `Ramus segmentalis ${posLa} venae portae` };
    if (/hepatic artery/.test(m[3])) return { de: `Leberarterienast zum ${posTxt} Segment`, la: `Ramus segmentalis ${posLa} arteriae hepaticae` };
    if (/biliary/.test(m[3])) return { de: `Gallengang des ${posTxt} Lebersegments`, la: `Ductus biliferus segmenti ${posLa}` };
    return { de: `Lebervenenast aus dem ${posTxt} Segment`, la: `Ramus ${posLa} venae hepaticae` };
  }
  if ((m = /^caudate lobe (branch of portal vein|branch of hepatic artery|tributary of hepatic biliary tree)$/.exec(n))) {
    if (/portal/.test(m[1])) return { de: 'Pfortaderast zum Lobus caudatus', la: 'Ramus lobi caudati venae portae' };
    if (/artery/.test(m[1])) return { de: 'Leberarterienast zum Lobus caudatus', la: 'Ramus lobi caudati arteriae hepaticae' };
    return { de: 'Gallengang des Lobus caudatus', la: 'Ductus lobi caudati' };
  }
  return null;
}

/* ---------- Suchbegriffe (Alltagssprache) ---------- */
function synonymsOf(n, sys) {
  const S = [];
  const add = (re, ...w) => { if (re.test(n)) S.push(...w); };
  add(/valve|leaflet|cusp|papillary|wall of (atrium|ventricle)|coronary|cardiac|interventricular|conus/, 'Herz', 'Cor');
  add(/bronch|trachea|lingular|segmental (artery|vein)/, 'Lunge', 'Pulmo', 'Atemwege');
  add(/hepat|liver|biliary|portal|caudate lobe/, 'Leber', 'Hepar');
  add(/gyrus|lobule|lobe$|cerebell|thalam|hippocamp|ventricle$|corpus callosum|pons|midbrain|medulla|brain|colliculus|geniculate|capsule|white matter|insula|fornix|amygdala|putamen|pallidus|caudate nucleus/, 'Gehirn', 'Hirn', 'Cerebrum');
  add(/cerebral|cerebellar|basilar|communicating|callosomarginal|pericallosal|choroidal|pontine/, 'Gehirn', 'Hirnarterie');
  add(/femur|vastus|rectus femoris|sartorius|adductor (longus|brevis|magnus|minimus)|gracilis|semitendinosus|semimembranosus|biceps femoris|femoral/, 'Oberschenkel');
  add(/tibia|fibula|gastrocnemius|soleus|tibialis|fibularis|popliteus|plantaris/, 'Unterschenkel', 'Wade', 'Bein');
  add(/humerus|biceps brachii|triceps|brachialis|coracobrachialis|brachial/, 'Oberarm', 'Arm');
  add(/radius|ulna|carpi|digitorum|pollicis|pronator|supinator|brachioradialis|interosse/, 'Unterarm', 'Hand');
  add(/phalanx|metacarpal|capitate|hamate|lunate|pisiform|scaphoid|trapezi|triquetral|lumbrical|palmar/, 'Hand', 'Finger');
  add(/metatarsal|calcaneus|talus|cuboid|cuneiform|navicular|toe|hallucis|plantar/, 'Fuß', 'Zehe');
  add(/vertebra|intervertebral|sacrum/, 'Wirbelsäule', 'Rücken');
  add(/\brib\b|costal|sternum|manubrium|xiphoid|intercostal/, 'Brustkorb', 'Thorax');
  add(/frontal bone|parietal|occipital bone|temporal bone|sphenoid|ethmoid|maxilla|mandible|zygomatic|nasal|lacrimal bone|vomer|palatine/, 'Schädel', 'Kopf', 'Cranium');
  add(/tooth/, 'Zahn', 'Gebiss');
  add(/eye|rectus$|oblique$|cornea|iris|lens|sclera|vitreous|retina|choroid$|optic/, 'Auge', 'Oculus');
  add(/gluteus/, 'Po', 'Gesäß');
  add(/trapezius|rhomboid|levator scapulae|longissimus|iliocostalis|spinalis|splenius|rotator|interspinal/, 'Rücken', 'Nacken');
  add(/deltoid|supraspinatus|infraspinatus|teres|subscapularis/, 'Schulter', 'Rotatorenmanschette');
  add(/pectoralis/, 'Brust', 'Brustmuskel');
  add(/colon|rectum|appendix|cecum|ileocecal/, 'Darm', 'Dickdarm');
  add(/jejunum|ileum|duodenum/, 'Darm', 'Dünndarm');
  add(/stomach|esophag/, 'Magen-Darm', 'Verdauung');
  add(/kidney|ureter|bladder|urethra/, 'Harnwege', 'Niere');
  add(/larynx|cartilage|vocal|arytenoid|cricoid|thyroid cartilage|epiglottis/, 'Kehlkopf', 'Larynx');
  if (sys === 'arterien') S.push('Arterie', 'Schlagader', 'Gefäß');
  if (sys === 'venen') S.push('Vene', 'Gefäß');
  if (sys === 'muskeln') S.push('Muskel');
  if (sys === 'skelett' && !/tooth/.test(n)) S.push('Knochen');
  return [...new Set(S)];
}

/* ---------- Hauptfunktion ---------- */
export function describeElement(rawName, concept, fileId) {
  let name = rawName.trim();
  if (!name) return null;
  let n = name.toLowerCase();
  let side = null;
  const sm = /\b(left|right)\b/.exec(n);
  if (sm) { side = sm[1] === 'left' ? 'l' : 'r'; n = n.replace(/\b(left|right) /g, '').replace(/\b(left|right)\b/g, '').replace(/\s+/g, ' ').trim(); }
  // Generische/unbrauchbare Namen auslassen
  if (/^(cavity of (atrium|ventricle)|interpeduncular fossa|interventricular foramen|anatomical conduit space|subarachnoid incisure)$/.test(n)) return null;
  const sys = systemOf(n);
  let entry = DICT[n] ? { de: DICT[n][0], la: DICT[n][1], desc: DICT[n][2], quiz: DICT[n][3] !== false } : rules(n);
  let auto = false;
  if (!entry) { entry = { de: cap(n), la: '', auto: true }; }
  if (entry.auto) auto = true;
  const base = slug(n);
  const it = {
    id: base + (side ? '-' + side : ''),
    base,
    de: entry.de,
    la: entry.la || '',
    en: cap(n),
    sys,
    desc: entry.desc || genericDesc(n, sys),
    quiz: !auto && entry.quiz !== false && sys !== 'haut',
  };
  const syn = synonymsOf(n, sys);
  if (syn.length) it.syn = syn;
  if (side) it.side = side;
  const col = colorOf(n, sys); if (col) it.color = col;
  if (auto) it.auto = true;
  return it;
}

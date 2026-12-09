// Anatomia Service Worker: App-Shell und Modell offline verfügbar machen
const CACHE = 'anatomia-v1';
const SHELL = ['./', 'index.html', 'css/app.css', 'js/app.js', 'vendor/three.module.js',
  'vendor/jsm/controls/OrbitControls.js', 'vendor/jsm/loaders/GLTFLoader.js', 'vendor/jsm/libs/meshopt_decoder.module.js',
  'vendor/jsm/environments/RoomEnvironment.js', 'vendor/jsm/utils/BufferGeometryUtils.js', 'manifest.webmanifest', 'icons/icon.svg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const isData = url.pathname.includes('/data/');
  if (isData) {
    // Modell: Cache zuerst (Versionsparameter im URL sorgt für Updates)
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }));
  } else {
    // App-Shell: Netzwerk zuerst, sonst Cache
    e.respondWith(fetch(e.request).then((res) => {
      if (res.ok) caches.open(CACHE).then((c) => c.put(e.request, res.clone()));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true })));
  }
});

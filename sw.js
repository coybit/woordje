/* Woordje service worker: app shell works offline; the OCR engine and Dutch data are cached on demand. */
const VERSION = 'v100';
const SHELL = 'woordje-shell-' + VERSION;
const OCR = 'woordje-ocr-v1';           // big, rarely changing files (kept across shell versions)
const DICT = 'woordje-dict-1';           // the dictionary file; new name when the file in dict/ changes
const FONTS = 'woordje-fonts-v1';
const SHELL_FILES = ['./', 'index.html', 'verbs.js', 'verbs-notes.js', 'adjadv.js', 'dict.js', 'phrases1.js', 'phrases2.js', 'phrases3.js', 'phrases4.js', 'phrases5.js', 'piper.js', 'hooks1.js', 'hooks2.js', 'hooks.js', 'pick.js', 'phrases.js', 'review.js', 'grammar.js', 'mt.js', 'mt2.js', 'mt3.js', 'mt4.js', 'mt5.js', 'mt6.js', 'mt7.js', 'tenses.js', 'er.js', 'passive.js', 'fillers.js', 'native.js', 'street1.js', 'street2.js', 'street3.js', 'street4.js', 'street.js', 'playlist1.js', 'playlist.js', 'sprong1.js', 'sprong.js', 'confused1.js', 'confused.js', 'data/freq1.js', 'freq.js', 'nav.js', 'earworms.js', 'drills-data.js', 'drills-audio.js', 'drills.js', 'stats.js', 'offline.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'];
const OCR_FILES = ['vendor/tesseract/tesseract.min.js', 'vendor/tesseract/worker.min.js', 'vendor/tesseract/tesseract-core-lstm.wasm.js', 'vendor/tesseract/tesseract-core-simd-lstm.wasm.js', 'vendor/tesseract/lang/nld.traineddata.gz'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => (k.startsWith('woordje-shell-') && k !== SHELL) || (k.startsWith('woordje-dict-') && k !== DICT)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('message', async (e) => {
  if (!e.data || e.data.type !== 'cache-ocr') return;
  const port = e.ports && e.ports[0], c = await caches.open(OCR);
  try {
    for (let i = 0; i < OCR_FILES.length; i++) {
      const url = new URL(OCR_FILES[i], self.registration.scope).href;
      if (!(await c.match(url))) { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); await c.put(url, r); }
      if (port) port.postMessage({ done: i + 1, total: OCR_FILES.length });
    }
    if (port) port.postMessage({ ok: true });
  } catch (err) { if (port) port.postMessage({ error: String(err) }); }
});

self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (url.pathname.includes('/audio/')) return;                                                                 // let the browser stream audio (range requests)
    if (url.pathname.includes('/vendor/tesseract/')) { e.respondWith(cacheFirst(req, OCR)); return; }          // large and immutable
    if (url.pathname.includes('/dict/')) { e.respondWith(cacheFirst(req, DICT)); return; }                      // large and immutable
    e.respondWith(networkFirst(req, SHELL)); return;                                                              // always try for the newest, fall back offline
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') e.respondWith(staleWhileRevalidate(req, FONTS));
});

async function cacheFirst(req, name) {
  const c = await caches.open(name), hit = await c.match(req); if (hit) return hit;
  const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r;
}
async function networkFirst(req, name) {
  const c = await caches.open(name);
  try { const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r; }
  catch { const hit = await c.match(req, { ignoreSearch: true }); if (hit) return hit; if (req.mode === 'navigate') { const idx = await c.match('index.html'); if (idx) return idx; } throw new Error('offline'); }
}
async function staleWhileRevalidate(req, name) {
  const c = await caches.open(name), hit = await c.match(req);
  const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
  return hit || net;
}

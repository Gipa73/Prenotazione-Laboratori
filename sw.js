/* Prenotazione laboratori — © 2026 Papa Gianpaolo
   Ad ogni aggiornamento cambiare VERSION (e NOTES): l'app mostra l'avviso "Nuova versione disponibile". */
const VERSION = '3.2';
const NOTES = 'Avviso automatico quando è disponibile una nuova versione.';
const CACHE = 'prenotazione-laboratori-v' + VERSION;
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];
const LAZY = ['./lib/xlsx.full.min.js', './lib/pdf.min.js', './lib/pdf.worker.min.js'];
const fresh = u => new Request(u, { cache: 'reload' });

// Scarica la nuova versione e resta in attesa finché l'utente non sceglie "Aggiorna"
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(CORE.map(fresh)).then(() => c.addAll(LAZY.map(fresh)).catch(() => {})))
  );
});

self.addEventListener('message', e => {
  if (e.data === 'skipWaiting') self.skipWaiting();
  if (e.data && e.data.type === 'version' && e.ports[0]) e.ports[0].postMessage({ version: VERSION, notes: NOTES });
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('prenotazione-laboratori-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Pagina: la versione installata, così l'aggiornamento arriva solo quando lo accetti
  if (req.mode === 'navigate') {
    e.respondWith(
      caches.open(CACHE).then(c => c.match('./index.html')).then(hit => hit || fetch(req))
    );
    return;
  }

  // File dell'app e font: prima la cache, poi la rete
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/.test(url.hostname)) {
    e.respondWith(
      caches.open(CACHE).then(c => c.match(req, { ignoreSearch: url.origin === location.origin }).then(hit => hit || fetch(req).then(r => {
        if (r.ok || r.type === 'opaque') c.put(req, r.clone());
        return r;
      })))
    );
  }
});

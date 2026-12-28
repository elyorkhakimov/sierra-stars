/* Works offline: try the network first so updates arrive, fall back to the saved copy. */
const CACHE = 'sierra-stars-10';
const FILES = ['./', 'index.html', 'style.css', 'js/core.js', 'js/math.js', 'js/ela.js', 'js/ela-more.js', 'js/official.js', 'js/assess.js', 'js/ptasks.js', 'js/prompts.js', 'js/examples.js', 'js/ways.js', 'js/backup.js', 'js/tools.js', 'js/doodle.js', 'js/app.js', 'manifest.webmanifest', 'icon.svg', 'mw-logo.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sierra-stars-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

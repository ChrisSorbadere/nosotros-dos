const CACHE = 'nosotros-dos-v14';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-180.png', './favicon-32.png', './maskable-192.png', './maskable-512.png', './favicon.ico', './fonts/bodoni-moda-latin-400-normal.woff2', './fonts/bodoni-moda-latin-600-normal.woff2', './fonts/figtree-latin-400-normal.woff2', './fonts/figtree-latin-600-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c =>
      Promise.allSettled(ASSETS.map(a => c.add(a)))
    )
  );
  self.skipWaiting();
});

// Stockage partagé avec les autres applis de chrissorbadere.github.io : n'effacer que ses propres caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith('nosotros-dos-') && k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  // Pages (navigation) : réseau d'abord, cache en secours → mises à jour immédiates + offline fiable
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then(r => {
          const copy = r.clone();
          caches.open(CACHE).then(c => c.put('./index.html', copy));
          return r;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Reste (icônes, polices) : cache d'abord, puis réseau + mise en cache
  e.respondWith(
    caches.match(e.request).then(r =>
      r || fetch(e.request).then(resp => {
        if (resp.ok && (e.request.url.startsWith(self.location.origin) || e.request.url.includes('fonts.g'))) {
          const copy = resp.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return resp;
      })
    )
  );
});

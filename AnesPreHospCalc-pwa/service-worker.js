const CACHE_NAME = 'aph-calc-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/main.js',
  './js/navigation/navigation.js',
  './js/utils/dom-helpers.js',
  './js/data/oxigeno-data.js',
  './js/data/pediatria-data.js',
  './js/data/peso-ideal-data.js',
  './js/data/aminas-data.js',
  './js/data/sedantes-data.js',
  './js/data/medicamentos-data.js',
  './js/features/oxigeno.js',
  './js/features/pediatria.js',
  './js/features/peso-ideal.js',
  './js/features/aminas.js',
  './js/features/sedantes.js',
  './js/features/biblioteca.js',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-192.png',
  './icon-maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache-first con actualización en segundo plano, y respaldo a caché si no hay red.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
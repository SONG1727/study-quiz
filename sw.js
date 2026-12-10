const CACHE_NAME = 'study-quiz-cache-v14';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './manifest.webmanifest',
  './icons/app-icon.svg',
  './icons/icon-180.png',
  './icons/icon-512.png',
  './js/storage.js',
  './js/fintech-data.js',
  './js/frm-data.js',
  './js/econometrics-data.js',
  './js/finmarket-data.js',
  './js/parser.js',
  './js/practice.js',
  './js/cloud-sync.js',
  './js/supabase-config.js',
  './js/auth.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Network-First for same-origin GET requests so iPad always picks up updated question packs when online,
// and gracefully falls back to offline cache when offline. Cross-origin requests (e.g. api.github.com) are untouched.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((networkRes) => {
        if (networkRes && networkRes.ok) {
          const cloned = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(req, cloned);
          });
        }
        return networkRes;
      })
      .catch(() => {
        return caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        });
      })
  );
});

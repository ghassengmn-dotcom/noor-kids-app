const CACHE_NAME = 'noor-kids-pwa-v5';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './src/styles/main.css',
  './src/data/extraCategories.js',
  './src/data/curriculum.js',
  './src/data/voices.js',
  './src/art/extraIllustrations.js',
  './src/art/illustrations.js',
  './src/audio/voiceRecorder.js',
  './src/audio/soundEngine.js',
  './src/modes/rubMode.js',
  './src/modes/traceMode.js',
  './src/modes/wordBuilderMode.js',
  './src/parent/parentCorner.js',
  './src/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first with offline cache fallback so updates apply immediately while staying 100% offline-capable
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

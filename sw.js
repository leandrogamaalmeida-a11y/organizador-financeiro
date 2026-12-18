const CACHE_NAME = 'financaspro-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './watermarked_img_13753465109113267068.png',
  './watermarked_img_10927919845227977217.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});

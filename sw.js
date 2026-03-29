// Simple Service Worker for offline caching
const CACHE_NAME = 'arya-rifa-v1';
const urlsToCache = [
  './undangan-arya-rifa.html',
  './manifest.json',
  './video background.mp4',
  './Vocaroo 19gaplYOJnI1.mp3',
  './cerita kami.jpg',
  './foto 1.jpg',
  './foto 2.jpg',
  './foto 3.jpg',
  './foto 4.jpg',
  './foto 5 (2).jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});

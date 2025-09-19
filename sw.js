// A basic service worker for PWA installability
self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
});

self.addEventListener('fetch', (event) => {
  // This service worker doesn't implement a caching strategy.
  // It's the minimum required for the app to be installable.
  event.respondWith(fetch(event.request));
});

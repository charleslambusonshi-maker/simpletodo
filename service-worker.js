const CACHE_NAME = 'Todo List';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];


self.addEventListener('install', (event) => {
event.waitUntil(
caches.open(CACHE_NAME)
.then(cache => {
console.log('Caching app assets ... ');
return cache.addAll(ASSETS_TO_CACHE);
})
);
});


self.addEventListener('activate', (event) => {
event.waitUntil(
caches.keys().then(keys =>
Promise.all(
keys.filter(key => key !== CACHE_NAME)
.map(key=> caches.delete(key))
)
)
);
console.log('Service Worker activated');
});


self.addEventListener('fetch', (event) => {
event.respondWith(
caches.match(event.request)
.then(cachedResponse => {
return cachedResponse || fetch(event.request);
})
);
});




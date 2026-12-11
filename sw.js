const CACHE = 'muscu-v3-premium-6';
const FILES = ['./', './index.html', './machines.js', './manifest.webmanifest', './icon-192.png', './icon-180.png', './image/abducteurs.webp', './image/adducteurs.webp', './image/hack-squat.webp', './image/leg-curl-allonge.webp', './image/leg-curl-assis.webp', './image/leg-extension.webp'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('muscu-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  const req = event.request, isPage = req.mode === 'navigate' || new URL(req.url).pathname.endsWith('.html');
  if (isPage) { event.respondWith(fetch(req).then(response => { if(response.ok) caches.open(CACHE).then(cache=>cache.put(req,response.clone())); return response; }).catch(() => caches.match(req).then(hit=>hit||caches.match('./index.html')))); return; }
  event.respondWith(caches.match(req).then(hit => hit || fetch(req).then(response => { if(response.ok)caches.open(CACHE).then(cache=>cache.put(req,response.clone())); return response; }).catch(() => caches.match('./index.html'))));
});

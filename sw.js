const CACHE_NAME = 'mbksadiq-shell-v2';
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icons/mbksadiq-192.png', '/icons/mbksadiq-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Never cache API/auth/database requests or dynamic business records.
  if (/supabase|\/rest\/|\/auth\/|\/functions\/|\/storage\//i.test(url.href)) return;
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).then(res => {
      if (res.ok) caches.open(CACHE_NAME).then(c => c.put('/index.html', res.clone()));
      return res;
    }).catch(() => caches.match('/index.html').then(cached => cached || caches.match('/'))));
    return;
  }
  event.respondWith(caches.match(req).then(cached => cached || fetch(req).then(res => {
    if (res.ok && url.pathname.startsWith('/icons/')) caches.open(CACHE_NAME).then(c => c.put(req, res.clone()));
    return res;
  })));
});

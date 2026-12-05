/* Diya CRM service worker: app files phone me save rehti hain, isliye website turant khulti hai.
   Data hamesha Apps Script se aata hai (ye file use cache nahi karti). */
const CACHE = 'diya-crm-v4';
const SHELL = ['./', 'index.html', 'style.min.css?v=4', 'app.min.js?v=4', 'config.js?v=4', 'india-map.js', 'fonts/inter.woff2', 'manifest.json', 'icon.svg', 'icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Stale-while-revalidate: cache se turant do, peeche se naya version lao
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(cache => cache.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  })));
});

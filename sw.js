// Rede primeiro: as atualizações chegam logo. Sem internet, usa a última cópia guardada.
// Os pedidos à base de dados e às contas nunca passam por aqui.
const CACHE = 'gestao-integrada-4';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icone-192.png'];
const FB = ['app', 'auth', 'firestore'].map(x => `https://www.gstatic.com/firebasejs/13.5.1/firebase-${x}.js`);
const FORA = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE).then(() => Promise.allSettled(FB.map(u => c.add(u))))));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !FORA.includes(u.hostname))) return;
  const rede = () => fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return r;
  });
  if (FB.includes(e.request.url)) return e.respondWith(caches.match(e.request).then(r => r || rede()));
  e.respondWith(rede().catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(c => c.length ? c[0].focus() : self.clients.openWindow('./')));
});

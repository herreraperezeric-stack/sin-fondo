/* Guarda una copia para abrir sin internet. Siempre intenta primero la versión nueva. */
const C = 'sin-fondo-1', TODO = ['./', 'lib/three.min.js', 'lib/peerjs.min.js', 'lib/qrcode.js', 'lib/letras.css', 'manifest.webmanifest', 'icono-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(TODO)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x != C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method != 'GET' || new URL(e.request.url).origin != location.origin) return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)) } return r }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./')))) });

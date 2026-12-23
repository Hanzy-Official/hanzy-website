const CACHE='hanzy-admin-shell-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./admin.html','./admin.webmanifest','./icons/hanzy-192.png','./icons/hanzy-512.png']).catch(()=>{})));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;if(u.pathname.endsWith('/admin.html')||u.pathname.endsWith('/')){e.respondWith(fetch(e.request).catch(()=>caches.match('./admin.html')));}});

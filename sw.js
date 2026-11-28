const V='precos-v5',SHELL=['./','./index.html','./manifest.webmanifest','./lib/jspdf.umd.min.js','./lib/jspdf.plugin.autotable.min.js','./logos/tg.jpg','./logos/sdc.jpg','./logos/sde.jpg','./logos/sdp.jpg','./logos/sdf.jpg','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./thumb.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>{const net=fetch(e.request).then(r=>{if(r&&r.ok&&(r.type==='basic'||r.type==='cors')){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);return hit||net}))});

const V='precos-v6',SHELL=['./','./index.html','./manifest.webmanifest','./lib/jspdf.umd.min.js','./lib/jspdf.plugin.autotable.min.js','./logos/tg.jpg','./logos/sdc.jpg','./logos/sde.jpg','./logos/sdp.jpg','./logos/sdf.jpg','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./thumb.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const keep=(req,r)=>{if(r&&r.ok&&(r.type==='basic'||r.type==='cors')){const cp=r.clone();caches.open(V).then(c=>c.put(req,cp))}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  const fresh=q.mode==='navigate'||/\.(html|webmanifest)$|\/$/.test(new URL(q.url).pathname);
  if(fresh){e.respondWith(fetch(q).then(r=>keep(q,r)).catch(()=>caches.match(q).then(h=>h||caches.match('./index.html'))));return}
  e.respondWith(caches.match(q).then(hit=>{const net=fetch(q).then(r=>keep(q,r)).catch(()=>hit);return hit||net}))});

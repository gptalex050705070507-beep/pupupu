/* кэш приложения: работает и без интернета; новая версия подхватывается при следующем открытии */
const V="pqc-e6af12b540";
const SHELL=["./","index.html","manifest.webmanifest","lib/pdf.min.js","lib/pdf.worker.min.js","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{ const r=e.request; if(r.method!=="GET") return; const u=new URL(r.url); if(u.origin!==location.origin) return;
 if(r.mode==="navigate"){ e.respondWith(fetch(r).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(V).then(c=>c.put("index.html",cp)); } return res; }).catch(()=>caches.match("index.html"))); return; }
 e.respondWith(caches.match(r).then(m=>m||fetch(r))); });
self.addEventListener("notificationclick",e=>{ e.notification.close(); e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow("./"))); });

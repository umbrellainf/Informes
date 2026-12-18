// Con internet: siempre la última versión publicada. Sin internet (o si tarda más de 4 s): la copia guardada.
const C='informe-v16',F=['./','index.html','informes.html','solicitud.html','clave.html','consultas.html','manifest.json','js/config.js','js/acceso.js','js/menu.js','libs/docx.js','libs/pdf-lib.js','iconos/icon-180.png','iconos/icon-192.png','iconos/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const copia=()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}));
 // Librerías e íconos: no cambian, se usan directo de la copia
 if(/\/(libs|iconos)\//.test(u.pathname)){e.respondWith(copia().then(r=>r||fetch(e.request)));return}
 const red=fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)return r;const k=r.clone();return caches.open(C).then(c=>c.put(u.origin+u.pathname,k)).catch(()=>{}).then(()=>r)});
 e.waitUntil(red.catch(()=>{}));
 const espera=new Promise(ok=>setTimeout(ok,4000)).then(copia).then(r=>r||red);
 e.respondWith(Promise.race([red,espera]).then(r=>r.ok?r:copia().then(c=>c||r),()=>copia().then(c=>c||Response.error())))});

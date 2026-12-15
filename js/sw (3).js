const C='informe-v12',F=['./','index.html','informes.html','solicitud.html','clave.html','manifest.json','js/config.js','js/acceso.js','js/menu.js','libs/docx.js','libs/pdf-lib.js','iconos/icon-180.png','iconos/icon-192.png','iconos/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});

// Hält Seite, Schriften und Scanner bereit, damit die Bibliothek auch ohne Internet aufgeht.
// Die Bücher selbst liegen in der Datenbank des Browsers und werden hier nie angefasst.
const C='sportbuecher-1',CORE=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','scanner.js','scanner.wasm'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sportbuecher-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>{const k=r.clone();if(r.ok)e.waitUntil(caches.open(C).then(c=>c.put('./',k)));return r}).catch(()=>caches.match('./')));
 else if(u.origin===location.origin||/^(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.host))e.respondWith(caches.match(q,{ignoreVary:true}).then(m=>m||fetch(q).then(r=>{const k=r.clone();if(r.ok)e.waitUntil(caches.open(C).then(c=>c.put(q,k)));return r})))});

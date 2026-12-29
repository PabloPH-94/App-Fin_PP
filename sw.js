// Guarda la app completa en el teléfono para abrirla sin internet.
// Al cambiar cualquier archivo, sube el número de versión.
const V='mis-finanzas-1';
const FILES=['./','app.webmanifest','icono-180.png','icono-192.png','icono-512.png','titulos-800.woff2','texto-400.woff2','texto-500.woff2','texto-700.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mis-finanzas-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(async c=>(await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)));
});

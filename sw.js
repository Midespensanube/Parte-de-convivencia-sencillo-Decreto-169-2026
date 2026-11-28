/* Permite abrir la aplicación sin conexión. Guarda solo los archivos de la aplicación, nunca datos del parte.
   Al abrirla con conexión, descarga en segundo plano la versión nueva, que se verá la siguiente vez. */
const CACHE='parte-convivencia-v1';
const ARCHIVOS=['./','./index.html','./manifest.webmanifest','./icono-192.png','./icono-512.png','./icono-maskable-512.png','./icono-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const guardado=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('./index.html'):undefined);
    const red=fetch(r).then(resp=>{if(resp.ok)c.put(r,resp.clone());return resp}).catch(()=>guardado);
    if(guardado){e.waitUntil(red);return guardado}
    return red;
  }));
});

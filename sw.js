/* PopFacade v2.2 — network-first so iPad always gets the fresh build */
const CACHE='popfacade-v2.2';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();})());});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{
    try{const fresh=await fetch(e.request);
      const c=await caches.open(CACHE);c.put(e.request,fresh.clone());return fresh;}
    catch(err){const hit=await caches.match(e.request);if(hit)return hit;throw err;}
  })());});

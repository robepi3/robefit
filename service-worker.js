const CACHE='robefit-v17-isolated';
const BASE=new URL('./',self.location.href);
const CORE=['./','./index.html','./manifest.webmanifest','./assets/robefit-icon-180.png','./assets/robefit-icon-192.png','./assets/robefit-icon-512.png','./xlsx.full.min.js'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(CORE.map(path=>new Request(new URL(path,BASE),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('robefit-')&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const isAppPage=event.request.mode==='navigate'||url.pathname===BASE.pathname||url.pathname===new URL('./index.html',BASE).pathname;
    if(!isAppPage){
      const hit=await cache.match(event.request);
      if(hit)return hit;
    }
    try{
      const response=await fetch(event.request);
      if(response.ok){try{await cache.put(event.request,response.clone());}catch{}}
      return response;
    }catch{
      const hit=await cache.match(event.request);
      if(hit)return hit;
      if(isAppPage){
        const fallback=await cache.match(new URL('./index.html',BASE));
        if(fallback)return fallback;
      }
      return new Response('Offline. Apri ROBE FIT quando sei connesso.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
  })());
});

const prefix='nogginbox:'+self.registration.scope+':';
const version=prefix+'1';
const assets=['index.html','app.webmanifest','icon-192.png','icon-512.png'];
const urls=assets.map(path=>new URL(path,self.registration.scope).href);
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll(urls)));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);url.search='';
  const entry=request.mode==='navigate' && (url.href===self.registration.scope || url.href===urls[0]);
  if(!entry&&!urls.includes(url.href))return;
  event.respondWith((async()=>{
    const key=entry?urls[0]:url.href;
    const cache=await caches.open(version);
    if(entry){
      try{
        const response=await fetch(request);
        if(response.ok){await cache.put(key,response.clone());return response}
      }catch{}
    }
    return await cache.match(key)||fetch(request);
  })());
});

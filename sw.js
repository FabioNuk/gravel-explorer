const CACHE='gravel-explorer-v20';
const APP=new URL('./index.html',self.registration.scope);
const FRESH=new URL(APP);
FRESH.searchParams.set('v','20');
const FILES=['./manifest.webmanifest','./icon-192.png','./icon-512.png','./barlow-bold.woff','./leaflet.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(FILES);
 const resp=await fetch(FRESH,{cache:'no-store'});
 if(!resp.ok)throw new Error('App unavailable');
 await c.put(APP,resp);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gravel-explorer-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==location.origin)return;
 if(e.request.mode==='navigate'&&(url.pathname===new URL(self.registration.scope).pathname||url.pathname===APP.pathname)){
  e.respondWith((async()=>{
   try{
    const response=await fetch(FRESH,{cache:'no-store'});
    if(!response.ok)throw new Error('App unavailable');
    const c=await caches.open(CACHE);
    await c.put(APP,response.clone());
    return response;
   }catch(error){return (await caches.match(APP))||Response.error()}
  })());
  return;
 }
 e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request)));
});

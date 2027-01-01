const cacheName='chan-khong-quiz-7-v1';
const root=self.registration.scope;
const files=['./','manifest.webmanifest','logo.svg','icon-180.png','icon-192.png','icon-512.png'].map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 await c.addAll(files.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('chan-khong-quiz-7-')&&k!==cacheName)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';
 const url=u.href===root+'index.html'?root:u.href;
 if(e.request.method!=='GET'||!files.includes(url))return;
 e.respondWith((async()=>{
 const c=await caches.open(cacheName);
 try{
 const res=await fetch(e.request);
 if(res.ok)await c.put(url,res.clone());
 return res;
 }catch(err){return (await c.match(url))||Response.error()}
 })());
});

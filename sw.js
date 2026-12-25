const nameOfCache='ican-mobile-b91ad5f11fbd9b';
const pathOf=path=>new URL(path,self.registration.scope).href;
const shell=["index.html","style.css","ican.js","icon-entry.js","brain-0.png","brain-1.png","brain-2.png","brain-3.png","brain-4.png","icon-bolt.png","icon-book.png","icon-cup.png","icon-drop.png","icon-fitness.png","icon-heart.png","icon-leaf.png","icon-mint.png","icon-moon.png","icon-night.png","icon-phone.png","icon-smoke.png","icon-star.png","icon-sugar.png","icon.png","poses-0.png","poses-1.png","poses-2.png","poses-3.png","poses-4.png","sunny.html","app.webmanifest","mint.html","mint.webmanifest","night.html","night.webmanifest"].map(pathOf);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(nameOfCache);
 await cache.addAll(shell.map(x=>new Request(x,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('ican-mobile-')&&key!==nameOfCache)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope)||req.headers.has('Authorization'))return;
 const resource=req.url.split('?')[0];
 const path=req.mode==='navigate'?(shell.includes(resource)?resource:pathOf('index.html')):req.url;
 if(!shell.includes(path))return;
 event.respondWith((async()=>{
  const cache=await caches.open(nameOfCache);
  return await cache.match(path) || fetch(req);
 })());
});

// Keeps Chase Cover Fab working with no signal. Newest version when online, saved copy when not.
const C='chase-cover-fab-1',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(C),k=e.request.mode==='navigate'?'./':e.request,net=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(k,r.clone());return r}),old=await c.match(k,{ignoreSearch:true});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))])})())});

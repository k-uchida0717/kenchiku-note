const C='kenchiku-v1',F=['./','vault.json','note.bin','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!(u.href.startsWith(self.registration.scope)||/^fonts\.g/.test(u.hostname)))return;
e.respondWith((async()=>{const c=await caches.open(C);if(/^fonts\.g/.test(u.hostname)){const h=await c.match(r);if(h)return h}
const k=new AbortController,t=setTimeout(()=>k.abort(),8000);try{const f=await fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache',signal:k.signal});clearTimeout(t);if(f.ok||f.type==='opaque')c.put(r,f.clone());return f}catch(x){clearTimeout(t);return await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&await c.match('./'))||Response.error()}})())});

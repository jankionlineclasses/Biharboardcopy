const V='copy-v1',F=['index.html','style.css','app.js','fonts.css'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.allSettled(F.map(async f=>{if(!(await c.match(f)))await c.add(f)}))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('copy-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),q=u.pathname.endsWith('/')?new URL('index.html',u).href:e.request;if(e.request.method!=='GET'||u.origin!==location.origin||!(u.href.startsWith(registration.scope)&&(typeof q==='string'||F.some(f=>u.pathname.endsWith('/'+f)))))return;
e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(q,{ignoreSearch:true});if(hit)return hit;const r=await fetch(e.request);if(r.ok)c.put(q,r.clone());return r}))});

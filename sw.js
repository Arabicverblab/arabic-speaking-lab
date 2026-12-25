const V='asl-39a4cd56d7';const CORE=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "app.js", "art.js", "book.js", "ex.js", "extra.js", "gloss.js", "i18n.js", "ord-alt.js", "saudi.js", "data/index.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith('asl-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(u.origin!==location.origin&&!font)return;
 if(!font&&(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html'))){
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;})
   .catch(()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||c.match('index.html')))));return;}
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:!font}).then(hit=>hit||fetch(r,font?undefined:{cache:'no-cache'}).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;}))));});

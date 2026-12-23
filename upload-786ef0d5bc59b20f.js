const V='asl-3689bd0a67';const FILES=["./", "index.html", "upload-8e91c1beedae59fb", "upload-5b9367683a0cf367.png", "upload-a13ea318fafebb00.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith('asl-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(u.origin!==location.origin&&!font)return;
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:!font}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;}).catch(()=>hit||(r.mode==='navigate'?c.match('index.html'):undefined));
  return hit||net;})));});

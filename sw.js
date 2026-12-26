const V='asl-6a76461a30',F='asl-fonts';const CORE=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "pic/", "lab/app.js", "lab/core.js", "lab/index.js", "lab/style.css", "lab/acc.js", "lab/acc.css"];const MORE=["lab/l/01.js", "lab/l/02.js", "lab/l/03.js", "lab/x/04.bin", "lab/x/05.bin", "lab/x/06.bin", "lab/x/07.bin", "lab/x/08.bin", "lab/x/09.bin", "lab/x/10.bin", "lab/x/11.bin", "lab/x/12.bin", "lab/x/13.bin", "lab/x/14.bin", "lab/x/15.bin", "lab/x/16.bin", "lab/x/17.bin", "lab/x/18.bin", "lab/x/19.bin", "lab/x/20.bin", "lab/x/21.bin", "lab/x/22.bin", "lab/x/23.bin", "lab/x/24.bin", "lab/x/25.bin", "lab/x/26.bin", "lab/x/27.bin", "lab/x/28.bin", "lab/x/29.bin", "lab/x/30.bin"];
const fresh=f=>new Request(f,{cache:'reload'});
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(fresh)).then(()=>Promise.allSettled(MORE.map(f=>c.add(fresh(f)))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==F&&k.startsWith('asl-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(u.origin!==location.origin&&!font)return;
 if(r.mode==='navigate'&&u.pathname.endsWith('/index.html')){e.respondWith(caches.open(V).then(c=>c.match(u.href.replace(/index\.html.*$/,''))).then(h=>h||fetch(r)));return;}
 e.respondWith(caches.open(font?F:V).then(c=>c.match(r,{ignoreSearch:!font}).then(hit=>hit||fetch(r,font?undefined:{cache:'no-cache'}).then(res=>{if(res&&!res.redirected&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;})
  .catch(x=>{if(r.mode==='navigate')return c.match('./');throw x;}))));});

const V='asl-a7f8dfd9b4',F='asl-fonts';const CORE=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "pic/", "lab/app.js", "lab/core.js", "lab/index.js", "lab/style.css"];const MORE=["lab/l/01.js", "lab/l/02.js", "lab/l/03.js", "lab/l/04.js", "lab/l/05.js", "lab/l/06.js", "lab/l/07.js", "lab/l/08.js", "lab/l/09.js", "lab/l/10.js", "lab/l/11.js", "lab/l/12.js", "lab/l/13.js", "lab/l/14.js", "lab/l/15.js", "lab/l/16.js", "lab/l/17.js", "lab/l/18.js", "lab/l/19.js", "lab/l/20.js", "lab/l/21.js", "lab/l/22.js", "lab/l/23.js", "lab/l/24.js", "lab/l/25.js", "lab/l/26.js", "lab/l/27.js", "lab/l/28.js", "lab/l/29.js", "lab/l/30.js"];
const fresh=f=>new Request(f,{cache:'reload'});
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(fresh)).then(()=>Promise.allSettled(MORE.map(f=>c.add(fresh(f)))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==F&&k.startsWith('asl-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(u.origin!==location.origin&&!font)return;
 if(r.mode==='navigate'&&u.pathname.endsWith('/index.html')){e.respondWith(caches.open(V).then(c=>c.match(u.href.replace(/index\.html.*$/,''))).then(h=>h||fetch(r)));return;}
 e.respondWith(caches.open(font?F:V).then(c=>c.match(r,{ignoreSearch:!font}).then(hit=>hit||fetch(r,font?undefined:{cache:'no-cache'}).then(res=>{if(res&&!res.redirected&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;})
  .catch(x=>{if(r.mode==='navigate')return c.match('./');throw x;}))));});

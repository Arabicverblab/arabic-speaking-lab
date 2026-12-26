# Build the GitHub Pages copy of Arabic Speaking Lab from the artifact's source files.
# usage: python3 -I build2.py SRC REPO   (REPO keeps its icon-192.png / icon-512.png)
import os, sys, json, shutil, hashlib, re
SRC, REPO = sys.argv[1], sys.argv[2]
keep = {'.git', 'tools', 'icon-192.png', 'icon-512.png', '.nojekyll'}
for f in os.listdir(REPO):
    if f in keep: continue
    p = os.path.join(REPO, f)
    shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
files = []
for root, dirs, fs in os.walk(SRC):
    rel = os.path.relpath(root, SRC)
    if rel.split(os.sep)[0] in ('tools',): continue
    for f in fs:
        if not (f.endswith(('.html', '.js', '.json', '.css')) ): continue
        if f in ('gen.part.js',): continue
        r = os.path.normpath(os.path.join(rel, f))
        os.makedirs(os.path.join(REPO, os.path.dirname(r)), exist_ok=True)
        shutil.copy(os.path.join(SRC, r), os.path.join(REPO, r))
        files.append(r.replace(os.sep, '/'))
html = open(os.path.join(REPO, 'index.html'), encoding='utf-8').read()
head_add = ('<link rel="manifest" href="manifest.webmanifest">\n'
            '<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">\n'
            '<link rel="apple-touch-icon" href="icon-192.png">\n'
            '<meta name="mobile-web-app-capable" content="yes">\n'
            '<meta name="apple-mobile-web-app-capable" content="yes">\n'
            '<meta name="apple-mobile-web-app-title" content="Speaking Lab">\n')
tc = '<meta name="theme-color" content="#2E6B5E">'
assert tc in html
html = html.replace(tc, tc + '\n' + head_add, 1)
html = html.replace('</body>', '<script>if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});}</script>\n</body>', 1)
open(os.path.join(REPO, 'index.html'), 'w', encoding='utf-8').write(html)
man = {"name": "Arabic Speaking Lab", "short_name": "Speaking Lab", "description": "চারপাশের আরবি — বলার অনুশীলন",
       "id": "./", "lang": "bn", "dir": "ltr", "start_url": "./", "scope": "./", "display": "standalone", "orientation": "portrait",
       "background_color": "#f5f1e8", "theme_color": "#2E6B5E",
       "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
                 {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"}]}
json.dump(man, open(os.path.join(REPO, 'manifest.webmanifest'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
core = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'] + sorted(f for f in files if f.endswith('.js') and not f.startswith(('i18n-', 'saudi-data', 'pic/l/'))) + ['data/index.json', 'pic/', 'pic/index.html', 'pic/style.css']
# picture lessons (pic/l/*.js): cached too, but a failed one never blocks the update
more = sorted(f for f in files if f.startswith('pic/l/'))
h = hashlib.sha256()
for f in sorted(files) + ['manifest.webmanifest']:
    h.update(f.encode()); h.update(open(os.path.join(REPO, f), 'rb').read())
ver = h.hexdigest()[:10]
sw = """const V='asl-%s';const CORE=%s;const MORE=%s;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.allSettled(MORE.map(f=>c.add(new Request(f,{cache:'reload'})))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith('asl-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(u.origin!==location.origin&&!font)return;
 if(!font&&(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html'))){
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;})
   .catch(()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||c.match('index.html')))));return;}
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:!font}).then(hit=>hit||fetch(r,font?undefined:{cache:'no-cache'}).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;}))));});
""" % (ver, json.dumps(core), json.dumps(more))
open(os.path.join(REPO, 'sw.js'), 'w').write(sw)
print('files', len(files), 'version', ver)

# Build the GitHub Pages copy of Arabic Speaking Lab.
# usage: python3 -I tools/build.py SRC REPO KEYFILE
#   KEYFILE = the lesson key (never put it in this repository; see tools/lock.js)
#   SRC  = built picture lessons: index.html, app.js, core.js, index.js, style.css, l/NN.js
#   REPO = this repository (keeps its icons, tools/ and .nojekyll)
import os, sys, json, shutil, hashlib, subprocess
SRC, REPO, KEYF = sys.argv[1], sys.argv[2], sys.argv[3]
FREE = [1]  # units that open without an account. Change here, then build again.
rd = lambda p: open(p, encoding='utf-8').read()
def wr(p, s): open(os.path.join(REPO, p), 'w', encoding='utf-8').write(s)
os.makedirs(os.path.join(REPO, 'lab', 'l'), exist_ok=True)
main = ['app.js', 'core.js', 'index.js', 'style.css']
less = sorted(f for f in os.listdir(os.path.join(SRC, 'l')) if f.endswith('.js'))
assert len(less) == 30, len(less)
for f in main: shutil.copy(os.path.join(SRC, f), os.path.join(REPO, 'lab', f))
unit = lambda f: (int(f[:2]) - 1) // 3 + 1
for d in ('l', 'x'): shutil.rmtree(os.path.join(REPO, 'lab', d), ignore_errors=True); os.makedirs(os.path.join(REPO, 'lab', d))
opened, locked = [f for f in less if unit(f) in FREE], [f for f in less if unit(f) not in FREE]
for f in opened: shutil.copy(os.path.join(SRC, 'l', f), os.path.join(REPO, 'lab', 'l', f))
if locked: subprocess.run(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lock.js'), KEYF, os.path.join(REPO, 'lab', 'x')] + [os.path.join(SRC, 'l', f) for f in locked], check=True)

html = rd(os.path.join(SRC, 'index.html'))
def rep(s, a, b):
    assert s.count(a) == 1, a; return s.replace(a, b)
html = rep(html, '<title>ছবি দেখে বলি: Arabic Speaking Lab</title>', '<title>Arabic Speaking Lab</title>\n<meta name="description" content="চারপাশের আরবি, খণ্ড ১: ছবি দেখে আরবি বলা, ৩০টি পাঠ, ছোট খেলা ও ঝালাই।">')
html = rep(html, '<link rel="preconnect" href="https://fonts.googleapis.com">',
  '<meta name="theme-color" content="#174a40">\n<link rel="manifest" href="manifest.webmanifest">\n'
  '<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-192.png">\n'
  '<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n'
  '<meta name="apple-mobile-web-app-title" content="Speaking Lab">\n<link rel="preconnect" href="https://fonts.googleapis.com">')
html = rep(html, 'href="style.css"', 'href="lab/style.css">\n<link rel="stylesheet" href="lab/acc.css"')
html = rep(html, '<script src="core.js"></script>', '<script>window.DIR="lab/";window.FREE=%s;</script>\n<script src="lab/acc.js"></script>\n<script src="lab/core.js"></script>' % json.dumps(FREE))
html = rep(html, 'src="index.js"', 'src="lab/index.js"'); html = rep(html, 'src="app.js"', 'src="lab/app.js"')
html = rep(html, '</body>', '<script>if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});}</script>\n</body>')
wr('index.html', html)

# pic/ was the address of these lessons for a short time: send it to the front page
os.makedirs(os.path.join(REPO, 'pic'), exist_ok=True)
wr('pic/index.html', '<!DOCTYPE html>\n<html lang="bn">\n<head>\n<meta charset="utf-8">\n<title>Arabic Speaking Lab</title>\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<script>location.replace("../"+location.hash);</script>\n</head>\n<body><p><a href="../">Arabic Speaking Lab</a></p></body>\n</html>\n')

icon = lambda n: {"src": "icon-%d.png" % n, "sizes": "%dx%d" % (n, n), "type": "image/png", "purpose": "any"}
wr('manifest.webmanifest', json.dumps({"name": "Arabic Speaking Lab", "short_name": "Speaking Lab", "description": "চারপাশের আরবি, খণ্ড ১: ছবি দেখে আরবি বলা",
  "id": "./", "lang": "bn", "dir": "ltr", "start_url": "./", "scope": "./", "display": "standalone", "orientation": "portrait",
  "background_color": "#fffdf7", "theme_color": "#174a40", "icons": [icon(192), icon(512)]}, ensure_ascii=False, indent=1))

core = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'pic/'] + ['lab/' + f for f in main + ['acc.js', 'acc.css']]  # folder addresses only: some hosts redirect .../index.html
more = ['lab/l/' + f for f in opened] + ['lab/x/' + f[:2] + '.bin' for f in locked]
h = hashlib.sha256()
for f in sorted(set(core + more + ['index.html', 'pic/index.html']) - {'./', 'pic/'}): h.update(f.encode()); h.update(open(os.path.join(REPO, f), 'rb').read())
ver = h.hexdigest()[:10]
# One version's files always come from one cache, so a page never mixes two versions.
# The browser looks for a new sw.js at each opening; the new version shows at the next one.
sw = """const V='asl-%s',F='asl-fonts';const CORE=%s;const MORE=%s;
const fresh=f=>new Request(f,{cache:'reload'});
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(fresh)).then(()=>Promise.allSettled(MORE.map(f=>c.add(fresh(f)))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==F&&k.startsWith('asl-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(u.origin!==location.origin&&!font)return;
 if(r.mode==='navigate'&&u.pathname.endsWith('/index.html')){e.respondWith(caches.open(V).then(c=>c.match(u.href.replace(/index\\.html.*$/,''))).then(h=>h||fetch(r)));return;}
 e.respondWith(caches.open(font?F:V).then(c=>c.match(r,{ignoreSearch:!font}).then(hit=>hit||fetch(r,font?undefined:{cache:'no-cache'}).then(res=>{if(res&&!res.redirected&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;})
  .catch(x=>{if(r.mode==='navigate')return c.match('./');throw x;}))));});
""" % (ver, json.dumps(core), json.dumps(more))
wr('sw.js', sw)
print('version', ver)

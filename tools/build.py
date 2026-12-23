import json, os, re, sys, hashlib, shutil
from PIL import Image, ImageDraw, ImageFont
SRC, OUT, FONT = sys.argv[1], sys.argv[2], sys.argv[3]
I192 = sys.argv[4] if len(sys.argv)>4 else 'icon-192.png'
I512 = sys.argv[5] if len(sys.argv)>5 else 'icon-512.png'
MAN = sys.argv[6] if len(sys.argv)>6 else 'manifest.webmanifest'
SWN = sys.argv[7] if len(sys.argv)>7 else 'sw.js'
os.makedirs(OUT, exist_ok=True)
html = open(os.path.join(SRC, 'index.html'), encoding='utf-8').read()

# 1) data bundle + fetch shim
data = {}
for f in sorted(os.listdir(os.path.join(SRC, 'data'))):
    if f.endswith('.json'):
        data['data/' + f] = json.load(open(os.path.join(SRC, 'data', f), encoding='utf-8'))
blob = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
shim = ('<script>window.__ASL_DATA=' + blob + ';(function(){var of=window.fetch&&window.fetch.bind(window);'
        'window.fetch=function(u,o){var s=typeof u==="string"?u:(u&&u.url)||"";var k=s.replace(/^\\.\\//,"").replace(/^.*?(data\\/[^?#]+).*$/,"$1");'
        'if(window.__ASL_DATA[k]){return Promise.resolve(new Response(JSON.stringify(window.__ASL_DATA[k]),{status:200,headers:{"Content-Type":"application/json"}}));}'
        'return of(u,o);};})();</script>\n')

# 2) inline static scripts
inlined = []
def inl(m):
    name = m.group(1)
    p = os.path.join(SRC, name)
    js = open(p, encoding='utf-8').read()
    assert '</script' not in js.lower(), name
    inlined.append(name)
    return '<script>/* ' + name + ' */\n' + js + '\n</script>'
first = html.index('<script src="book.js"></script>')
html = html[:first] + shim + html[first:]
html = re.sub(r'<script src="([a-z0-9.-]+\.js)"></script>', inl, html)
dynblocks=''
for nm in ['i18n-en.js','i18n-nl.js','saudi-data.js']:
    js=open(os.path.join(SRC,nm),encoding='utf-8').read(); assert '</script' not in js.lower() and '<!--' not in js
    dynblocks+='<script type="text/plain" id="asl-src-'+nm[:-3]+'">'+js+'</script>\n'
old_i18n='document.write(\'<script src="i18n-\'+o.lang+\'.js"><\\/script>\');'
old_sa='document.write(\'<script src="saudi-data.js"><\\/script>\');'
assert old_i18n in html and old_sa in html, 'loader not found'
html=html.replace(old_i18n,'__asl_run("i18n-"+o.lang);').replace(old_sa,'__asl_run("saudi-data");')
loader='<script>function __asl_run(n){var t=document.getElementById("asl-src-"+n);if(!t)return;var s=document.createElement("script");s.text=t.textContent;document.head.appendChild(s);}</script>\n'
k=html.index('<script>(function(){var o={};try{o=JSON.parse(localStorage.getItem(\'asl-v2\'))')
html=html[:k]+dynblocks+loader+html[k:]

# 3) PWA head tags + SW registration
head_add = ('<link rel="manifest" href="'+MAN+'">\n'
            '<link rel="icon" type="image/png" sizes="192x192" href="'+I192+'">\n'
            '<link rel="apple-touch-icon" href="'+I192+'">\n'
            '<meta name="mobile-web-app-capable" content="yes">\n'
            '<meta name="apple-mobile-web-app-capable" content="yes">\n'
            '<meta name="apple-mobile-web-app-title" content="Speaking Lab">\n')
html = html.replace('<meta name="theme-color" content="#2E6B5E">', '<meta name="theme-color" content="#2E6B5E">\n' + head_add, 1)
reg = ('<script>if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("'+SWN+'").catch(function(){});});}</script>\n')
html = html.replace('</body>', reg + '</body>', 1)
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(html)

# 4) dynamic scripts copied as files
dyn = []

# 5) icons
def icon(size, path, maskable=False):
    s = size * 4
    im = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if maskable:
        d.rectangle([0, 0, s, s], fill='#2E6B5E')
    else:
        d.rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * 0.22), fill='#2E6B5E')
    c = s / 2; r = s * (0.30 if maskable else 0.36)
    d.ellipse([c - r, c - r, c + r, c + r], outline='#C8A24A', width=max(4, s // 48))
    font = ImageFont.truetype(FONT, int(s * (0.40 if maskable else 0.48)))
    t = '\u0639'
    bb = d.textbbox((0, 0), t, font=font)
    w, h = bb[2] - bb[0], bb[3] - bb[1]
    d.text((c - w / 2 - bb[0], c - h / 2 - bb[1] + s * 0.02), t, font=font, fill='#FBF6E9')
    im.resize((size, size), Image.LANCZOS).save(os.path.join(OUT, path))
if os.environ.get('KEEP_ICONS'):
    for f in ('icon-192.png','icon-512.png'): shutil.copy(os.path.join(os.environ['KEEP_ICONS'], f), os.path.join(OUT, f))
else:
    icon(192, 'icon-192.png'); icon(512, 'icon-512.png')

# 6) manifest
man = {"name": "Arabic Speaking Lab", "short_name": "Speaking Lab", "description": "চারপাশের আরবি — বলার অনুশীলন",
       "lang": "bn", "dir": "ltr", "start_url": "./", "scope": "./", "display": "standalone", "orientation": "portrait",
       "background_color": "#f5f1e8", "theme_color": "#2E6B5E",
       "icons": [{"src": I192, "sizes": "192x192", "type": "image/png", "purpose": "any"},
                 {"src": I512, "sizes": "512x512", "type": "image/png", "purpose": "any"}]}
json.dump(man, open(os.path.join(OUT, 'manifest.webmanifest'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# 7) service worker, versioned by content hash
files = ['./', 'index.html', MAN, I192, I512]
hsh = hashlib.sha256()
for f in ['index.html','manifest.webmanifest','icon-192.png','icon-512.png']:
    hsh.update(open(os.path.join(OUT, f), 'rb').read())
ver = hsh.hexdigest()[:10]
sw = """const V='asl-%s';const FILES=%s;
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith('asl-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(u.origin!==location.origin&&!font)return;
 const page=r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/');
 if(page&&!font){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||c.match('index.html')))));return;}
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:!font}).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;}).catch(()=>hit);
  return hit||net;})));});
""" % (ver, json.dumps(files))
open(os.path.join(OUT, 'sw.js'), 'w').write(sw)
print('inlined', inlined, 'version', ver)
for f in sorted(os.listdir(OUT)):
    print(f, os.path.getsize(os.path.join(OUT, f)))

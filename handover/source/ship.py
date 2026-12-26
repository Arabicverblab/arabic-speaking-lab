"""অফলাইন ফাইল বানানো + প্রকল্প ফোল্ডারে কপি"""
import base64, re, os, shutil, glob
D='/home/user/w/out/'; F='/home/user/tools/node_modules/@fontsource/'; P='/mnt/project-files/speaking-lab-picture-sample/'
b=lambda p:base64.b64encode(open(F+p,'rb').read()).decode()
ff=''.join("@font-face{font-family:'%s';font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}"%(n,w,b(p%w),u) for n,ws,p,u in [('Anek Bangla',(400,600,700),'anek-bangla/files/anek-bangla-bengali-%d-normal.woff2','U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+20B9,U+25CC'),('Noto Naskh Arabic',(700,),'noto-naskh-arabic/files/noto-naskh-arabic-arabic-%d-normal.woff2','U+0600-06FF,U+0750-077F,U+200C-200F,U+FB50-FDFF,U+FE70-FEFC')] for w in ws)
rd=lambda f:open(D+f,encoding='utf8').read().replace('</script','<\\/script')
h=open(D+'index.html',encoding='utf8').read()
h=re.sub(r'<link rel="preconnect".*\n','',h);h=re.sub(r'<link href="https://fonts.*\n','',h)
h=h.replace('<link rel="stylesheet" href="style.css">','<style>'+ff+open(D+'style.css',encoding='utf8').read()+'</style>')
L=''.join('<script type="text/plain" id="L%s">%s</script>\n'%(os.path.basename(f)[:2],rd('l/'+os.path.basename(f))) for f in sorted(glob.glob(D+'l/*.js')))
for f in('core.js','index.js','app.js'):
    t='<script src="%s"></script>'%f; assert t in h
    h=h.replace(t,(L if f=='core.js' else '')+'<script>'+rd(f)+'</script>')
open(P+'chobi-dekhe-boli.html','w',encoding='utf8').write(h);print('offline',len(h.encode())//1024,'KB')
os.makedirs(P+'site/l',exist_ok=True)
for f in glob.glob(D+'*.*')+glob.glob(D+'l/*.js'): shutil.copyfile(f,P+'site/'+f[len(D):])
os.makedirs(P+'w/src',exist_ok=True)
for f in glob.glob('/home/user/w/*.*')+glob.glob('/home/user/w/src/*'): shutil.copyfile(f,P+'w/'+f[len('/home/user/w/'):])

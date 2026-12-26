/* শোধরানো: src/fix.txt (পাঠ ধরে; «id :: আরবি :: বাংলা | en | nl», ফাঁকা মানে যেমন ছিল) আর «আমি/আমরা» যোগ করার নিয়ম।
   gen.js দুবার ডাকে: শব্দ বদলের বাক্য যোগের আগে আর পরে। বদলের তালিকা LOG-এ জমে, Word ফাইল সেখান থেকে হয়। */
const fs=require('fs');const VB=require('./src/verbs.js');const T={};let cur=0;
for(const l of fs.readFileSync(__dirname+'/src/fix.txt','utf8').split('\n')){if(!l.trim()||l.startsWith('//'))continue;const h=l.match(/^# (\d+)/);if(h){cur=+h[1];T[cur]=T[cur]||{};continue}
 const p=l.split('::').map(x=>x.trim());if(p.length!==3)throw new Error('fix.txt: '+l);const [id,ar,t]=p,m=t.split('|').map(x=>x.trim());if(T[cur][id])throw new Error('fix.txt দুবার: '+cur+' '+id);T[cur][id]={ar,t:[m[0]||'',m[1]||'',m[2]||''],hit:0}}
const SAX={'21g8':'وْهَذَا الْبَاقِي: ثَلَاثِينْ تَاكَا، وْهَذِي فَاتُورْتَك.'};const PLX={'13k3':'سَلَالِمُ'};const LOG=[];const V1=new Set(Object.keys(VB).filter(k=>/^[أآ]/.test(k))),VN=new Set(Object.keys(VB).filter(k=>/^ن/.test(k)));
const bare=w=>w.replace(/[.،؟!:«»…؛]/g,'');
/* কর্তা আরবি ক্রিয়ায় আছে, বাংলায় নেই: আমি / আমরা বসে */
function auto(ar,bn){const w=ar.replace(/^(نَعَمْ|لَا|بَلَى|حَسَنًا|طَبْعًا|بِالطَّبْعِ)[،.!]\s*/,'').split(/\s+/).map(bare);let i=0;while(['ثُمَّ','وَ','لَا','لَنْ','لَمْ','بَعْدَ','ذَلِكَ','كُلَّ','يَوْمٍ'].includes(w[i]))i++;const v=(w[i]||'').replace(/^وَ/,'').replace(/^سَ/,'');
 const who=V1.has(v)?'আমি':VN.has(v)?'আমরা':'';const seg=bn.replace(/^(হ্যাঁ|না|আচ্ছা)[,।]\s*/,'').split(/[।!?:,]/)[0].trim().split(' ').pop();if(!who||!/(ই|ছি|লাম|ব|না|নি)$/.test(seg)||/(^|[\s«])(আমি|আমরা|আমাদের|আমাকে|আমার)(?=[\s,।])/.test(bn))return bn;
 const m=bn.match(/^((?:হ্যাঁ|না|আচ্ছা|অবশ্যই|ঠিক আছে|তারপর|এরপর|আর|এবং|এখন)[,!।]?\s+)/);return m?m[1]+who+' '+bn.slice(m[1].length):who+' '+bn}
module.exports=function(n,it,sw){const F=T[n]||{};
 const one=(o,x,id,wordCard)=>{const f=F[id],old={ar:x.ar,t:x.t.slice()};let ar=x.ar,t=x.t.slice();
  if(f){f.hit=1;if(f.ar)ar=f.ar;t=t.map((v,i)=>f.t[i]||v)}if(!wordCard&&!(f&&f.t[0]))t[0]=auto(ar,t[0]);
  for(let i=1;i<3;i++)if(/^[a-z]/.test(t[i])&&t[i].length>1&&/^c\d+[ab]$/.test(id)){t[i]=t[i][0].toUpperCase()+t[i].slice(1)}
  t=t.map(v=>v.replace(/(^|[\s(])"(?=\S)/g,'$1“').replace(/"/g,'”'));
  if(ar!==old.ar||t.join('|')!==old.t.join('|')){x.ar=ar;for(let i=0;i<3;i++)x.t[i]=t[i];LOG.push({n,id,st:o.st,old,ar,t:t.slice(),by:f?'hand':'auto'})}};
 it.filter(o=>(o.st==='sw')===sw).forEach(o=>{if(o.st==='dlg'&&o.a.sa){o.a.sa=o.a.sa.replace(/^\([^)]*\)\s*/,'');if(SAX[n+o.id])o.a.sa=SAX[n+o.id]}const two=o.p.length>1;if(o.a){o.a.t=o.a.t.slice();one(o,o.a,two?o.id+'a':o.b?o.id+'.w':o.id,!two&&!!o.b)}if(o.b){o.b.t=o.b.t.slice();const b0=o.b.ar;one(o,o.b,two?o.id+'b':o.id);
  if(o.st==='know'&&F[o.id]&&!F[o.id+'.w']){const m=o.b.ar.match(/^(هَذَا|هَذِهِ) (?:هُوَ |هِيَ )?(.+)$/);if(m){const c1=s=>s.replace(/\s*[؛،:;,].*$/,'');o.a.ar=c1(m[2]).replace(/[.!؟]$/,'').replace(/^اسْمُ /,'اِسْمُ ');o.a.t=[o.b.t[0].replace(/^(এ(টি|টা|রা|গুলো)|ইনি) (হলো |একজন |একটি |একটা )*/,'').replace(/[।!]$/,''),o.b.t[1].replace(/^(This is|These are) (an? )?/,'').replace(/[.!]$/,''),o.b.t[2].replace(/^(Dit|Deze) (is|zijn) (een )?/,'').replace(/[.!]$/,'')].map(c1)}
   if(PLX[n+o.id])o.pl=[o.a.ar,PLX[n+o.id],o.a.t.slice()];if(b0!==o.b.ar&&!o.pl)console.log('  ? বহুবচন নেই',n,o.id,o.a.ar)}}});
 /* শব্দের কার্ড: আরবিতে «হাযা/হাযিহি» না থাকলে বাংলাতেও «এটি/ইনি» থাকে না; দুই ভাগের কার্ডে শুধু প্রথম শব্দ */
 if(!sw)it.forEach(o=>{if(o.st!=='know'||!o.b||o.p.length>1)return;const x=o.a;x.t=x.t.slice();if(/[؛،:]\s+(وَهَذ|هِيَ |هُوَ )/.test(x.ar)){const c=s=>s.replace(/\s*[؛،:;,].*$/,'');x.ar=c(x.ar);x.t=x.t.map(c)}if(!/^هَذ/.test(x.ar))x.t[0]=x.t[0].replace(/^(এটি|এটা|এরা|এগুলো|এ|ইনি) (একজন |একটি |একটা )?/,'')});
 if(sw)for(const k in F)if(!F[k].hit&&!k.endsWith('.g'))console.log('  ! fix.txt পাঠ',n,'লাইন নেই',k)};
module.exports.LOG=LOG;module.exports.T=T;module.exports.auto=auto;

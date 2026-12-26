/* src → out: core.js + প্রতি পাঠের l/NN.js (ছবি + দরকারি জিনিস + লাইন) */
const fs=require('fs'),D='/home/user/w/';
require(D+'src/core.js');const PIC=globalThis.PIC,K=PIC.K,names=Object.keys(K);
const used=s=>names.filter(n=>new RegExp('(?<![\\w.$])'+n.replace('$','\\$')+'(?![\\w$])').test(s.replace(/'[^'\n]*'/g,m=>/[${]/.test(m)?m:"''")));
/* জিনিস */
const osrc=fs.readFileSync(D+'src/obj.js','utf8');const OB={};
for(const m of osrc.matchAll(/^O\.(\w+) = ([\s\S]*?);\n(?=O\.|\/\*|$)/gm)){if(OB[m[1]])throw 'dup obj '+m[1];OB[m[1]]=m[2]}
const OS=K.O;const rec=new Set();let on=false;
for(const n in OB){const u=used(OB[n]);let fn;try{fn=new Function('K',`const {${u.join(',')}}=K;return ${OB[n]}`)(K)}catch(e){throw new Error('obj '+n+' '+e.message)}Object.defineProperty(OS,n,{enumerable:true,configurable:true,get(){if(on)rec.add(n);return fn}})}
function lesson(n){const nn=String(n).padStart(2,'0');const src=fs.readFileSync(D+`src/p${nn}.js`,'utf8').replace(/^const COV.*\n/m,'');
 rec.clear();on=true;PIC.add(n,new Function('K',`const {${used(src).join(',')}}=K;\n${src}`));
 const ids=Object.keys(PIC.L[n]);for(const me of['b','g','G','B']){PIC.me=me==='G'?'g':me==='B'?'b':me;for(const id of ids){let s;try{s=PIC.draw(n+'/'+id,me==='G'?'g':me==='B'?'b':undefined)}catch(e){throw new Error(n+'/'+id+': '+e.message)}if(/NaN|undefined|\[object/.test(s))throw new Error(n+'/'+id+' bad: '+s.slice(Math.max(0,s.search(/NaN|undefined|\[object/)-80)).slice(0,120))}}on=false;PIC.me='b';
 return {nn,src,ids,obj:[...rec]}}
module.exports={lesson,PIC,OB,used,K};
if(require.main===module){
 const Ls=fs.readdirSync(D+'src').map(f=>(f.match(/^p(\d\d)\.js$/)||[])[1]).filter(Boolean).map(Number).sort((a,b)=>a-b);
 const all=Ls.map(lesson);const cnt={};all.forEach(l=>l.obj.forEach(x=>cnt[x]=(cnt[x]||0)+1));
 const min=s=>s.replace(/^\s*\/\*.*?\*\/\s*$/gm,'').replace(/^[ \t]+/gm,'').replace(/\n{2,}/g,'\n');
 fs.writeFileSync(D+'out/core.js',min(fs.readFileSync(D+'src/core.js','utf8')));
 const gen=require(D+'gen.js');const idx=[];
 all.forEach((l,i)=>{const n=Ls[i],data=gen(n,l.ids.filter(x=>!(/B$/.test(x)&&l.ids.includes(x.slice(0,-1)))));idx.push(data.idx);
  const ob=l.obj.sort().map(x=>`${x}:${OB[x]}`).join(',\n');const code=`const O_={\n${ob}};for(const k in O_)K.O[k]=K.O[k]||O_[k];\n`;
  const body=code+min(l.src);const s=`PIC.add(${n},K=>{const {${used(body+' ').filter(x=>x!=='O').join(',')}}=K;const O=K.O;\n${body}});\nPIC.fem(${n},${JSON.stringify(data.femDef)});\nLESSON(${n},${data.json});\n`;
  fs.writeFileSync(D+`out/l/${l.nn}.js`,s);const z=require('zlib').gzipSync(s).length;console.log(l.nn,'pics',l.ids.length,'obj',l.obj.length,(s.length/1024).toFixed(0)+'KB',(z/1024).toFixed(1)+'KB gz')});
 const AN=require(D+'anim.js');AN.load(PIC,K);const two=id=>{const a=AN.one(PIC,id,'b'),g=AN.one(PIC,id,'g'),n=t=>t.replace(/(id="|url\(#)[a-z]+\d+/g,'$1');return n(a)===n(g)?[a]:[a,g]};
 idx.forEach(c=>c.an=two('a'+c.n));const UN=[...new Set(idx.map(c=>c.u))].map(u=>({u,ut:idx.find(c=>c.u===u).ut,an:two('u'+u)}));
 fs.writeFileSync(D+'out/index.js','window.COURSE='+JSON.stringify(idx)+';\nwindow.UNITS='+JSON.stringify(UN)+';\nwindow.WEEK='+JSON.stringify([1,2,3,4,5,6,7].map(i=>two('w'+i)))+';\n');
 for(const f of['app.js','style.css','index.html'])if(fs.existsSync(D+'src/'+f))fs.copyFileSync(D+'src/'+f,D+'out/'+f);
}

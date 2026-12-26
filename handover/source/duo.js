/* «দুজন একসাথে» ধাপের জন্য কোন লাইন, আর ছবিতে কে জিজ্ঞেস করছে কে উত্তর দিচ্ছে */
const fs=require('fs');
module.exports=(n,items,F)=>{const src=fs.readFileSync(`/home/user/w/src/p${String(n).padStart(2,'0')}.js`,'utf8'),keep=new Set(F.ki),fem=F.f;
 const who=id=>{const m=src.match(new RegExp(`(?:^|[\\s,{])${id}: \\(\\) => (?:duo|strt|D)?\\w*\\('?\\w*'?,? ?\\{ w: '(\\w+)'[^\\n]*?\\}, \\{ w: '(\\w+)'`,'m'));return m?[m[1],m[2]]:null};
 const df=(it,k)=>fem[it.id]&&fem[it.id][k]&&fem[it.id][k].ar&&fem[it.id][k].ar!==it[k].ar;
 const bad=/يَا أَحْمَد|أُخْتِي|أَخِي|مَرْيَم|زَيْنَب|عَائِشَة|عُمَر|يُوسُف|\?\?/;
 const q=[],c=[],t=[];
 for(const it of items){if(keep.has(it.id))continue;
  if((it.st==='qa'||it.st==='req')&&df(it,'a')){const w=who(it.p[0]);if(!w||it.p[0].includes('/')||bad.test(it.a.ar+it.b.ar))continue;q.push({id:it.id,w,s:(df(it,'b')?2:0)+(it.st==='qa'?1:0)})}
  if(it.st==='cmd'&&df(it,'a')&&n!==16)c.push(it.id);
  if(it.st==='do'&&it.b&&!df(it,'b')&&!df(it,'a')&&it.b.ar.length<48)t.push(it.id)}
 q.sort((a,b)=>b.s-a.s);const seen=new Set();const Q=q.filter(z=>{const a=items.find(i=>i.id===z.id).a.ar;if(seen.has(a))return false;seen.add(a);return true}).slice(0,3).map(z=>[z.id,...z.w]);
 const M={1:[['q3','ahmad','yusuf'],['q4','ahmad','yusuf'],['q5','ahmad','yusuf']],24:[['q1','umar','ahmad'],['q2','umar','ahmad'],['q3','umar','ahmad']]};if(M[n]){Q.length=0;M[n].forEach(z=>{if(!df(items.find(i=>i.id===z[0]),'a'))console.log('duo?',n,z[0]);Q.push(z)})}
 /* কথাটা বক্তা অনুযায়ী বদলায়, না যাকে বলা হচ্ছে তার অনুযায়ী */
 const SP=/آسِفَة|فَاطِمَة|جَائِعَة|شَبْعَى|مُتَأَخِّرَة|مَعَ أُمِّي|صَدِيق|الدُّكْتُورَة/,FX={'11r2b':'بِكُلِّ سُرُورٍ، تَفَضَّلِي.','30r0a':['اُدْعُ لِي؛ أَنَا قَلِقَةٌ مِنَ الِامْتِحَانِ.','اُدْعِي لِي؛ أَنَا قَلِقٌ مِنَ الِامْتِحَانِ.']};
 Q.forEach(z=>{const it=items.find(i=>i.id===z[0]),o={};if(!{'23q7':1,'30q1':1,'30q3':1,'27q4':1,'28q8':1}[n+it.id])o.w=1;if(df(it,'a')&&/آسِفَة/.test(fem[it.id].a.ar))o.a='s';if(df(it,'b')&&SP.test(fem[it.id].b.ar))o.b='s';const x=FX[n+it.id+'b'],y=FX[n+it.id+'a'];if(x)o.bf=x;if(y)o.am=y;z.push(o)});
 return{q:Q,c:c.slice(0,Q.length<2?3:2),t:t.filter((_,i)=>i===1||i===Math.min(6,t.length-1)).slice(0,2)}};

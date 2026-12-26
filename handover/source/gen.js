/* বইয়ের JSON + src/mNN.js (হাতে লেখা মেটা) → পাঠের লাইন, অর্থ, আর কুইজের নিরাপদ বিকল্প */
const fs=require('fs'),vm=require('vm');const R=__dirname+'/data/',D=__dirname+'/src/';/* data/: অ্যাপের লাইনের উৎস */
const FIX=require('./fix.js');const JR=f=>JSON.parse(fs.readFileSync(R+f,'utf8')),EN=JR('en.json'),NL=JR('nl.json'),SA=JR('saudi.json');
const VB=require(D+'verbs.js'),NAMES=VB.NAMES;const GJ=JR('gloss.json'),GL=GJ.L,GW=GJ.W;
const numT=v=>{const B='এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চৌদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ'.split(' '),BT={20:'বিশ',30:'ত্রিশ',40:'চল্লিশ',50:'পঞ্চাশ',60:'ষাট',70:'সত্তর',80:'আশি',90:'নব্বই',100:'একশ'},E='one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),ET={20:'twenty',30:'thirty',40:'forty',50:'fifty',60:'sixty',70:'seventy',80:'eighty',90:'ninety',100:'one hundred'},N='een twee drie vier vijf zes zeven acht negen tien elf twaalf dertien veertien vijftien zestien zeventien achttien negentien'.split(' '),NT={20:'twintig',30:'dertig',40:'veertig',50:'vijftig',60:'zestig',70:'zeventig',80:'tachtig',90:'negentig',100:'honderd'};return v<20?[B[v-1],E[v-1],N[v-1]]:[BT[v],ET[v],NT[v]]};const CF=JR('cmdf.json'),cmdF=i=>CF[i]||null;
const G2=require('./gloss2.js'),MG=G2.MG;const SKL={};for(const k in GW){const z=k.replace(/[\u064B-\u0650]$/,'');if(SKL[z]==null)SKL[z]=GW[k]}
const les=n=>JR(String(n).padStart(2,'0')+'.json');
const UN=[['আমার সামগ্রী','My things','Mijn spullen'],['আমার দিন','My day','Mijn dag'],['আমার ঘর','My home','Mijn huis'],['আমার পরিবার','My family','Mijn familie'],['পথে','On the way','Onderweg'],['বিশ্ববিদ্যালয়ে','At university','Op de universiteit'],['বাজারে','At the market','Op de markt'],['মসজিদে','At the mosque','In de moskee'],['কাজ ও প্রযুক্তি','Work and technology','Werk en techniek'],['স্বাস্থ্য ও অনুভূতি','Health and feelings','Gezondheid en gevoelens']];
const TT=[["The book", "Het boek"], ["Pen and notebook", "Pen en schrift"], ["The bag", "De tas"], ["Waking up", "Wakker worden"], ["Personal hygiene", "Persoonlijke hygiëne"], ["My clothes", "Mijn kleren"], ["My room", "Mijn kamer"], ["The kitchen", "De keuken"], ["At the dining table", "Aan tafel"], ["Getting to know each other", "Kennismaken"], ["The guest", "De gast"], ["The phone", "De telefoon"], ["Leaving the house", "Van huis gaan"], ["Transport", "Vervoer"], ["Asking the way", "De weg vragen"], ["The classroom", "Het klaslokaal"], ["The library", "De bibliotheek"], ["The exam", "Het examen"], ["Vegetables and fruit", "Groente en fruit"], ["The clothes shop", "De kledingwinkel"], ["Price and payment", "Prijs en betalen"], ["Wudu", "De woedoe"], ["Prayer at the mosque", "Het gebed in de moskee"], ["The Quran circle", "De Koranles"], ["At the office", "Op kantoor"], ["The computer", "De computer"], ["The smartphone", "De smartphone"], ["At the doctor", "Bij de dokter"], ["At the pharmacy", "Bij de apotheek"], ["My feelings", "Mijn gevoelens"]];
const isAr=s=>/[\u0621-\u064A]/.test(s);
const strip=s=>s.replace(/[\u064B-\u0652\u0670]/g,'').replace(/[.،؟!:؛«»…]/g,' ').replace(/ٱ/g,'ا').replace(/\s+/g,' ').trim();
const STOP=new Set('هذا هذه ذلك تلك هل ما ماذا اين متى كيف من في على الى عن لا نعم انا انت يا جدا كثيرا لو سمحت سمحتِ فضلك مع هنا الان ثم او ام و ب ل قد كل يوم هو هي هم نحن الذي التي لي لك عندي عندك عندنا كم لمن اي ليس ليست ان لكن لان بعد قبل ايضا عليكم السلام وعليكم شكرا عفوا تفضل تفضلي حسنا كان كانت الله لله الحمد احمد يوسف مريم عمر خالد الي به بها له لها فيه فيها اسم'.split(' '));
const nrm=w=>w.replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة$/,'');
const stem=w=>{let x=nrm(w);x=x.replace(/^[وف](?=ال)/,'').replace(/^(بال|كال|ال|لل)/,'');if(x.length>4)x=x.replace(/(ها|هم|نا|كم|ات|ون|ين|ان|تي|ني|ك|ه|ي)$/,'');if(x.length>3)x=x.replace(/^[اتين]/,'');return x};
const toks=s=>{const r=new Set();for(const w of strip(s).split(' ')){const a=nrm(w);if(STOP.has(a)||STOP.has(a.replace(/^و/,''))||a.length<2)continue;r.add(stem(w))}return r};
const share=(a,b)=>{const A=toks(a),B=toks(b);for(const x of A)for(const y of B)if(x===y||(x.length>3&&y.length>3&&(x.startsWith(y)||y.startsWith(x))))return true;return false};
const ASSENT=/^(تفضل|تفضلي|حسنا|بكل سرور|بالطبع|نعم|بعد قليل|لحظ|ان شاء الله|لا باس|طيب|حاضر|بالتاكيد|طبعا|هيا)/;
const qk=s=>{const w=nrm(strip(s).split(' ')[0]);return {ما:'ma',ماذا:'madha',هل:'hal',اين:'ayna',متي:'mata',كيف:'kayfa',من:'man',كم:'kam',لمن:'li',عن:'madha',بكم:'kam',لماذا:'limadha',الي:'ayna',اي:'ay',ايهما:'ay',ايهم:'ay'}[w]||'x'};
const isV=s=>/^(ا|ن|ل[ان]) ?[\u0621-\u064a]{2,}/.test(nrm(strip(s)))&&/^[أنآ]/.test(strip(s))&&!/^(أنا|أنت|أحمد|أمي|أبي|أخي|أختي)/.test(strip(s));
const TIME=/(الان|يوم|صباح|مساء|ليل|فجر|ظهر|عصر|مغرب|عشاء|ساعة|بعد|قبل|غدا|امس|مبكر|دقيق|اسبوع|شهر|دائما|عندما)/,PLACE=/(^|\s)(في|علي|امام|خلف|بجانب|هنا|هناك|عند|بين|تحت|فوق|من|الي|قرب)(\s|$)|قريب|بعيد/;
/* b' কি a-র উত্তর হতে পারে? নিশ্চিত «না» হলে তবেই ভুল বিকল্প */
function notAns(a,b,x){if(share(x,a)||share(x,b))return false;const q=qk(a),X=nrm(strip(x)),yn=/^(نعم|لا)(\s|$)/.test(X);
 switch(q){case'hal':return !yn&&!ASSENT.test(X)&&!/^(هنا|هناك|في|علي|ليس|ان شاء)/.test(X);case'madha':return yn||(!isV(x)&&/^(هذا|هذه|اسمي|في|علي)/.test(X))||(/^(الي)/.test(X));
 case'mata':return !TIME.test(X)&&(yn||/^(هذا|هذه|اسمي)/.test(X)||(!isV(x)&&!yn&&X.split(' ').length>1));case'ayna':return !PLACE.test(X)&&(yn||/^(هذا|هذه|اسمي)/.test(X)||isV(x));
 case'kayfa':return yn||/^(هذا|هذه|اسمي)/.test(X);case'ma':return yn||(isV(x)&&!/^(ا|ن)حب|فضل/.test(X));case'man':return yn||(isV(x));case'kam':return yn&&!/عندي/.test(X)||/^(هذا|هذه|اسمي)/.test(X);case'li':return yn||isV(x);case'limadha':return yn||/^(هذا|هذه|اسمي)/.test(X);case'ay':return yn}return false}
function gen(n,ids){
 const nn=String(n).padStart(2,'0'),M=fs.existsSync(D+`m${nn}.js`)?require(D+`m${nn}.js`):{};const J=les(n);const warn=[],have=new Set(ids),used=new Set();
 const sec=k=>J.secs.find(s=>s.ar===k);const rows=k=>sec(k).b.filter(b=>b[0]==='t').flatMap(b=>b[1].slice(b[2]?1:0));
 const t3=b=>{const o=(M.t||{})[b];if(o)return o;if(!EN[b]||!NL[b])warn.push('no tr '+b);return [b,EN[b]||b,NL[b]||b]};
 const sp=(b,sep)=>{const o=(M.t||{})[b];if(o)return o;const a=t3(b).map(x=>x.split(sep));if(a.some(x=>x.length!==2)){warn.push('split '+b+' '+JSON.stringify(a));return [t3(b),t3(b)]}return [a.map(x=>x[0].trim()),a.map(x=>x[1].trim())]};
 const it=[];const vt=J.secs.find(s=>s.ar==='جَدْوَلُ الْمُفْرَدَاتِ وَالْأَفْعَالِ').b.filter(b=>b[0]==='t').map(b=>b[1]);
 const nouns=vt.filter(t=>t[0][0]==='الْمُفْرَدُ').flatMap(t=>t.slice(1)),_np=nouns.forEach(x=>{if(x[1])x[1]=x[1].replace(/\s*\([^)]*[\u0980-\u09FF][^)]*\)/g,'').trim()}),verbs=vt.filter(t=>t[0][0]==='الْمَاضِي').flatMap(t=>t.slice(1));
 const add=o=>{const id=o.id;if(M.t&&M.t[id+'.a'])o.a.t=M.t[id+'.a'];if(M.t&&M.t[id+'.b'])o.b.t=M.t[id+'.b'];o.p=o.p||[id];o.p.forEach(p=>{if(!have.has(p))warn.push('no pic '+p+' '+(p===o.p[1]?o.b.ar:(o.b&&o.p.length===1?o.b.ar:o.a.ar)));used.add(p)});it.push(o)};
 /* ক */
 const dg=x=>/^[٠-٩]+$/.test(x)?+x.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)):0,NM=[];
 rows('أَتَعَرَّفُ').forEach((r,i)=>{if(dg(r[0])){for(let q=0;q<r.length;q++)if(dg(r[q]))NM.push([dg(r[q]),r[q+1]]);return}
  if(n===23&&r.length===3){add({st:'know',id:'k'+i,a:{ar:r[0]+': '+r[1],t:(M.t||{})['k'+i+'.a']||['','','']}});return}
  if(r.length===3&&isAr(r[1])){[['k'+i,r[0],'m'],['k'+i+'f',r[1],'f']].forEach(([id,ar,g])=>add({st:'know',id,g,a:{ar,t:(M.t||{})[id+'.a']||(warn.push('pair t '+id),['','',''])}}));return}
  const m=r[0].match(/^(هَذَا|هَذِهِ) (.+)$/);if(!m||(M.plain||[]).includes('k'+i)){add({st:'know',id:'k'+i,a:{ar:r[0],t:t3(r[1])}});return}
  let w=m[2].replace(/[.!؟]$/,'');if(/^ا[^\u0621-\u063a\u0641-\u064a]?سْمِي$/.test(w))w='اِسْمِي';if(/^اسْمُ /.test(w))w='اِ'+w.slice(1);
  const b=t3(r[1]),cut=[b[0].replace(/^এ(টি|টা|রা) (একটি |একটা )?/,'').replace(/[।!]$/,''),b[1].replace(/^(This is|These are) (an? )?/,'').replace(/[.!]$/,''),b[2].replace(/^(Dit|Deze) (is|zijn) (een )?/,'').replace(/[.!]$/,'')];
  const nk=nouns.find(x=>x[0]===w)||(M.pl&&M.pl['k'+i]?nouns.find(x=>x[0]===M.pl['k'+i]):null);const o={st:'know',id:'k'+i,g:m[1]==='هَذَا'?'m':'f',a:{ar:w,t:cut},b:{ar:r[0],t:b}};if(nk&&nk[1]&&nk[1]!=='—')o.pl=[nk[0],nk[1],(nk[0]===w?cut:t3(nk[2])).map((t,i)=>i?t.replace(/^(the|de|het) /i,''):t.replace(/^(ইনি|এটি|এটা) (একজন |একটি )?/,'').replace(/^লাইব্রেরিয়ান$/,'লাইব্রেরিয়ান'))];if((M.nogen||[]).includes(o.id))delete o.g;add(o)});
 NM.sort((x,y)=>x[0]-y[0]).forEach(([v,ar])=>add({st:'know',id:'n'+v,a:{ar,t:numT(v)}}));
 /* খ */
 let d=0;rows('أَفْعَلُ وَأَقُولُ').forEach(r=>{const k=r.findIndex(x=>isAr(x)&&!/^[٠-٩]+$/.test(x));if(k<0||r[k]==='أَفْعَلُ')return;const ar=r[k],w=ar.split(' ')[0].replace(/[.،؛:!]/g,''),id='d'+d++;const o={st:'do',id,b:{ar,t:t3(r[k+1])}};
  if(VB[w]&&ar.split(' ').length>1){o.a={ar:w,t:VB[w]}}else{o.a=o.b;delete o.b;if(!VB[w]&&/^[أن]/.test(w)&&!(M.nov||[]).includes(id))warn.push('verb? '+w)}
  const y=w.replace(/^أَ/,'يَ').replace(/^أُ/,'يُ').replace(/^آ/,'يَأْ').replace(/^نَ/,'يَ').replace(/^نُ/,'يُ'),v=allV(n).find(v=>v[1].split(' ')[0]===y);if(v&&VB[w])o.v=[...v.slice(0,4),t3(v[4])];if(o.v&&G2.VERB[n+o.id])o.v=G2.VERB[n+o.id].map((z,q)=>z||o.v[q]);add(o)});
 /* গ-ঙ */
 rows('أَسْأَلُ وَأُجِيبُ').forEach((r,i)=>{const [a,b]=sp(r[2],'—');add({st:'qa',id:'q'+i,p:[`q${i}a`,`q${i}b`],a:{ar:r[0],t:a},b:{ar:r[1],t:b}})});
 const cf=cmdF(n-1);rows('الْأَمْرُ وَالنَّهْيُ').forEach((r,i)=>{let one='';if(r.length===4&&isAr(r[2])){one=r[0];r=r.slice(1)}const [a,b]=sp(r[2],'/');const o={st:'cmd',id:'c'+i,p:[`c${i}a`,`c${i}b`],a:{ar:r[0],t:a},b:{ar:r[1],t:b}};if(cf&&cf[i])o.f=cf[i];if(one)o.sg1=one;add(o)});
 rows('الطَّلَبُ وَالِاسْتِجَابَةُ').forEach((r,i)=>{const [a,b]=sp(r[2],'—');add({st:'req',id:'r'+i,p:[`r${i}a`,`r${i}b`],a:{ar:r[0],t:a},b:{ar:r[1],t:b}})});
 const cast=[];sec('الْحِوَارُ').b.filter(b=>b[0]==='t').flatMap(b=>b[1]).forEach((r,i)=>{const who=r[0].replace(':','');if(!NAMES[who])warn.push('name '+who);if(!cast.some(c=>c[0]===who))cast.push([who,NAMES[who]]);const o={st:'dlg',id:'g'+i,who,a:{ar:r[1].replace(/\([^)]*\)\s*/g,''),t:t3(r[2])}};if(SA[r[1]]&&SA[r[1]]!==r[1])o.a.sa=SA[r[1]];add(o)});
 /* পড়ার অনুচ্ছেদ */
 const ps=sec('أَقْرَأُ').b.find(b=>b[0]==='pass');let s=ps[2].join(' ').match(/[^.؟!]+[.؟!]+[»"]*/g).map(x=>x.trim());if(M.join)M.join.forEach(i=>{s[i]=s[i]+' '+s[i+1];s.splice(i+1,1)});
 let st=M.story;if(!st){const an=sec('الْإِجَابَاتُ').b.flatMap(b=>b[0]==='t'?b[1]:[]).find(r=>/অনুবাদ/.test(r[0])&&r[1].length>200);const q=x=>(x||'').match(/[^.!।?]+([.!।?]+["»”’']*|$)/g)||[];if(an){const B=q(an[1]),E=q(EN[an[1]]),N=q(NL[an[1]]);st=B.map((x,i)=>[x,E[i]||(M.sen||[])[i],N[i]||(M.snl||[])[i]].map(y=>(y||'').trim()));if(E.length&&E.length!==B.length)warn.push('story en '+E.length+'/'+B.length)}}
 if(!st||st.length!==s.length)warn.push('story '+(st&&st.length)+' vs '+s.length);
 s.forEach((x,i)=>{const id='p'+i,t=(st||[])[i]||['','',''];if(!t[1]||!t[2])warn.push('story tr '+i);const same=it.find(o=>[o.a,o.b].some(z=>z&&z.ar===x));add({st:'story',id,p:[have.has(id)?id:same?same.p[same.b&&same.b.ar===x&&same.p[1]?1:0]:id],a:{ar:x,t:[t[0],t[1]||t[0],t[2]||t[0]]}})});
 /* শব্দ বদল */
 FIX(n,it,false);
 (M.sw||[]).forEach(f=>{const src=it.find(o=>o.p.includes(f.b)&&o.st!=='story');if(!src){warn.push('sw base '+f.b);return}const bl=src.p[1]===f.b||src.p.length===1&&src.b?src.b:src.a;f.x.forEach(x=>add({st:'sw',id:x[0],a:{ar:x[1],t:x.slice(2,5)},base:{p:f.b,ar:bl.ar,t:bl.t},...(x[5]?{bk:1}:{})}))});
 FIX(n,it,true);
 for(const id of ids)if(!used.has(id))warn.push('unused pic '+id);
 /* একই প্রশ্নে যেগুলো পাশাপাশি আসবে না */
 const LN=it.filter(o=>o.st!=='sw').flatMap(o=>o.p.length>1?[[o.p[0],o.a.ar,o.st+'a',o.id],[o.p[1],o.b.ar,o.st+'b',o.id]]:[[o.p[0],(o.b||o.a).ar,o.st+'a',o.id]]);
 it.forEach(o=>{if(o.a&&/^[،؛]\s/.test(o.a.ar))o.a.ar=o.a.ar.slice(2)});
 const gn=x=>!toks(x).size;const man=(M.cf||'').split(';').map(x=>x.trim().split(/\s+/)).filter(x=>x[0]);const MS=new Set();man.forEach(g=>g.forEach(a=>g.forEach(b=>a!==b&&MS.add(a+b))));const ok=new Set((M.nocf||'').split(/\s+/));
 const cfm={};LN.forEach((a,i)=>LN.forEach((b,j)=>{if(j<=i||a[2]!==b[2]||a[0]===b[0])return;if(MS.has(a[0]+b[0])||(!ok.has(a[0]+'/'+b[0])&&a[2]!=='knowa'&&(share(a[1],b[1])||(gn(a[1])&&gn(b[1]))))){(cfm[a[0]]=cfm[a[0]]||[]).push(b[0])}}));
 /* প্রশ্ন-উত্তর ও সংলাপের ভুল বিকল্প */
 const na=M.na||{};const Q=it.filter(o=>o.st==='qa'),rv=[];Q.forEach(o=>{const l=na[o.id]?na[o.id].split(' '):Q.filter(x=>x!==o&&x.b.ar!==o.b.ar&&notAns(o.a.ar,o.b.ar,x.b.ar)).map(x=>x.id);o.na=l.filter(Boolean);rv.push([o.id,o.a.ar,'✓'+o.b.ar,...o.na.map(z=>'✗'+Q.find(x=>x.id===z).b.ar)].join('  '))});
 const RQ=it.filter(o=>o.st==='req');RQ.forEach(o=>{const as=ASSENT.test(nrm(strip(o.b.ar)));let l=na[o.id]!=null?na[o.id].split(' ').filter(Boolean):as?RQ.filter(x=>x!==o&&!ASSENT.test(nrm(strip(x.b.ar)))&&!share(x.b.ar,o.a.ar+' '+o.b.ar)).map(x=>x.id):[];o.na=l;const ex=(as||(M.nax||[]).includes(o.id))?[['وَعَلَيْكُمُ السَّلَامُ.',['ওয়া আলাইকুমুস সালাম।','And upon you be peace.','En met u zij vrede.']],['عَفْوًا.',['স্বাগতম।',"You're welcome.",'Graag gedaan.']]]:[];if(ex.length&&!/السلام|شكر/.test(strip(o.a.ar)))o.nx=ex.map(e=>({ar:e[0],t:e[1]})).filter(e=>e.ar!==o.b.ar);rv.push([o.id,o.a.ar,'✓'+o.b.ar,...l.map(z=>'✗'+RQ.find(x=>x.id===z).b.ar),...(o.nx||[]).map(x=>'✗'+x.ar)].join('  '))});
 const Dl=it.filter(o=>o.st==='dlg');Dl.forEach((o,i)=>{const x=Dl[i+1];if(!x||x.who===o.who||(M.nonx||'').split(' ').includes(o.id))return;if(!/؟\s*$/.test(o.a.ar)&&!na[o.id])return;const qs=o.a.ar.split(/[.!،]\s*/).filter(z=>/؟/.test(z)).pop()||o.a.ar;const l=na[o.id]?na[o.id].split(' '):Dl.filter(y=>y!==x&&y.who===x.who&&Math.abs(Dl.indexOf(y)-i)>1&&y.a.ar!==x.a.ar&&notAns(qs,x.a.ar,y.a.ar)&&!share(y.a.ar,o.a.ar)).map(y=>y.id);if(l.length<2)return;o.nx=x.id;o.na=l;rv.push([o.id,o.a.ar,'✓'+x.a.ar,...l.map(z=>'✗'+Dl.find(y=>y.id===z).a.ar)].join('  '))});
 /* শব্দের অর্থ */
 const gl={},words=new Set();it.forEach(o=>[o.a,o.b].forEach(x=>x&&x.ar.split(/\s+/).forEach(w=>words.add(w.replace(/[.،؟!:«»…؛]/g,'')))));const miss=[];
 const lk=w=>{const v=GW[w]!=null?GW[w]:SKL[w.replace(/[\u064B-\u0650]$/,'').replace(/(تِي|تُهُ|تَكَ)$/,'ة')];if(v==null)return null;return GL[Array.isArray(v)?v[0]:v]};
 for(const w of words){if(!w)continue;if(G2.FORCE[w]){gl[w]=[w,...G2.FORCE[w]];continue}const e=lk(w)||lk(w.replace(/^اِ/,'ا'))||lk(w.replace(/^و[َ]/,''));if(M.w&&M.w[w]){gl[w]=[w,...M.w[w]];continue}if(!e&&G2[w]){gl[w]=[w,...G2[w]];continue}if(!e){miss.push(w);continue}gl[w]=[e[0],e[1],EN[e[1]]||'',NL[e[1]]||'']}
 const ord=(M.ord||'').split(' ').filter(Boolean);ord.forEach(x=>{const l=LN.find(z=>z[0]===x);if(!l||l[1].split(' ').length<3)warn.push('ord '+x)});
 const box=sec('الْأَمْرُ وَالنَّهْيُ').b.find(b=>b[0]==='box');
 const data={n,ar:J.ar,t:[J.pre[0][1],`Lesson ${n}: ${TT[n-1][0]}`,`Les ${n}: ${TT[n-1][1]}`],rt:ps[1],cast,items:it,gloss:gl,cf:cfm,ord};if(!cf&&box){const k=box[1].replace(/\s+/g,' ').trim(),nums=[];const g=k.replace(/পাঠ ([০-৯\d]+)/g,(_,d)=>{nums.push(d.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)));return 'পাঠ {n}'});const f=D=>{let i=0;const v=D[box[1]]||D[k]||D[g];if(!v){warn.push('box tr');return ''}return v.replace(/\{n\}/g,()=>nums[i++]||'')};data.cn=[box[1],f(EN),f(NL)];}
 if(process.env.V)console.log('\n'+rv.join('\n'));if(warn.length)console.log('  !',nn,warn.join('\n     '));if(miss.length)console.log('  শব্দ নেই',miss.join(' '));
 /* পুনর্যাচাইয়ে পাওয়া অর্থ ও নামের ছোট ভুল */
 {const R1=[['নাবিল','নাবীল'],['অধ্যাপক','উস্তায'],['তুমি রসে পঞ্চাশ','তুমি জুসে পঞ্চাশ'],['খেলাম, রস কিনলাম','খেলাম, জুস কিনলাম'],['কিন্তু একজন মানুষকে সাহায্য','কিন্তু একজন অভাবী মানুষকে সাহায্য']];const fx=t=>{if(Array.isArray(t)&&typeof t[0]==='string')R1.forEach(([a,b])=>t[0]=t[0].split(a).join(b))};it.forEach(o=>{[o.a,o.b,...(Array.isArray(o.nx)?o.nx:[])].forEach(x=>x&&fx(x.t))});
 if(n===4){const f=z=>{if(z&&z.t)z.t[1]=z.t[1].replace(/\bwatch\b/,'clock')};it.filter(o=>/سَاعَةٌ|السَّاعَة/.test(o.a.ar)).forEach(o=>{f(o.a);f(o.b);if(o.pl&&o.pl[2])o.pl[2]=o.pl[2].map((x,i)=>i===1?x.replace(/\bwatch\b/,'clock'):x)})}
 if(n===30){const x=it.find(o=>o.id==='x5');x.a.t[0]='গতকাল বাড়িতে একঘেয়ে লেগেছিল।'}}
 /* মেয়ে শিক্ষার্থীর রূপ */
 {const wf=[],F=require('./fem.js').fem(n,data.items,data.cast,wf);if(wf.length)console.log('  ! fem',n,wf.join('\n     '));
  data.fem=F.f;data.fc=F.cast;data.fst=F.st;const fx2=t=>t;
  const base=new Map();it.forEach(o=>{const r=F.f[o.id];if(!r)return;for(const k of['a','b'])if(r[k]&&r[k].ar){const A=o[k].ar.split(/\s+/),B=r[k].ar.split(/\s+/),c=w=>w.replace(/[.،؟!:«»…؛]/g,'');if(A.length===B.length)B.forEach((w,i)=>{w=c(w);if(w!==c(A[i])&&(!data.gloss[w]))base.set(w,c(A[i]))});else B.forEach(w=>{w=c(w);if(!data.gloss[w])base.set(w,'')})}});
  const FG=require('./femgloss.js');const ng=[];for(const [w,m] of base){const g=FG[w]?[w,...FG[w]]:data.gloss[m]?[data.gloss[m][0]===m?w:data.gloss[m][0],...data.gloss[m].slice(1)]:null;if(g)data.gloss[w]=g;else ng.push(w)}if(ng.length)console.log('  মেয়ের শব্দের অর্থ নেই',n,ng.join(' '));
  const gx=(o,k)=>F.f[o.id]&&F.f[o.id][k]&&F.f[o.id][k].ar||o[k].ar;const LG=it.filter(o=>o.st!=='sw').flatMap(o=>o.p.length>1?[[o.p[0],gx(o,'a'),o.st+'a'],[o.p[1],gx(o,'b'),o.st+'b']]:[[o.p[0],gx(o,o.b?'b':'a'),o.st+'a']]);
  LG.forEach((a,i)=>LG.forEach((b,j)=>{if(j<=i||a[2]!==b[2]||a[0]===b[0]||a[2]==='knowa'||ok.has(a[0]+'/'+b[0]))return;if(share(a[1],b[1])){const z=cfm[a[0]]=cfm[a[0]]||[];if(!z.includes(b[0])&&!(cfm[b[0]]||[]).includes(a[0])){z.push(b[0])}}}));
  {const wm=[],M2=require('./mal.js')(n,it,wm);if(M2){const cl=w=>w.replace(/[.،؟!:«»…؛]/g,''),nm=[];for(const id in M2.f)for(const k of['a','b']){const r=M2.f[id][k],o=it.find(z=>z.id===id);if(!r)continue;if(!r.t&&o.st!=='sw'){const t=o[k].t.map(v=>v.replace(/^\([^)]*\)\s*/,''));if(t.join()!==o[k].t.join())r.t=t}
     r.ar.split(/\s+/).map(cl).forEach(w=>{if(!data.gloss[w]){if(FG[w])data.gloss[w]=[w,...FG[w]];else if(MG[w])data.gloss[w]=[w,...MG[w]];else nm.push(w)}})}
    const mx=(o,k)=>M2.f[o.id]&&M2.f[o.id][k]&&M2.f[o.id][k].ar||o[k].ar,LM=it.filter(o=>o.st!=='sw').flatMap(o=>o.p.length>1?[[o.p[0],mx(o,'a'),o.st+'a'],[o.p[1],mx(o,'b'),o.st+'b']]:[]);
    LM.forEach((a,i)=>LM.forEach((b,j)=>{if(j<=i||a[2]!==b[2]||a[0]===b[0]||ok.has(a[0]+'/'+b[0]))return;if(share(a[1],b[1])){const z=cfm[a[0]]=cfm[a[0]]||[];if(!z.includes(b[0])&&!(cfm[b[0]]||[]).includes(a[0]))z.push(b[0])}}));
    if(Object.keys(M2.f).length)data.mal=M2.f;data._m=M2.pc;if(nm.length)console.log('  ছেলের শব্দের অর্থ নেই',n,nm.join(' '))}if(wm.length)console.log('  !',wm.join('\n   '))}
  data.fk=F.ki;data.duo=require('./duo.js')(n,it,F);data._f={keep:F.keep.filter(p=>!it.some(o=>!F.ki.includes(o.id)&&o.p.includes(p))),cast:F.pc,no:F.no,st:F.st};if(data._m){data._f.mc=data._m;delete data._m}
  {const kp=new Set();const ids2=new Set(Object.keys(F.f));}
 }
 /* বদলানো বাক্যে আগে না-পড়া শব্দ থাকলে (nv) সেটা আগে পড়ানো হয়, তারপর বলতে বলা হয় */
 {const W=x=>[x.a,x.b].filter(Boolean).flatMap(l=>l.ar.split(' ')).map(stmN).filter(Boolean),put=x=>W(x).forEach(k=>READ.add(k));it.filter(o=>!['sw','dlg','story'].includes(o.st)).forEach(put);it.filter(o=>o.st==='sw').forEach(o=>{if([o.a].flatMap(l=>l.ar.split(' ')).map(stmN).some(k=>k&&!READ.has(k)))o.nv=1});it.filter(o=>o.st==='sw'||o.st==='dlg').forEach(put)}
 G2.fixGloss(n,data.gloss);
 const femDef=data._f;delete data._f;
 return {femDef,json:JSON.stringify(data).replace(/\{"st"/g,'\n{"st"'),idx:{n,u:Math.ceil(n/3),ut:UN[Math.ceil(n/3)-1],ar:J.ar,t:data.t,st:it.reduce((a,o)=>{a[o.st]=(a[o.st]||0)+1;return a},{}),tt:require('./titles.js')(n)},data};
}
const VC={};function allV(n){if(VC[n])return VC[n];const r=[];for(let i=n;i>=1;i--){const J=les(i);J.secs.find(s=>s.ar==='جَدْوَلُ الْمُفْرَدَاتِ وَالْأَفْعَالِ').b.filter(b=>b[0]==='t').map(b=>b[1]).filter(t=>t[0][0]==='الْمَاضِي').forEach(t=>r.push(...t.slice(1)))}return VC[n]=r}
const READ=new Set(),stmN=w=>w.replace(/[^\u0621-\u0652\u0670\u0671]/g,'').replace(/[\u064B-\u0652\u0670]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ة$/,'ت').replace(/ى$/,'ي').replace(/^(و|ف)?(بال|كال|لل|ال)/,'').replace(/(ي|ه|ها|ك|نا|ت|ا)$/,'');
module.exports=gen;

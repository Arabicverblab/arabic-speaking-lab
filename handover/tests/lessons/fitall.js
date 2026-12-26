/* node fitall.js lessons me mode lvl lang as sizes(comma of WxH) sa */
const {boot,wait,init}=require('/home/user/qa/boot.js');const fs=require('fs');
const [,,LS,me,mode,lvl,lang,as,SZ,sa]=process.argv;const Ls=LS==='all'?Array.from({length:30},(_,i)=>i+1):LS.split(',').map(Number);
(async()=>{await init();for(const sz of SZ.split(',')){const[vw,vh]=sz.split('x').map(Number);let tot=0;const lv=[0,0,0,0,0,0],bad=[],small=[],pf=[];const rs={};
 const b=boot({me,mode,lvl,lang,as:+as,ar:sa||'fusha',bn:true,sec:0,rate:.8,snd:{solo:true,cls:false},n:20,done:{},box:{},days:[],last:0},'',vw,vh);const U=b.UI;
 for(const n of Ls){await U.load(n);for(const z of U.steps(n)){U.open(n,z);const seen=new Set(),Q=U.P.q;if(z.s==='dlg'&&mode==='solo'){const w=[...new Set(U.P.I.map(x=>x.who))][0];Q.push(...U.P.I.map(x=>({x,k:'turn',me:true})))}
  for(let i=0;i<Q.length;i++){const c=Q[i],k=c.k+(c.t||'')+(c.x?c.x.id:'')+(c.g??'')+(c.p||'');if(seen.has(k))continue;seen.add(k);U.P.at=i;try{U.step()}catch(e){bad.push(n+z.id+' ERR '+k+' '+e.message);continue}
   for(let pt=0;pt<2;pt++){if(pt){if(c.k!=='meet'||!['qa','cmd','req'].includes(c.x.st))break;b.$('.ab .go').click()}
   tot++;const w=b.$('.wrap'),H=b.en.sgH()-(vh<=420?6:12),fr=b.$('.fr'),C=b.$('.c'),l=+w.dataset.l||0;lv[l]++;const two=w.classList.contains('two');const ch=b.en.MZ.c(C),ph=fr?b.en.H(fr,1e4):0;const need=two?Math.max(ch,ph):ch+(fr?ph+(l?9:12):0);
   const nm=n+z.id+':'+c.k+(c.t||'')+(c.x?c.x.id:'')+(pt?'b':'');if(need>H+1)bad.push(nm+' '+Math.round(need)+'>'+Math.round(H));const po=+w.dataset.po||0;if(po&&po<150&&c.k==='game')small.push(nm+' po'+po);if(l>=1)rs[l]=(rs[l]||[]).concat(nm);
   if(fr){pf.push(ph);if(ph<231&&!b.$('.w2f'))small.push(nm+' '+Math.round(ph))}if(c.k==='game'){const o=c.o;if(o){const t=o.map(z=>z.l?z.l.ar+z.p:z.ar||z);if(new Set(t).size!==t.length)bad.push(nm+' dup');if(!(c.r>=0)||c.r>=o.length)bad.push(nm+' r')}}}}
  U.P.at=Q.length;U.step();const C=b.$('.c'),fr=b.$('.fr');const need=b.en.MZ.c(C)+(fr&&!b.$('.two')?b.en.H(fr,1e4)+12:0);if(need>b.en.sgH()-(vh<=420?6:11))bad.push(n+z.id+' end '+Math.round(need)+'>'+Math.round(b.en.sgH()))}}
 pf.sort((a,b)=>a-b);console.log(sz,me,mode,lvl,lang,as,'screens',tot,'levels',lv.join('/'),'BAD',bad.length,bad.slice(0,8).join(' | '),'| pic min/med',Math.round(pf[0]),Math.round(pf[pf.length>>1]),'SMALL',small.length,small.slice(0,10).join(' | '),'errs',b.errs.length,b.errs[0]||'');for(const k in rs)if(k>1&&process.env.V)console.log('   L'+k,rs[k].slice(0,14).join(' '))}
process.exit()})()

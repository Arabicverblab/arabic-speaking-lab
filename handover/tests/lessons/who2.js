/* নাম ছাড়া লাইনে পুরুষবাচক ক্রিয়া, অথচ ছবিতে বান্ধবী */
const {boot,wait,init}=require('./boot.js');(async()=>{await init();const b=boot({me:'g',mode:'solo',lvl:'adult',lang:'bn',as:32,ar:'fusha',bn:true,sec:0,rate:.8,snd:{solo:true},n:20,done:{},box:{},days:[]},'',360,706);
const strip=s=>s.replace(/[\u064B-\u0652\u0670\u0640]/g,'');const P=b.w.PIC,C=P.K.CAST;let log=null;for(const k of Object.keys(C)){const d=Object.getOwnPropertyDescriptor(C,k);Object.defineProperty(C,k,{enumerable:true,configurable:true,get(){const v=d.get.call(C);if(log)log.add(k+(v&&v.girl?'♀':'♂'));return v}})}
const listed=new Set(require('fs').readFileSync('/tmp/w2.txt','utf8').split('\n').map(l=>l.split(' ').slice(0,2).join(' ')));
for(let n=1;n<=30;n++){await b.UI.load(n);for(const x of b.UI.model(n).I)for(const k of 'ab')if(x[k]&&x[k].ar&&!listed.has(n+' '+x.id+'.'+k)){log=new Set();P.draw(x.p[k==='b'&&x.p[1]?1:0]);const L=[...log];log=null;if(L.some(z=>/^(yusuf|umar|cousin|zamil|tifl|ghad|doctor|imam|karim|boss|umm|man)♀/.test(z))&&/(^|[ «،وف])(ي[^ ]{2,}|هو|هذا|الذي|صديقي|زميلي|كان|قال)( |$|\.|،)/.test(strip(x[k].ar)))console.log(n,x.id+'.'+k,L.join(' '),'|',x[k].ar)}}
process.exit()})()

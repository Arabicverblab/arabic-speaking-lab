/* দুজন একসাথে: নাম বা পেশার মানুষ আর ছবি */
const {boot,init}=require('./boot.js');(async()=>{await init();const b=boot({me:'b',mode:'solo',lvl:'adult',lang:'bn',as:32,ar:'fusha',bn:true,sec:0,rate:.8,snd:{solo:true},n:20,done:{},box:{},days:[]},'',360,706);
const strip=s=>s.replace(/[\u064B-\u0652\u0670\u0640]/g,'');const P=b.w.PIC,C=P.K.CAST;let log=null;for(const k of Object.keys(C)){const d=Object.getOwnPropertyDescriptor(C,k);Object.defineProperty(C,k,{enumerable:true,configurable:true,get(){const v=d.get.call(C);if(log)log.add(k+(v&&v.girl?'♀':'♂'));return v}})}
const W=/(دكتور|طبيب|امام|إمام|شيخ|استاذ|أستاذ|معلم|صديق|زميل|زملا|طالب|طلاب|أحمد|احمد|يوسف|عمر |حسن |سلمى|فاطمة|عائشة|زينب|مريم|نبيل|خالد|هو |هي )/;
for(let n=1;n<=30;n++){await b.UI.load(n);const S=new Set();for(const c of b.UI.duoQ(b.UI.model(n)))if(c.l&&c.l.ar&&!c.both&&W.test(strip(c.l.ar)+' ')){log=new Set();P.draw(c.p,c.d);const r=n+' '+c.x.id+' '+(c.g?'বোন বলে':'ভাই বলে')+' '+[...log].join(' ')+' | '+c.l.ar;log=null;if(!S.has(r)){S.add(r);console.log(r)}}}
process.exit()})()

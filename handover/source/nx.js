/* প্রতি পাঠের ক্রিয়া: কোনগুলোর আমি-রূপ দরকার, কোন নাম আসে */
const fs=require('fs');const R='/mnt/project-files/speaking-lab/data/';const LI=[];for(let n=0;n<45;n++){const d=JSON.parse(fs.readFileSync(R+`item-${n}.json`));const m=d.pre[0][1].match(/^পাঠ ([০-৯]+)/);if(m)LI.push(n)}
console.log(LI.length,LI.join());
const seen=new Set();for(const n of LI){const d=JSON.parse(fs.readFileSync(R+`item-${n}.json`));const s=d.secs.find(x=>x.ar==='أَفْعَلُ وَأَقُولُ');const v=[];s.b.filter(b=>b[0]==='t').forEach(b=>b[1].slice(b[2]?1:0).forEach(r=>{const a=r.find(x=>/[\u0621-\u064a]/.test(x)&&!/^[٠-٩]+$/.test(x));const w=a.split(' ')[0].replace(/[.،:]/g,'');if(!seen.has(w)){seen.add(w);v.push(w)}}));console.log(LI.indexOf(n)+1,v.join(' '))}
const who={};for(const n of LI){const d=JSON.parse(fs.readFileSync(R+`item-${n}.json`));const s=d.secs.find(x=>x.ar==='الْحِوَارُ');s.b.filter(b=>b[0]==='t').forEach(b=>b[1].forEach(r=>who[r[0]]=(who[r[0]]||0)+1))}console.log(who);

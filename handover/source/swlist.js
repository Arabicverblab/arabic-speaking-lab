global.window={};const fs=require('fs');const out=[];const g=(n,j)=>out.push({n,t:j.t[0],ar:j.ar,sw:j.items.filter(i=>i.st==='sw'&&!i.bk).map(i=>[i.a.ar,i.a.t[0],i.base.ar])});
for(const f of fs.readdirSync('out/l').sort()){const s=fs.readFileSync('out/l/'+f,'utf8');new Function('PIC','LESSON',s)({add(){},fem(){}},g)}
fs.writeFileSync('swaps.json',JSON.stringify(out));console.log(out.length,out.reduce((a,x)=>a+x.sw.length,0));

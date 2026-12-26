const fs=require('fs');const L={};globalThis.PIC=globalThis.PIC||{};
module.exports=()=>{for(let n=1;n<=30;n++){const s=fs.readFileSync(`/home/user/w/out/l/${String(n).padStart(2,'0')}.js`,'utf8');const i=s.lastIndexOf('\nLESSON(');new Function('LESSON',s.slice(i))((k,d)=>L[k]=d)}return L};

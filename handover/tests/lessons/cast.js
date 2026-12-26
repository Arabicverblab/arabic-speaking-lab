const B=require('/home/user/w/build.js'),{PIC,K}=B;let rec=new Set();
for(const n in K.CAST){const v=K.CAST[n];Object.defineProperty(K.CAST,n,{enumerable:true,get(){rec.add(n);return v}})}
let m='b';Object.defineProperty(PIC,'me',{get(){rec.add('me');return m},set(v){m=v},configurable:true});
const out={};for(let n=1;n<=30;n++){out[n]={};B.lesson(n);for(const id of Object.keys(PIC.L[n])){rec=new Set();PIC.L[n][id]();out[n][id]=[...rec]}}
require('fs').writeFileSync('/tmp/cast.json',JSON.stringify(out));

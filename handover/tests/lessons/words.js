const D=require('./data.js')();const c=x=>x.replace(/[.،؟!:«»…؛\-—﴿﴾()]/g,'');
const F=new Map(),S=new Map();const add=(M,w,id)=>{if(!w)return;if(!M.has(w))M.set(w,id)};
for(let n=1;n<=30;n++)for(const it of D[n].items){if(it.st==='story'||it.st==='know')continue;for(const x of [it.a,it.b]){if(!x)continue;x.ar.split(/\s+/).forEach(w=>add(F,c(w),n+it.id));if(x.sa)x.sa.split(/\s+/).forEach(w=>add(S,c(w),n+it.id))}}
module.exports={F,S};
if(require.main===module){const f=w=>/كَ$|تَ$|كْ?$|[^\u064B\u064C\u064D\u0651]تَ$|^(وَ|فَ|سَ|فَسَ|أَ|لِ|بِ)?ت[َُِ]|[\u0652]$|ِ$|^(وَ?|فَ)?[اأ]/.test(w)&&!/^(وَ|فَ|بِ|لِ|كَ)?ال|ة[َُِ]?$|ةٍ$|[ًٌٍ]ا?$|^أَ.*ُ$|^أُ.*ُ$|^وَأَ.*ُ$/.test(w);
console.log([...F.keys()].filter(f).length,'F:',[...F.keys()].filter(f).join(' '));}

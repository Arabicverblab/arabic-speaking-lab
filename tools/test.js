const {JSDOM, VirtualConsole}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');const errs=[];
const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.message||e)));vc.on('error',e=>errs.push(String(e)));
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://example.org/arabic-speaking-lab/',virtualConsole:vc,pretendToBeVisual:true,
 beforeParse(w){w.Response=Response;w.fetch=(u)=>Promise.reject(new Error('net '+u));w.speechSynthesis={getVoices:()=>[],speak(){},cancel(){},addEventListener(){}};w.SpeechSynthesisUtterance=function(){};w.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=function(){};}});
setTimeout(async()=>{const w=dom.window;
 const r=await w.fetch('data/item-5.json');const j=await r.json();console.log('item-5 keys',Object.keys(j).slice(0,5));
 const r2=await w.fetch('./data/dict.json');console.log('dict ok',r2.ok);
 console.log('body text len',w.document.body.textContent.length);
 console.log(w.document.body.textContent.replace(/\s+/g,' ').slice(0,300));
 console.log('errors',errs.slice(0,5));process.exit(0)},3000);

const {createRequire}=require('module');const {JSDOM,VirtualConsole}=createRequire('/home/user/tools/x.js')('jsdom');const fs=require('fs'),D=process.env.OUT||'/home/user/w/out/';const SIM=require('./sim.js');
const css=()=>fs.readFileSync(D+'style.css','utf8');
/* পাতা চালু করা; মাপ sim.js থেকে */
function boot(state,hash,vw=390,vh=664,o={}){const errs=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String((e.detail&&e.detail.stack)||e.detail||e.message).slice(0,600)));
 const html=fs.readFileSync(D+'index.html','utf8').split('\n').filter(l=>!l.startsWith('<script src')&&!l.startsWith('<link')).join('\n');
 const d=new JSDOM(html,{url:'https://x.test/'+(hash||''),runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc}),w=d.window;w.scrollTo=()=>{};w.said=[];w.innerHeight=vh;w.innerWidth=vw;
 const ap=w.document.head.append.bind(w.document.head);w.document.head.append=e=>{if(e.tagName==='SCRIPT'){if(e.src){w.eval(cache(e.src.replace('https://x.test/','')));e.onload()}else w.eval(e.textContent)}else ap(e)};
 w.SpeechSynthesisUtterance=function(t){this.text=t};if(!o.nov)w.speechSynthesis={getVoices:()=>[{lang:'ar-SA',name:'x',voiceURI:'x'}],cancel(){},speak(u){w.said.push(u.text);if(u.onend)setTimeout(u.onend,0)}};
 if(state)w.localStorage.setItem(o.key||'asl-pic-v2',JSON.stringify(state));const en=SIM.engine(w,css(),vw,vh);w.MZ=en.MZ;if(process.env.MAIN)w.MAIN="../";if(o.main)w.localStorage.setItem("asl-v2",JSON.stringify(o.main));for(const f of['core.js','index.js','app.js'])w.eval(cache(f));
 return{w,en,errs,UI:w.UI,$:s=>w.document.querySelector(s),$$:s=>[...w.document.querySelectorAll(s)]}}
const C={};const cache=f=>C[f]||(C[f]=fs.readFileSync(D+f,'utf8'));
const wait=ms=>new Promise(r=>setTimeout(r,ms));module.exports={boot,wait,init:SIM.init};

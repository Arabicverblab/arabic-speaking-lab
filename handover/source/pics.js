/* node pics.js <পাঠ> <regex> <cols> <width> <out> [me] */
const B=require('./build.js');const {createRequire}=require('module');const rq=createRequire('/home/user/tools/x.js');const {Resvg}=rq('@resvg/resvg-js');const sharp=rq('sharp');
const [,,n,re,cols,W,out,me]=process.argv;B.PIC.me=me||'b';const l=B.lesson(+n);B.PIC.me=me||'b';
(async()=>{const ids=l.ids.filter(i=>new RegExp(re).test(i)),w=+W,h=w*.75|0,K=+cols,comp=[],t=16;
ids.forEach((id,i)=>{let b;try{b=new Resvg(B.PIC.draw(n+'/'+id),{fitTo:{mode:'width',value:w-4},font:{fontFiles:['/home/user/fonts/Amiri-Bold.ttf'],loadSystemFonts:false,defaultFontFamily:'Amiri'}}).render().asPng()}catch(e){console.log(id,e.message);return}
const x=(i%K)*w+2,y=Math.floor(i/K)*(h+t);comp.push({input:b,left:x,top:y+t});comp.push({input:Buffer.from(`<svg width="${w}" height="${t}"><text x="4" y="13" font-size="13" font-family="sans-serif" font-weight="bold">${id}</text></svg>`),left:x,top:y})});
await sharp({create:{width:K*w,height:Math.ceil(ids.length/K)*(h+t),channels:3,background:'#fff'}}).composite(comp).png().toFile(out);console.log(ids.length)})()

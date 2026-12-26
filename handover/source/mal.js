/* ছেলে শিক্ষার্থীর রূপ: বইয়ের যেসব লাইনে উত্তরদাতা মেয়ে (মারইয়াম), ছেলে বাছলে সেখানে ছেলে।
   f = বদলানো আরবি, pc = ছবির মানুষ; ছবির আলাদা রূপ লাগলে pNN.js-এ «idB» নামে */
const MA={maryam:'ahmad'},SW={ahmad:'maryam',maryam:'ahmad'},Y={maryam:'yusuf'};
const L={
2:{f:{'q1.a':'مَا اسْمُكَ؟','q1.b':['اِسْمِي يُوسُفُ.',['আমার নাম ইউসুফ।','My name is Yusuf.','Ik heet Yusuf.']],'q3.a':'مَاذَا تَرْسُمُ؟','q6.a':'كَمْ قَلَمًا عِنْدَكَ؟','q7.a':'هَلْ تُصَحِّحُ الْوَاجِبَ؟','r4.a':'أَحْسَنْتَ!'},
 pc:{q1a:{sister:'umar',maryam:'yusuf'},q1b:{sister:'umar',maryam:'yusuf'},q3a:SW,q3b:SW,q6a:SW,q6b:SW,q7a:SW,q7b:SW,r4a:MA,r4b:MA}},
3:{f:{'q2.a':'عَنْ مَاذَا تَبْحَثُ؟','q6.a':'هَلْ تَحْمِلُ الْحَقِيبَةَ عَلَى كَتِفِكَ؟'},pc:{q2a:MA,q2b:MA,q6a:MA,q6b:MA}},
4:{f:{'q3.a':'هَلْ تَفْتَحُ النَّافِذَةَ فِي الصَّبَاحِ؟'},pc:{q3a:SW,q3b:MA}},
5:{f:{'q2.a':'هَلْ تُحِبُّ الْمَاءَ الْبَارِدَ؟'},pc:{q2a:MA,q2b:MA}},
6:{f:{'q1.a':['هَلْ ثَوْبُكَ جَدِيدٌ؟',['তোমার লম্বা জামাটি (জুব্বা) কি নতুন?','Is your robe new?','Is je gewaad nieuw?']],'q1.b':['نَعَمْ، ثَوْبِي جَدِيدٌ.',['হ্যাঁ, আমার লম্বা জামাটি (জুব্বা) নতুন।','Yes, my robe is new.','Ja, mijn gewaad is nieuw.']]},pc:{q1a:MA,q1b:MA}},
7:{f:{'q5.a':'هَلْ فِي غُرْفَتِكَ مُكَيِّفٌ؟'},pc:{q5a:MA,q5b:MA}},
8:{f:{'q4.a':'هَلْ تَطْبُخُ؟'},pc:{q2a:MA,q4a:MA,q4b:MA,r3a:MA,r3b:MA}},
9:{f:{'q1.a':'هَلْ تُرِيدُ عَصِيرًا؟'},pc:{q1a:MA,q1b:MA}},
10:{f:{'q7.a':['كَيْفَ حَالُكَ يَا أَحْمَدُ؟',['তুমি কেমন আছ, আহমাদ?','How are you, Ahmad?','Hoe gaat het met je, Ahmad?']]},pc:{q7a:MA,q7b:MA}},
11:{f:{},pc:{d0:Y,d1:Y,x7:Y,q2a:MA,q2b:MA,x1:MA,q5a:MA,q5b:MA,q8a:Y,q8b:Y}},
12:{f:{},pc:{q9a:MA}},19:{f:{},pc:{q3a:MA}},27:{f:{},pc:{r2a:Y,r2b:Y}}};
module.exports=function(n,items,warn){const D=L[n];if(!D)return null;const out={};
 for(const key in D.f){const [id,k]=key.split('.'),it=items.find(z=>z.id===id),v=D.f[key];if(!it||!it[k]){warn.push('mal no '+n+key);continue}const o={ar:Array.isArray(v)?v[0]:v};if(Array.isArray(v))o.t=v[1];if(o.ar===it[k].ar&&!o.t)warn.push('mal same '+n+key);(out[id]=out[id]||{})[k]=o}
 for(const it of items)if(it.st==='sw'&&it.base){const src=items.find(o=>o.p.includes(it.base.p)&&o.st!=='sw'&&o.st!=='story');if(src&&out[src.id]){const bk=src.p[1]===it.base.p?'b':'a';if(out[src.id][bk])(out[it.id]=out[it.id]||{}).base=out[src.id][bk]}}
 return {f:out,pc:D.pc}};
module.exports.L=L;

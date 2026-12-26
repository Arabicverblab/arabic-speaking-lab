const fs=require('fs');const a=fs.readFileSync('/home/user/s/scenes.js','utf8').split('\n');
const i0=a.findIndex(l=>l.startsWith('  function person(')),i1=a.findIndex(l=>l.startsWith('  const AH ='));
const iS=a.findIndex(l=>l.startsWith('  const S = {')),iE=a.findIndex((l,i)=>i>iS&&l==='  };');
let head=[...a.slice(0,i0),fs.readFileSync('/home/user/w/person.js','utf8').replace(/^\/\*.*\n/,''),...a.slice(i1,iS)].join('\n');
let fns=a.slice(iE+1,a.findIndex(l=>l.includes('const pointer = '))).join('\n');
head=head.replace(/const AH = o => person\(Object\.assign\(\{ shirt: TEAL \}, o\)\);/,"let FM = null;\n  const AH = o => person(Object.assign({ shirt: TEAL }, FM ? CAST.ahmad : {}, o));").replace("BLUE = '#42A5F5'","BLUE = '#42A5F6'").replace("const YU = o => person(Object.assign({ shirt: BLUE }, o));","const YU = o => person(Object.assign({ shirt: '#8BC34A', hair: '#5D4037' }, FM ? CAST.yusuf : {}, o));").replace("girl: '#AB47BC' }","girl: '#AB47BD' }");if(!/#42A5F6/.test(head)||!/const YU = .*8BC34A/.test(head))throw 'mkcore cast';
head=head.replace(/\/\* ছবি দেখে বলি:.*\n/,'/* ছবি দেখে বলি: সব পাঠের ছবির সাধারণ অংশ। ক্যানভাস ২৪০×১৮০। প্রতিটি পাঠের নিজের ছবি l/NN.js-এ */\n');
const kit=fs.readFileSync('/home/user/w/kit.js','utf8');
const src=head+'\n'+kit+fns;
const names=new Set();for(const m of src.matchAll(/^  (?:const|let|function) ([A-Za-z_]\w*)/gm))names.add(m[1]);for(const m of src.matchAll(/^  const .*$/gm)){for(const n of m[0].matchAll(/(?:const |', |; const )([A-Z][A-Z0-9]*|SK2|HAIR|WOOD2?|TEAL|BLUE) = '/g))names.add(n[1])}
['SK','SK2','HAIR','WOOD','WOOD2','TEAL','BLUE'].forEach(n=>names.add(n));['uid','T_'].forEach(n=>names.delete(n));
const tail=`
  const K = { ${[...names].join(', ')} };
  const LS = {};
  /* গল্পের বক্তা আহমাদ: সেখানে «আমি» মানেই আহমাদের চেহারা; শুধু শিক্ষার্থীকে করা প্রশ্নে «আমি» */
  /* যেসব ছবিতে ছেলে বন্ধুদের সঙ্গে মেলামেশা বা মসজিদের হালকা, সেখানে মেয়ে বাছলেও আহমাদই থাকে */
  const YOU = new Set('1/p15 3/p13 3/p14 3/p15 4/p15 6/p15 7/p15 9/p17 11/p16 18/p22 18/p23 19/p21 26/p26 28/p23'.split(' '));
  /* মেয়ে শিক্ষার্থীর ছবি: আহমাদ ও বন্ধুদের জায়গায় ফাতিমা ও বান্ধবীরা। কোন ছবি বইয়ের মতোই থাকবে, তা পাঠের FEM থেকে আসে */
  const GC = { fatima: { shirt: '#80CBC4', girl: '#00796B' }, zaynab: { shirt: '#C5E1A5', girl: '#689F38' }, aisha: { shirt: '#FFCC80', girl: '#F57C00', glasses: 1 }, salma: { shirt: '#B39DDB', girl: '#5E35B1' }, zamila: { shirt: '#E6EE9C', girl: '#9E9D24' }, shaykha: { girl: '#455A64', dress: '#78909C', glasses: 1, k: 1.12 }, doctora: { girl: '#0288D1', shirt: '#4FC3F7', coat: 1, glasses: 1, k: 1.1 } };
  const FM0 = { ahmad: 'fatima', yusuf: 'zaynab', umar: 'aisha', cousin: 'salma' };
  const C0 = Object.assign({}, CAST);
  for (const k of Object.keys(CAST)) { const v = CAST[k]; Object.defineProperty(CAST, k, { enumerable: true, configurable: true, get() { const m = FM && FM[k]; return m ? (m === k ? v : GC[m] || C0[m]) : v; } }); }
  const FD = {}, G1 = '#CE93D8', G2 = '#AB47BD';
  G.PIC = { me: 'b', K, L: LS, add: (n, fn) => { LS[n] = fn(K); }, fem: (n, d) => { d.k = new Set(d.keep); d.n = new Set(d.no || []); FD[n] = d; }, has: n => !!LS[n],
    /* duo: দুজন একসাথে; 'g' = উত্তর দিচ্ছে বোন, পাশে ভাই; 'b' = উত্তর দিচ্ছে ভাই, পাশে বোন */
    /* duo বস্তু হলে: { m: {ছবির মানুষ: নতুন মানুষ}, me: 'b'/'g' } */
    draw: (id, duo) => {
      if (duo && duo.m) { const [n, p] = id.split('/'), P = G.PIC, m0 = P.me; d0 = FD[n] || { n: new Set() }; P.me = duo.me; FM = Object.assign({}, duo.me === 'g' ? FM0 : {}, duo.me !== 'g' || d0.n.has(p) ? {} : d0.cast && d0.cast[p] || (d0.cast && typeof Object.values(d0.cast)[0] === 'string' ? d0.cast : {}), { ahmad: 'duoB' }, duo.m); try { return LS[n][p](); } finally { P.me = m0; FM = null; } }
      const [n, p] = id.split('/'), l = LS[n]; if (!l || !l[p]) throw new Error('no picture ' + id); const P = G.PIC, m0 = P.me, d = FD[n] || { k: new Set(), n: new Set() };
      const st = p[0] === 'p', mine = d.st === 'F' || YOU.has(id), who = duo === 'a' ? 'g' : duo || m0, g = who === 'g' && duo !== 'a' && !(d.k.has(p) && !duo), nar = st && (g ? d.st === 'F' : true) && !YOU.has(id);
      P.me = g ? 'g' : 'b'; FM = g ? Object.assign({}, FM0, d.n.has(p) ? {} : d.cast && d.cast[p] || (d.cast && typeof Object.values(d.cast)[0] === 'string' ? d.cast : {})) : null;
      if (duo === 'g') { FM = Object.assign({}, FM, { yusuf: 'ahmad0', umar: 'ahmad0', maryam: 'ahmad0' }); } if (duo === 'b') FM = { yusuf: 'fatima', umar: 'fatima', maryam: 'fatima' };
      /* ছেলে শিক্ষার্থী: উত্তরদাতার জায়গায় ছেলে */
      const bm = !g && !duo && m0 === 'b' && d.mc && d.mc[p]; if (bm) FM = bm;
      let s; try { s = (bm && l[p + 'B'] || l[p])(); } finally { P.me = m0; FM = null; }
      if (g && (nar || duo)) return s.split(G1).join('#80CBC4').split(G2).join('#00796B'); if ((nar && !g) || duo === 'b' || (who === 'g' && !g)) return s.split(BLUE).join(TEAL); return s;
    } };
  GC.ahmad0 = { shirt: TEAL }; GC.duoB = { shirt: '#42A5F5' }; GC.duoG = { shirt: '#CE93D8', girl: '#AB47BC' };
  G.PIC.who = (g, f = 'laugh') => { const P = G.PIC, m0 = P.me; P.me = g ? 'g' : 'b'; try { return s0(g ? 'lil' : 'blue', pp(PX('me', { x: 120, y: 232, k: 1.9, f }))); } finally { P.me = m0; } };
  /* দুজন আলাদা দাঁড়িয়ে, মাঝে টেবিলে বই */
  G.PIC.two = () => { const P = G.PIC, m0 = P.me; let h = ''; try { P.me = 'b'; h += pp(PX('me', { x: 52, y: 172, k: 1.36, f: 'laugh', look: [1, 0] })); P.me = 'g'; h += pp(PX('me', { x: 188, y: 172, k: 1.36, f: 'laugh', look: [-1, 0] })); } finally { P.me = m0; } return s0('mint', '<rect x="0" y="152" width="240" height="28" fill="#80CBC4"/>' + table(120, 126, 54, 46) + h + mOp(120, 118, .62)); };
  G.PIC.face = g => { const P = G.PIC, m0 = P.me; P.me = g ? 'g' : 'b'; try { return '<svg class="pic" viewBox="-31 -111 62 62" aria-hidden="true">' + headOf('me', 0, 0, 1).replace('#FFF3E0', g ? '#F3E5F5' : '#E3F2FD').replace('#FFB74D', g ? '#8E24AA' : '#1565C0') + '</svg>'; } finally { P.me = m0; } };
})(typeof window !== 'undefined' ? window : globalThis);
`;
fs.writeFileSync('/home/user/w/src/core.js',src+tail);
if(!fs.existsSync('/home/user/w/src/p01.js'))fs.writeFileSync('/home/user/w/src/p01.js','/* পাঠ ১ : বই */\nconst COV = \'#26A69A\';\nconst S = {\n'+a.slice(iS+1,iE).join('\n')+'\n};\nreturn S;\n');
console.log([...names].join(' '));

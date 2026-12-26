/* node nt.js পাঠ : যা পর্দায় দেখানো হয়নি তা কোনো প্রশ্নে আসে কি না (সত্যি চাপ দিয়ে, লেখা মিলিয়ে) */
const { boot, init } = require('./boot.js');
const Ls = process.argv[2] === 'all' ? Array.from({ length: 30 }, (_, i) => i + 1) : process.argv[2].split(',').map(Number);
(async () => {
  await init(); const bad = [], add = x => { if (!bad.includes(x)) bad.push(x); }; let nq = 0, forms = 0; const few = {}, big = [], ty = {};
  const norm = s => s.replace(/\s+/g, ' ').trim();
  for (const n of Ls) for (const [me, mode, lvl, vw, vh, way] of [['b', 'solo', 'adult', 360, 706, 'order'], ['g', 'solo', 'adult', 375, 560, 'order'], ['b', 'cls', 'adult', 1366, 640, 'order'], ['g', 'solo', 'adult', 360, 706, 'jump'], ['b', 'solo', 'adult', 375, 560, 'know'], ['g', 'cls', 'kid', 360, 706, 'order']]) {
    const b = boot({ me, mode, lvl, lang: 'bn', as: 32, ar: 'fusha', bn: true, sec: 0, rate: .8, snd: { solo: true, cls: false }, n: 20, done: {}, box: {}, days: [], last: 0 }, '', vw, vh), U = b.UI, tag = [n, me, mode, lvl, vw + 'x' + vh, way].join('/') + ' ';
    await U.load(n); const M = U.model(n), seen = new Set(), fs = new Set();
    const look = () => {
      b.$$('.sg .ln').forEach(e => { if (!e.closest('.sl') || b.$('.sl.op1')) seen.add(norm(e.textContent)); });
      const w = b.$('.wrap'), l = w && w.dataset.l; b.$$('.sg .vb .ar').forEach(e => { if (l === '0' || e.closest('.fx')) fs.add(norm(e.textContent)); });
    };
    let S = U.steps(n); if (way === 'jump') S = [S.find(z => z.id === 'know1') || S[1], ...S.filter(z => /^(do2|qa1|sw0|dlg0)$/.test(z.id)), S.find(z => z.s === 'big')];
    for (const z of S) {
      U.open(n, z); if (!U.P) { if (z.s !== 'big') add(tag + 'gated ' + z.id); continue; }
      const G = U.P.q.filter(c => c.k === 'game').length; if (z.s !== 'duo' && !(mode === 'solo' && z.s === 'story') && G < 3) few[n + z.id + way] = G; if (z.s === 'big') big.push(G);
      let g = 0;
      while (U.P && U.P.q[U.P.at] && g++ < 500) {
        const c = U.P.q[U.P.at], at = U.P.at, D = b.$; if (D('#s').innerHTML) D('#s').innerHTML = '';
        if (c.k === 'game') {
          nq++; ty[c.t] = (ty[c.t] || 0) + 1; const has = s => seen.has(norm(s)), L = x => M.LN.some(q => q.x === x && has(q.l.ar)) || (x.a && has(x.a.ar));
          if (c.t === 'plural') [c.x.pl[0], ...c.o].forEach(t => { if (!fs.has(norm(t))) add(tag + z.id + ' plural ' + t); });
          else if (c.t === 'amr' || c.t === 'masdar') [c.x.v[1], ...c.o].forEach(t => { if (!fs.has(norm(t))) add(tag + z.id + ' ' + c.t + ' ' + t); });
          else if (c.t === 'match') c.L.forEach(x => { if (!L(x)) add(tag + z.id + ' match ' + x.id); });
          else if (c.t === 'fill') c.o.forEach(t => { if (![...seen].some(s => s.replace(/[.:،؛]/g, '').split(' ')[0] === t)) add(tag + z.id + ' fill ' + t); });
          else if (c.t === 'tf') { if (!has(c.l.l.ar) || !has(c.sh.l.ar)) add(tag + z.id + ' tf ' + c.sh.l.ar); }
          else if (c.t === 'gen' || c.t === 'order') { if (!L(c.x)) add(tag + z.id + ' ' + c.t + ' ' + c.x.id); }
          else if (c.o && c.t !== 'dto') c.o.forEach(o => { const t = o.l ? o.l.ar : o.ar || o; if (!has(t) && !(Array.isArray(c.x.nx) && c.x.nx.some(y => y.ar === t))) add(tag + z.id + ' ' + c.t + ' ' + t); });
          if (c.t === 'match') for (const x of c.L) { D('[data-a="' + x.id + '"]').click(); D('[data-w="' + x.id + '"]').click(); }
          else if (c.t === 'order') { let s = 0; const w = c.w.slice(1); while (!D('.ab .go') && s++ < 60) { const Q = b.$$('.tk.bg button:not(.gh)'); if (!Q.length) break; (Q.find(e => e.textContent === w[w.length - Q.length]) || Q[0]).click(); } }
          else b.$$('.op button')[c.r].click();
          const go = D('.ab .go'); if (!go) { add(tag + z.id + ' stuck ' + c.t); break; } go.click();
        } else if (c.k === 'role') D('.rl button').click(); else if (c.k === 'num') b.$$('.ab .alt')[0].click();
        else {
          look(); if (way === 'know' && at === 0 && b.$('.ab .alt') && c.k === 'meet') { b.$('.ab .alt').click(); continue; }
          let k = 0; while (U.P && U.P.at === at && U.P.q[at] === c && k++ < 6) { const go = D('.ab .go'); if (!go) { add(tag + z.id + ' stuck ' + c.k); break; } const fx = !!D('.vb.fx'); go.click(); if (U.P && U.P.at === at && U.P.q[at] === c) { look(); if (D('.vb.fx') && !fx) forms++; } }
          if (k >= 6) { add(tag + z.id + ' loop ' + c.k); break; }
        }
      }
      if (g >= 500) add(tag + z.id + ' endless');
    }
    if (b.errs.length) add(tag + 'ERR ' + b.errs[0]); b.w.close();
  }
  console.log(process.argv[2], 'questions', nq, JSON.stringify(ty), 'forms pages', forms, 'big min', Math.min(...big), 'few', JSON.stringify(few), 'BAD', bad.length); bad.slice(0, 25).forEach(x => console.log('  ', x)); process.exit();
})();

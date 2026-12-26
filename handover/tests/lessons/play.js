/* node play.js lessons : প্রশ্নের শর্ত + সত্যি চাপ দিয়ে পুরো পাঠ চালানো */
const { boot, init } = require('./boot.js');
const Ls = process.argv[2] === 'all' ? Array.from({ length: 30 }, (_, i) => i + 1) : process.argv[2].split(',').map(Number);
(async () => {
  await init();
  const bad = [], ty = {}; let nq = 0, np = 0; const add = x => { if (bad.length < 60 && !bad.includes(x)) bad.push(x); };
  for (const n of Ls) {
    const CF = [['b', 'solo', 'adult', 'bn', 'fusha'], ['g', 'solo', 'adult', 'bn', 'fusha'], ['b', 'cls', 'kid', 'en', 'fusha'], ['g', 'cls', 'adult', 'nl', 'fusha'], ['g', 'solo', 'kid', 'en', 'sa'], ['b', 'solo', 'kid', 'nl', 'sa']];
    for (const [me, mode, lvl, lang, ar] of CF) {
      const b = boot({ me, mode, lvl, lang, as: 32, ar, bn: true, sec: 0, rate: .8, snd: { solo: true, cls: false }, n: 20, done: {}, box: {}, days: [], last: 0 }, '', 390, 664), U = b.UI, tag = [n, me, mode, lvl, lang, ar].join('/') + ' ';
      await U.load(n); const M = U.model(n); b.w.MZ.c = () => 100;
      const all = new Set(M.LN.map(z => z.l.ar)), pc = (p, x) => b.w.PIC.draw(p) + p;
      for (let r = 0; r < 12; r++) for (const z of U.steps(n)) {
        U.open(n, z, z.s === 'big'); const g = U.P.q.filter(c => c.k === 'game');
        for (const q of g) {
          nq++; ty[q.t] = (ty[q.t] || 0) + 1;
          if (q.t === 'match') { for (const x of q.L) for (const y of q.L) if (x !== y && (x.p[0] === y.p[0] || x.a.ar === y.a.ar)) add(tag + 'match ' + x.id); continue; }
          if (q.t === 'order') { if (q.bag.length < 2) add(tag + 'order ' + q.x.id); continue; }
          if (q.t === 'tf') { if (q.r === 1 && q.sh.l.ar === q.l.l.ar) add(tag + 'tf ' + q.x.id); continue; }
          if (q.t === 'dto') continue;
          if (!q.o) { add(tag + 'no o ' + q.t); continue; }
          const t = q.o.map(o => o.l ? o.l.ar : o.ar || o);
          if (!(q.r >= 0 && q.r < t.length)) add(tag + 'r ' + q.t + (q.x && q.x.id));
          if (new Set(t).size !== t.length) add(tag + 'dup ' + q.t + ' ' + t.join(' / '));
          if (q.t === 'fill') { const f = M.LN.find(l => l.x === q.x).l.ar.split(' ').slice(1).join(' '); t.forEach((w, i) => { if (i !== q.r && all.has(w + ' ' + f)) add(tag + 'fill2 ' + w + ' ' + f); }); }
          if (q.t === 'pick' || q.t === 'hear') q.o.forEach(o => { if (o !== q.l && o.p === q.l.p) add(tag + 'samepic ' + q.x.id + ' ' + o.x.id); });
        }
      }
      const doc = b.w.document, chk = () => {
        const t = doc.body.textContent, m = t.match(/.{0,20}(undefined|NaN|\[object).{0,14}/); if (m) add(tag + 'text ' + m[0]);
        if (lang !== 'bn') { const k = doc.querySelector('#a').textContent.replace('ক+', '').match(/[\u0980-\u09FF].{0,20}/); if (k) add(tag + 'bn-left ' + k[0]); }
      };
      for (const z of U.steps(n)) {
        U.open(n, z); let g = 0;
        while (U.P && U.P.q[U.P.at] && g++ < 400) {
          np++; chk(); const c = U.P.q[U.P.at], at = U.P.at, D = b.$; D('#s').innerHTML = '';
          if (c.k === 'game') {
            const wrong = !c.r2 && Math.random() < .4;
            if (c.t === 'match') for (const x of c.L) { D('[data-a="' + x.id + '"]').click(); D('[data-w="' + x.id + '"]').click(); }
            else if (c.t === 'order') { let s = 0; const w = c.w.slice(1); while (!D('.ab .go') && s++ < 60) { const L = b.$$('.tk.bg button:not(.gh)'); if (!L.length) break; const e = L.find(e => e.textContent === w[w.length - L.length]) || L[0]; e.click(); } }
            else { const o = b.$$('.op button'); if (!o.length) { add(tag + z.id + ' noopts ' + c.t); break; } o[wrong ? (c.r + 1) % o.length : c.r].click(); if (!o[c.r].classList.contains('r')) add(tag + z.id + ' mark ' + c.t); }
            chk(); const go = D('.ab .go'); if (!go) { add(tag + z.id + ' stuck ' + c.t + ' ' + (c.x && c.x.id)); break; } go.click();
          } else if (c.k === 'role') D('.rl button').click();
          else if (c.k === 'num') b.$$('.ab .alt')[0].click();
          else { const go = D('.ab .go'); if (!go) { add(tag + z.id + ' stuck ' + c.k); break; } go.click(); if (U.P.at === at && U.P.q[at] === c) { const g2 = D('.ab .go'); if (g2) g2.click(); } }
        }
        if (g >= 400) add(tag + z.id + ' loop'); chk(); if (!b.$('.end')) add(tag + z.id + ' noend');
      }
      if (b.errs.length) add(tag + 'ERR ' + b.errs[0]); b.w.close();
    }
  }
  console.log('questions', nq, JSON.stringify(ty), 'steps', np, 'BAD', bad.length); bad.slice(0, 30).forEach(x => console.log(x)); process.exit();
})();

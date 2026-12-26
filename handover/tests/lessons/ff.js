/* node ff.js me lang as sizes : বহুবচন ও ফেয়েলের রূপের পাতা এক পর্দায় ধরে কি না, ছবি ছোট হয় কি না */
const { boot, init } = require('./boot.js');
const [, , me, lang, as, SZ] = process.argv;
(async () => {
  await init();
  for (const sz of SZ.split(',')) {
    const [vw, vh] = sz.split('x').map(Number); let tot = 0; const bad = [], lv = [0, 0, 0, 0, 0, 0], dif = [];
    const b = boot({ me, mode: 'solo', lvl: 'adult', lang, as: +as, ar: 'fusha', bn: true, sec: 0, rate: .8, snd: { solo: true, cls: false }, n: 20, done: {}, box: {}, days: [], last: 0 }, '', vw, vh), U = b.UI;
    for (let n = 1; n <= 30; n++) {
      await U.load(n);
      for (const z of U.steps(n)) {
        if (!['know', 'do'].includes(z.s)) continue; U.open(n, z);
        U.P.q.forEach((c, i) => {
          if (c.k !== 'meet' || !(c.x.pl || c.x.v)) return; U.P.at = i; U.step(); const h0 = b.en.H(b.$('.fr'), 1e4);
          const g = b.$('.ab .go'); g.click(); if (!b.$('.vb.fx')) return bad.push(n + c.x.id + ' no forms page');
          tot++; const w = b.$('.wrap'), H = b.en.sgH() - (vh <= 420 ? 6 : 12), two = w.classList.contains('two'), ch = b.en.MZ.c(b.$('.c')), ph = b.en.H(b.$('.fr'), 1e4), need = two ? Math.max(ch, ph) : ch + ph + 12;
          lv[+w.dataset.l || 0]++; if (need > H + 1) bad.push(n + c.x.id + ' ' + Math.round(need) + '>' + Math.round(H)); if (ph < h0 - 1) dif.push(Math.round(h0 - ph));
        });
      }
    }
    dif.sort((x, y) => y - x); console.log(sz, me, lang, as, 'pages', tot, 'levels', lv.join('/'), 'BAD', bad.length, bad.slice(0, 6).join(' | '), 'smaller pictures', dif.length, 'most', dif.slice(0, 3), 'errs', b.errs.length);
  }
  process.exit();
})();

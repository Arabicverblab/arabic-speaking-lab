/* ছবির ফ্রেম ছাড়া পর্দাগুলো আর ধাপের শেষ: node lone.js out WxH me mode lesson */
const { boot, wait, init, shot, Resvg } = require('./paint.js'); const fs = require('fs');
(async () => {
  await init(); const [, , o, sz, me, mode, ln] = process.argv; const [w, h] = sz.split('x').map(Number), n = +ln;
  const b = boot({ me, mode, lvl: 'adult', lang: 'bn', as: 32, ar: 'fusha', bn: true, sec: 0, rate: .8, snd: { solo: true, cls: false }, n: 20, done: {}, box: {}, days: [], last: 0 }, '', w, h);
  const U = b.UI; await U.load(n); const T = [], seen = new Set();
  const add = k => { if (seen.has(k)) return; seen.add(k); U.fit(); T.push([k, shot(b, w, h)]); };
  for (const z of U.steps(n)) {
    U.open(n, z); const L = U.P.q.length;
    for (let i = 0; i < L; i++) { const c = U.P.q[i], k = (c.t || c.k); if (seen.has(k)) continue; U.P.at = i; U.step(); if (!b.$('.fr') || b.$('.wrap.np') || b.$('.cc')) add(k); else seen.add(k); }
    U.P.at = L - 1; U.step(); U.next(); await wait(10); add('end ' + z.s);
  }
  console.log(T.map(t => t[0]).join(' | '), b.errs);
  const N = 5, R = Math.ceil(T.length / N); let S = '';
  T.forEach((t, i) => { const k = 'k' + i + '_', x = t[1].split('id="').join('id="' + k).split('url(#').join('url(#' + k).split('href="#').join('href="#' + k); S += '<svg x="' + (i % N) * (w + 12) + '" y="' + (i / N | 0) * (h + 12) + '" width="' + w + '" height="' + h + '">' + x + '</svg>'; });
  const F = ['ar700', 'bn400', 'bn600', 'bn700', 'la400', 'la600', 'la700'].map(f => __dirname + '/' + f + '.ttf');
  fs.writeFileSync(o, new Resvg('<svg xmlns="http://www.w3.org/2000/svg" width="' + N * (w + 12) * .8 + '" height="' + R * (h + 12) * .8 + '" viewBox="0 0 ' + N * (w + 12) + ' ' + R * (h + 12) + '"><rect width="9999" height="9999" fill="#777"/>' + S + '</svg>', { font: { fontFiles: F, loadSystemFonts: false, defaultFontFamily: 'Anek Bangla' } }).render().asPng()); process.exit();
})();

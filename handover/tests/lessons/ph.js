/* প্রথম পাতা ও ইউনিটের পাতা, নানা অবস্থায়: node ph.js out WxH scrollY state...   state = me:mode:hash:ask */
const { painter, boot, wait, init, shot, Resvg } = require('./paint.js'); const fs = require('fs');
(async () => {
  await init(); const [, , o, sz, sy, ...st] = process.argv; const [w, h] = sz.split('x').map(Number), N = new Date();
  const day = Math.round(Date.UTC(N.getFullYear(), N.getMonth(), N.getDate()) / 864e5); let S = '', x = 0;
  for (const s of st) {
    const [me, mode, hash, ask] = s.split(':'), nw = me === '-', H = h + Number(sy);
    const b = boot({ me: nw ? undefined : me, mode: mode || 'solo', lvl: 'adult', lang: 'bn', as: 32, ar: 'fusha', bn: true, sec: 0, rate: .8, snd: {}, n: 20, done: nw ? {} : { '1:know0': 1, '4:know0': 1, '4:know1': 1 }, box: {}, days: nw ? [] : [day - 1, day - 3, day, day + 2], last: nw ? 0 : 4 }, hash || '', w, H);
    await wait(200); if (ask) { b.$('#go').click(); await wait(50); }
    let t = shot(b, w, H); const D = b.$('.sh>div');
    if (D) { const P = painter(b, w, h), dh = b.en.H(D, w); P.paint(D, 0, h - dh, w, dh); t += '<rect width="' + w + '" height="' + h + '" fill="#081c18" opacity=".55"/>' + P.out.join(''); }
    const k = 'k' + x + '_'; t = t.split('id="').join('id="' + k).split('url(#').join('url(#' + k).split('href="#').join('href="#' + k);
    S += '<svg x="' + x + '" width="' + w + '" height="' + h + '" viewBox="0 ' + sy + ' ' + w + ' ' + h + '">' + t + '</svg>'; x += w + 12; if (b.errs.length) console.log(b.errs);
  }
  const F = ['ar700', 'bn400', 'bn600', 'bn700', 'la400', 'la600', 'la700'].map(f => __dirname + '/' + f + '.ttf');
  fs.writeFileSync(o, new Resvg('<svg xmlns="http://www.w3.org/2000/svg" width="' + x + '" height="' + h + '"><rect width="9999" height="9999" fill="#777"/>' + S + '</svg>', { font: { fontFiles: F, loadSystemFonts: false, defaultFontFamily: 'Anek Bangla' } }).render().asPng()); process.exit();
})();

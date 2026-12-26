/* নতুন শুরু, একবার বাছা, আর মেলানো খেলায় লেখা ঘরে ধরে কি না */
const { boot, wait, init } = require('./boot.js');
(async () => {
  await init(); const base = { mode: 'solo', lvl: 'adult', lang: 'bn', as: 32, ar: 'fusha', bn: true, sec: 0, rate: .8, snd: {}, n: 20, done: {}, box: {}, days: [], last: 0 };
  let b = boot(null, '', 360, 706); await wait(60);
  console.log('new: boxes', b.$$('.ub').length, 'sheet', b.$$('.sh').length, 'chip on', b.$$('.who .on').length, b.errs);
  b.$('#go').click(); await wait(40); console.log('sheet', b.$('.sh h2').textContent, b.$$('.yn button').length, 'hash', b.w.location.hash);
  b.$('.sh').click(); await wait(20); console.log('closed', b.$$('.sh').length, b.$$('.ub').length);
  b.$('#go').click(); await wait(40); b.$$('.yn button')[1].click(); await wait(300); console.log('after', b.w.location.hash, b.UI.S.me, !!b.$('.pl'), b.$$('.sh').length);
  b.$('#x').click(); await wait(60); b.$('#go').click(); await wait(60); console.log('again no sheet', b.$$('.sh').length, !!b.$('.pl'), b.errs);
  b = boot(Object.assign({}, base), '#9-know0', 360, 706); await wait(300); console.log('direct', !!b.$('.nd'), b.$$('.yn button').length); b.$$('.yn button')[0].click(); await wait(80); console.log(!!b.$('.pl'), b.UI.S.me, b.errs);
  b = boot(Object.assign({}, base), '#9', 360, 706); await wait(300); b.$$('.nd')[3].click(); await wait(40); console.log('node', b.$$('.yn button').length); b.$$('.yn button')[0].click(); await wait(80); console.log(b.w.location.hash, !!b.$('.pl'));
  b = boot(Object.assign({}, base, { mode: 'cls' }), '', 360, 706); await wait(60); b.$$('.who button')[1].click(); await wait(20); console.log('chip', b.UI.S.me, b.$$('.who .on').length);
  for (const lang of ['en', 'nl']) { b = boot(Object.assign({}, base, { lang }), '', 360, 706); await wait(60); b.$('#go').click(); await wait(30); console.log(b.$('.bt').textContent, '|', b.$('.sh>div').textContent, '|', b.$('.foot').textContent.slice(0, 60), /undefined/.test(b.w.document.body.innerHTML)); }
  let tot = 0, bad = 0, small = 0, none = 0;
  for (const [w, h] of [[360, 706], [390, 664], [375, 553], [664, 330], [1024, 692]]) for (const as of [32, 54]) for (const me of ['b', 'g']) {
    b = boot(Object.assign({}, base, { me, as }), '', w, h); const U = b.UI;
    for (let n = 1; n <= 30; n++) { await U.load(n); for (const z of U.steps(n)) { if (z.s !== 'know') continue; U.open(n, z); const Q = U.P.q; let k = 0; Q.forEach((c, i) => { if (c.t !== 'match') return; k++; U.P.at = i; U.step(); const mh = parseFloat(b.$('.wrap').style.getPropertyValue('--mh')); for (const s of b.$$('.mi span')) { tot++; if (b.w.MZ.t(s) > mh - 5) { bad++; if (bad < 6) console.log('over', w, h, as, n, s.textContent, b.w.MZ.t(s), mh, s.style.fontSize); } if (parseFloat(s.style.fontSize) < 25) small++; } }); if (!k) none++; } }
  }
  console.log('match cells', tot, 'over', bad, 'small', small, 'steps without match', none); process.exit();
})();

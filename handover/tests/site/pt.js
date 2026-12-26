process.env.MAIN = '1'; process.env.OUT = '/home/user/main/src/pic/';
const { boot, wait, init } = require('/home/user/qa/boot.js');
(async () => {
  await init(); let bad = 0, n = 0; const ok = (c, t) => { n++; if (!c) { bad++; console.log('BAD', t); } };
  for (const lang of ['bn', 'en', 'nl']) {
    const o = { main: { it: { 0: { done: 1 } }, drill: { a: 1 }, days: ['x'], lang, armode: lang === 'nl' ? 'sa' : 'fusha', lastItem: 3 } };
    const b = boot(null, '', 360, 706, o); await wait(50);
    ok(b.UI.S.lang === lang, 'lang in ' + lang); ok(b.UI.S.ar === (lang === 'nl' ? 'sa' : 'fusha'), 'ar in'); ok(b.$('#mn').getAttribute('href') === '../#home', 'back'); ok(b.$$('.bkc').length === 1, 'book card'); ok(!b.$('.sh'), 'no sheet');
    ok(lang === 'bn' || !/[ক-হ]/.test(b.$('.bkc').textContent + b.$('.bd0').textContent), 'bn left');
    for (let u = 1; u <= 10; u++) { b.w.location.hash = 'u' + u; await wait(15); ok(b.$$('.bkc').length === 1 && b.$('.bkc').getAttribute('href') === '../#unit-' + (u - 1), 'unit ' + u); }
    for (let l = 1; l <= 30; l++) { b.w.location.hash = String(l); await wait(30); ok(b.$$('.bkc').length === 1, 'les ' + l); ok(+b.$('.bkc').getAttribute('href').slice(9) === Math.floor((l - 1) / 3), 'les unit ' + l); }
    b.w.location.hash = ''; await wait(30); b.$('#gr').click(); await wait(20);
    b.$$('.sh .sg2[data-k=lang] button')[lang === 'bn' ? 1 : 0].click(); await wait(20);
    const m = JSON.parse(b.w.localStorage.getItem('asl-v2')); ok(m.lang === (lang === 'bn' ? 'en' : 'bn'), 'lang out');
    ok(m.it[0].done === 1 && m.drill.a === 1 && m.lastItem === 3 && m.days[0] === 'x', 'kept'); ok(!b.errs.length, b.errs[0]);
  }
  const f = boot(null, '', 360, 706); await wait(50); ok(f.UI.S.lang === 'bn' && !f.errs.length, 'fresh');
  console.log('checks', n, 'BAD', bad); process.exit();
})();

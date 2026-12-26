/* মূল অ্যাপ চালিয়ে দেখা: node mt.js test   |   node mt.js draw out.png WxH hash[:lang[:hasLast]]... */
const { createRequire } = require('module'); const rq = createRequire('/home/user/tools/x.js'); const { JSDOM, VirtualConsole } = rq('jsdom'); const fs = require('fs');
const D = process.env.OUT || '/home/user/main/src/'; const SIM = require('/home/user/qa/sim.js'); const { painter, Resvg } = require('/home/user/qa/paint.js');
const rd = f => fs.readFileSync(D + f, 'utf8'), wait = ms => new Promise(r => setTimeout(r, ms));
const html0 = rd('index.html'); let css = html0.match(/<style>([\s\S]*?)<\/style>/)[1];
const ld = s => { for (;;) { const i = s.indexOf('light-dark('); if (i < 0) return s; let d = 0, j = i + 10, c = -1; for (; j < s.length; j++) { if (s[j] === '(') d++; if (s[j] === ')' && !--d) break; if (s[j] === ',' && d === 1 && c < 0) c = j; } s = s.slice(0, i) + s.slice(i + 11, c) + s.slice(j + 1); } };
css = ld(css).replace(/color-mix\(in srgb,\s*(var\([^)]*\)|[^,()]+?)\s*\d*%?,[^()]*(?:\([^()]*\))?[^()]*\)/g, '$1');
async function boot(st, hash, vw, vh) {
  const errs = [], vc = new VirtualConsole(); vc.on('jsdomError', e => errs.push(String((e.detail && e.detail.stack) || e.message).slice(0, 400))); vc.on('error', e => errs.push(String(e && e.stack || e).slice(0, 400)));
  const body = html0.replace(/<style>[\s\S]*?<\/style>/, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<link[^>]*>/g, '');
  const d = new JSDOM(body, { url: 'https://arabicverblab.github.io/arabic-speaking-lab/' + (hash ? '#' + hash : ''), runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc }), w = d.window;
  w.scrollTo = () => {}; w.matchMedia = () => ({ matches: false, addEventListener() {} }); w.HTMLElement.prototype.scrollIntoView = () => {}; w.innerWidth = vw; w.innerHeight = vh; w.HTMLDialogElement && (w.HTMLDialogElement.prototype.showModal = function () { this.open = true; });
  w.fetch = async p => ({ ok: fs.existsSync(D + p), json: async () => JSON.parse(rd(p)) }); w.SpeechSynthesisUtterance = function (t) { this.text = t; }; w.speechSynthesis = { getVoices: () => [{ lang: 'ar-SA', name: 'x', voiceURI: 'x' }], cancel() {}, speak() {} };
  for (const k in st) w.localStorage.setItem(k, JSON.stringify(st[k]));
  const en = SIM.engine(w, css, vw, vh); const o = st['asl-v2'] || {};
  for (const f of ['book.js', 'ex.js', 'extra.js', 'art.js', 'ord-alt.js', 'pic.js', 'app.js', ...(o.lang && o.lang !== 'bn' ? ['i18n-' + o.lang + '.js'] : []), ...(o.armode === 'sa' ? ['saudi-data.js'] : []), 'i18n.js', 'saudi.js', 'gloss.js']) w.eval(rd(f));
  await wait(60); return { w, en, errs, $: s => w.document.querySelector(s), $$: s => [...w.document.querySelectorAll(s)] };
}
(async () => {
  await SIM.init(); const [, , m, ...a] = process.argv;
  if (m === 'draw') {
    const [o, sz, ...L] = a, [vw, vh] = sz.split('x').map(Number); let S = '', x = 0;
    for (const l of L) { const [h, lang, last] = l.split(':'); const b = await boot({ 'asl-v2': { it: { 0: { done: 1 } }, lang: lang || 'bn', open: true, lastItem: 1 }, ...(last ? { 'asl-pic-v2': { last: +last, me: 'g' } } : {}) }, h, vw, vh);
      if (process.env.NOART) [...b.$('main').children].forEach(e => { if (!e.matches('.pcard,.pcr,.lhead,.crumb')) e.remove(); }), b.$('.lart') && b.$('.lart').remove(), b.$$('svg').forEach(e => { if (!e.closest('.pcard,.pcr')) { e.innerHTML = '<rect width="100%" height="100%" fill="#bcd"/>'; } }); const P = painter(b, vw, vh), tp = b.$('header.top'), mn = b.$('main'), th = b.en.H(tp, vw), W = Math.min(980, vw); P.paint(tp, 0, 0, vw, th); P.paint(mn, (vw - W) / 2, th, W);
      const k = 'k' + x + '_'; let t = P.out.join('').split('id="').join('id="' + k).split('url(#').join('url(#' + k).split('href="#').join('href="#' + k); S += `<svg x="${x}" width="${vw}" height="${vh}" viewBox="0 0 ${vw} ${vh}"><rect width="${vw}" height="${vh}" fill="#f5f1e8"/>${t}</svg>`; x += vw + 12; console.log(l, b.errs, (b.$('.pcard,.pcr') || {}).outerHTML?.replace(/<svg[\s\S]*?<\/svg>/g, '').slice(0, 400)); }
    const F = ['ar700', 'bn400', 'bn600', 'bn700', 'la400', 'la600', 'la700'].map(f => '/home/user/qa/' + f + '.ttf');
    fs.writeFileSync(o, new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${x}" height="${vh}"><rect width="9999" height="9999" fill="#777"/>${S}</svg>`, { font: { fontFiles: F, loadSystemFonts: false, defaultFontFamily: 'Anek Bangla' } }).render().asPng()); process.exit();
  }
  let bad = 0, n = 0; const X = JSON.parse(rd('data/index.json'));
  for (const lang of ['bn', 'en', 'nl']) for (const armode of ['fusha', 'sa']) {
    const st = { 'asl-v2': { it: { 0: { done: 1 }, 5: { ex: { a: { s: 1, m: 2 } } } }, lang, armode, open: true, lastItem: 5, drill: { q: 1 }, days: ['2026-12-25'] }, 'asl-pic-v2': { last: 9 } };
    const b = await boot(st, 'home', 360, 706); const go = async h => { b.w.location.hash = h; await wait(25); };
    const chk = (c, t) => { n++; if (!c) { bad++; console.log('BAD', lang, armode, t); } };
    chk(b.$$('.pcard').length === 1 && /pic\/#9$/.test(b.$('.pcard').href), 'home ' + b.$$('.pcard').length); chk(lang === 'bn' || !/[ক-হ]/.test(b.$('.pcard').textContent), 'home lang');
    for (let u = 0; u < X.units.length; u++) { await go('unit-' + u); chk(b.$$('.pcr').length === 1 && b.$('.pcr').href.endsWith('pic/#u' + (u + 1)), 'unit ' + u); }
    let L = 0; for (let i = 0; i < X.items.length; i++) { const k = X.items[i].kind; if (k === 'lesson') L++; await go('item-' + i); const c = b.$$('.pcr'); chk(k === 'lesson' ? c.length === 1 && c[0].href.endsWith('pic/#' + L) : !c.length, 'item ' + i + ' ' + c.length); if (k === 'lesson') { b.$('#nextb').click(); await wait(10); chk(b.$$('.pcr').length === 1, 'item step 2 ' + i); if (lang !== 'bn') chk(!/[ক-হ]/.test(b.$('.pcr').textContent), 'lang'); } }
    const s = JSON.parse(b.w.localStorage.getItem('asl-v2')); chk(s.it[0].done === 1 && s.it[5].ex.a.s === 1 && s.drill.q === 1 && s.days.includes('2026-12-25'), 'progress kept'); chk(!b.errs.length, b.errs[0]);
  }
  console.log('checks', n, 'BAD', bad); process.exit();
})();

/* নতুন সাইটটা (lab/ ফোল্ডারসহ) চালিয়ে দেখা: পুরোনো অ্যাপের জমা অগ্রগতি থাকা ফোনে */
const R = '/home/claude/arabic-speaking-lab/'; process.env.OUT = '/home/user/w/out/'; const fs = require('fs'); const { createRequire } = require('module'); const { JSDOM, VirtualConsole } = createRequire('/home/user/tools/x.js')('jsdom');
const wait = ms => new Promise(r => setTimeout(r, ms)); const U = 'https://arabicverblab.github.io/arabic-speaking-lab/';
function boot(hash, st) {
  const errs = [], vc = new VirtualConsole(); vc.on('jsdomError', e => errs.push(String((e.detail && e.detail.stack) || e.message).slice(0, 300))); const html = fs.readFileSync(R + 'index.html', 'utf8');
  const d = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<link[^>]*>/g, ''), { url: U + hash, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc }), w = d.window; w.scrollTo = () => {}; for (const k in st) w.localStorage.setItem(k, st[k]);
  const ap = w.document.head.append.bind(w.document.head), got = []; w.document.head.append = e => { if (e.tagName === 'SCRIPT' && e.src) { const f = e.src.replace(U, ''); got.push(f); if (fs.existsSync(R + f)) { w.eval(fs.readFileSync(R + f, 'utf8')); e.onload(); } else e.onerror(); } else ap(e); };
  w.SpeechSynthesisUtterance = function (t) { this.text = t; }; w.speechSynthesis = { getVoices: () => [], cancel() {}, speak() {} };
  for (const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)) if (!/serviceWorker/.test(m[2])) w.eval(m[1] ? fs.readFileSync(R + m[1], 'utf8') : m[2]);
  return { w, errs, got, $: s => w.document.querySelector(s), $$: s => [...w.document.querySelectorAll(s)] };
}
(async () => {
  let bad = 0, n = 0; const ok = (c, t) => { n++; if (!c) { bad++; console.log('BAD', t); } };
  const old = JSON.stringify({ it: { 0: { done: 1 } }, view: 'item-20', lastItem: 20, days: ['2026-12-25'], lang: 'bn', drill: { a: 1 } });
  for (const h of ['', '#home', '#item-20', '#unit-2', '#words', '#test', '#lesson-1']) { const b = boot(h, { 'asl-v2': old }); await wait(40); ok(b.$$('.ub').length === 10 && /Arabic Speaking Lab/.test(b.$('.bd0').textContent) && !b.errs.length, 'home from ' + h + ' ' + b.errs[0]); ok(!b.$('.sh'), 'no sheet ' + h); ok(!b.$$('a[href]').length, 'no way to the old app'); ok(b.w.localStorage.getItem('asl-v2') === old, 'old progress untouched'); }
  const b = boot('', { 'asl-v2': old }); await wait(30); for (let l = 1; l <= 30; l++) { b.w.location.hash = '' + l; await wait(40); ok(b.$$('.nd').length > 5, 'lesson ' + l); ok(!b.$$('a[href]').length, 'links ' + l); } ok(b.got.length === 30 && b.got.every(f => f.startsWith('lab/l/')), 'lesson files ' + b.got.length); ok(!b.errs.length, b.errs[0]); ok(b.w.localStorage.getItem('asl-v2') === old, 'old progress untouched after 30');
  const p = boot('#9', { 'asl-pic-v2': JSON.stringify({ me: 'g', lang: 'en', done: { '9:know0': 1 }, last: 9 }) }); await wait(60); ok(p.$$('.nd.dn').length === 1 && /What|table|table/i.test(p.w.document.body.textContent), 'earlier picture progress kept');
  console.log('checks', n, 'BAD', bad); process.exit();
})();

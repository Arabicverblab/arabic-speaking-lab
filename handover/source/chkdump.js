/* সব পাঠের সব লেখা এক জায়গায়: node chkdump.js outdir */
const fs = require('fs'), D = '/home/user/w/', O = process.argv[2]; fs.mkdirSync(O, { recursive: true });
require(D + 'src/core.js'); const PIC = globalThis.PIC;
const L = {}; global.PIC = PIC; global.LESSON = (n, d) => L[n] = d; global.window = global;
const isAr = s => /[\u0621-\u064A]/.test(s); const all = {};
for (let n = 1; n <= 30; n++) {
  const nn = String(n).padStart(2, '0'); (0, eval)(fs.readFileSync(D + `out/l/${nn}.js`, 'utf8'));
  const d = L[n]; let o = `### ${n} ${d.ar} | ${d.t[0]} | ${d.t[1]}\n`; const F = d.fem || {};
  const ln = (id, z, x) => { if (!x || !x.ar) return; o += `${id}${z}\t${x.ar}\t${x.t ? x.t.join(' | ') : ''}${x.sa ? '\tSA: ' + x.sa : ''}\n`; };
  let st = '';
  for (const i of d.items) {
    if (i.st !== st) { st = i.st; o += `-- ${st}\n`; }
    ln(i.id, i.who ? '(' + i.who + ')' : '.a', i.a); ln(i.id, '.b', i.b);
    if (i.pl) o += `   pl: ${i.pl[0]} / ${i.pl[1]} / ${i.pl[2].join(' | ')}\n`;
    if (i.v) o += `   v: ${i.v.slice(0, 4).join(' / ')} = ${i.v[4].join(' | ')}\n`;
    if (i.f) o += `   f: ${JSON.stringify(i.f)}\n`; if (i.sg1) o += `   sg1: ${i.sg1}\n`;
    if (Array.isArray(i.nx)) o += `   nx: ${i.nx.map(x => x.ar).join(' ; ')}\n`;
    if (i.base) o += `   base: ${i.base.ar}\n`;
    const f = F[i.id]; if (f) o += `   মেয়ে: ${JSON.stringify(f)}\n`;
  }
  const T = {}; for (const me of ['b', 'g']) { PIC.me = me; for (const id of Object.keys(PIC.L[n])) { let s = ''; try { s = PIC.draw(n + '/' + id, me); } catch (e) { } for (const m of s.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) { const t = m[1].replace(/<[^>]+>/g, '').trim(); if (isAr(t)) (T[t] = T[t] || new Set()).add(id); } } }
  o += '-- ছবির লেখা\n' + Object.entries(T).map(([t, s]) => `${t}\t${[...s].slice(0, 6).join(',')}`).join('\n') + '\n';
  const { items, gloss, cf, fem, ...rest } = d; o += '-- rest ' + JSON.stringify(rest).slice(0, 6000) + '\n';
  o += '-- gloss\n' + Object.values(gloss).map(g => g.slice(0, 3).join(' = ')).join('\n') + '\n';
  fs.writeFileSync(O + `/${nn}.txt`, o); all[n] = d;
}
fs.writeFileSync(O + '/all.json', JSON.stringify(all));

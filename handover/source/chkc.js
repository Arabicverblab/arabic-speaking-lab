/* সংক্ষেপে পড়ার জন্য */
const fs = require('fs'), A = JSON.parse(fs.readFileSync('/home/user/chk/all.json')), O = '/home/user/chk/c/'; fs.mkdirSync(O, { recursive: true });
const V = {}, P = {}, G = {}, VA = {}; let cnt = { ar: 0, fem: 0, sa: 0, sw: 0 };
const t = x => x.t ? x.t.join(' | ') : '';
for (const n in A) {
  const d = A[n], F = d.fem || {}; let o = `### ${n} ${d.ar} rt:${d.rt}\n`, st = '';
  for (const i of d.items) {
    if (i.st !== st) { st = i.st; o += `-- ${st}\n`; }
    const f = F[i.id] || {}; let first = 1;
    for (const k of ['a', 'b']) {
      const x = i[k]; if (!x || !x.ar) continue; cnt.ar++;
      if (k === 'a' && i.b && (st === 'know' || st === 'do')) { if (st === 'do') VA[x.ar + ' = ' + t(x)] = 1; continue; }
      o += `${i.id}${i.b && st !== 'know' && st !== 'do' ? k : ''}${i.who ? '(' + i.who + ')' : ''} ${x.ar} = ${t(x)}`;
      if (x.sa) { o += ` SA ${x.sa}`; cnt.sa++; } const y = f[k];
      if (y && y.ar) { o += ` ♀ ${y.ar}`; cnt.fem++; } if (y && y.sa) o += ` ♀SA ${y.sa}`; if (y && y.t) o += ` ♀T ${y.t.join(' | ')}`;
      o += '\n';
    }
    if (i.f) o += ` f ${JSON.stringify(i.f)}\n`; if (i.sg1) o += ` sg1 ${i.sg1}\n`;
    if (i.pl) P[`${i.pl[0]} / ${i.pl[1]} = ${i.pl[2].join(' | ')}`] = (P[`${i.pl[0]} / ${i.pl[1]} = ${i.pl[2].join(' | ')}`] || '') + ' ' + n;
    if (i.v) V[i.v.slice(0, 4).join(' / ') + ' = ' + i.v[4].join(' | ')] = n;
  }
  o += 'cn ' + (d.cn || []).join(' | ') + '\n' + (d.px ? 'px ' + d.px.join(' , ') + '\n' : '');
  o += 'duo ' + JSON.stringify(d.duo) + '\n';
  o += 'img ' + fs.readFileSync(`/home/user/chk/${String(n).padStart(2, '0')}.txt`, 'utf8').split('-- ছবির লেখা\n')[1].split('-- rest')[0].trim().split('\n').join(' ; ') + '\n';
  fs.writeFileSync(O + String(n).padStart(2, '0') + '.txt', o);
  for (const g of Object.values(d.gloss)) { const k = g.join(' = '); G[k] = (G[k] || '') + ' ' + n; }
}
fs.writeFileSync(O + 'verbs.txt', Object.keys(V).join('\n') + '\n--\n' + Object.keys(VA).join('\n'));
fs.writeFileSync(O + 'plurals.txt', Object.entries(P).map(x => x.join('  #')).join('\n'));
fs.writeFileSync(O + 'gloss.txt', Object.entries(G).map(x => x.join('  #')).join('\n'));
console.log(cnt, Object.keys(V).length, Object.keys(P).length, Object.keys(G).length);

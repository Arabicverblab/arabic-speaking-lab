/* node lines.js 4,5 : পাঠের সব লাইন, ছবি আঁকার জন্য */
const fs = require('fs'), R = '/mnt/project-files/speaking-lab/data/', LI = [];
for (let n = 0; n < 45; n++) { const d = JSON.parse(fs.readFileSync(R + `item-${n}.json`)); if (/^পাঠ/.test(d.pre[0][1])) LI.push(n); }
const ar = x => /[\u0621-\u064a]/.test(x) && !/^[٠-٩]+$/.test(x);
for (const n of process.argv[2].split(',')) {
  const J = JSON.parse(fs.readFileSync(R + `item-${LI[n - 1]}.json`)), S = k => J.secs.find(s => s.ar === k), T = k => S(k).b.filter(b => b[0] === 't').flatMap(b => b[1].slice(b[2] ? 1 : 0));
  console.log('\n#', n, J.pre[0][1]);
  T('أَتَعَرَّفُ').forEach((r, i) => console.log('k' + i, r.join('|')));
  let d = 0; T('أَفْعَلُ وَأَقُولُ').forEach(r => { const k = r.findIndex(ar); if (k >= 0 && r[k] !== 'أَفْعَلُ') console.log('d' + d++, r.slice(k).join('|')); });
  [['q', 'أَسْأَلُ وَأُجِيبُ'], ['c', 'الْأَمْرُ وَالنَّهْيُ'], ['r', 'الطَّلَبُ وَالِاسْتِجَابَةُ']].forEach(([c, k]) => T(k).forEach((r, i) => console.log(c + i, r.join('|'))));
  console.log('~', S('الْحِوَارُ').b.filter(b => b[0] === 'p').map(b => b[1]).join(' '));
  S('الْحِوَارُ').b.filter(b => b[0] === 't').flatMap(b => b[1]).forEach((r, i) => console.log('g' + i, r.join('|')));
  const p = S('أَقْرَأُ').b.find(b => b[0] === 'pass'); const s = p[2].join(' ').match(/[^.؟!]+[.؟!]+[»"]*/g);
  s.forEach((x, i) => console.log('p' + i, x.trim()));
  console.log('NOUNS', J.secs.find(s => s.ar === 'جَدْوَلُ الْمُفْرَدَاتِ وَالْأَفْعَالِ').b.filter(b => b[0] === 't' && b[1][0][0] === 'الْمُفْرَدُ').flatMap(b => b[1].slice(1)).map(x => x[0]).join(' '));
}

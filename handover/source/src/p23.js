/* পাঠ ২৩ : মসজিদে নামাজ */
const M = d => PX('me', Object.assign({ x: 62, y: 172, k: 1 }, d));
const hd1 = w => [headOf(w, 0, 42, .52), 34];
const tapI = [tapW(0, 16, .3, 0), 34];
const TX = (t, w, s = 19) => [T(t, 0, 7, s, '#00695C'), w];
const qad = 'قَدْ قَامَتِ الصَّلَاةُ', akb = 'اللَّهُ أَكْبَرُ';
const night = (...s) => strt({ t: 'night', road: 0, far: 0 }, ...s);
const wav = (x, y, k = 1, s = 1) => at(x, y, W(`M${6 * s} -12q${8 * s} 12 0 24M${16 * s} -20q${13 * s} 20 0 40M${27 * s} -28q${18 * s} 28 0 56`, '#E53935', 4.4), k);
const azn = (x, y, k, d = {}) => PX('bilal', Object.assign({ x, y, k, f: 'talk', L: [x - 22 * k, y - 88 * k], R: [x + 22 * k, y - 88 * k] }, d));
const mic = (x, y, k) => at(x, y, W('M0 0V-74', '#546E7A', 4) + E(0, 0, 14, 4, '#546E7A') + E(-6, -80, 7, 10, '#37474F'), k);
const seqS = (x, y, k, w) => poseS('stand', x, y, k, w) + poseS('ruku', x + 44 * k, y, k, w) + poseS('sujud', x + 150 * k, y, k, w);
const pray5 = (i, n) => s0('sky', skyP(i, 0, 0, 240, 112), at(38, 114, O.mosque(), .46), R(0, 112, 240, 68, 0, i === 4 ? '#2E7D32' : '#66BB6A'), Array.from({ length: n }, (_, j) => at(240 - 12 - (j + .5) * (n > 3 ? 44 : 50), 150, R(-22, -26, 44, 50, 7, '#fff') + poseS('ruku', -13, 20, .42, 'ahmad'), 1)).join(''), T(ard(n), 28, 164, 48, '#fff'));
const S = {
  k0: () => strt({ road: 0, far: 0 }, o('mosque', 84, 136, 1.12), minr(192, 140, .86), arrow(228, 40, 208, 56, 0)),
  k1: () => sc('yel', pp(azn(92, 176, 1.12)), mic(134, 170, 1), wav(168, 66, 1.2), minr(28, 164, .8)),
  k2: () => masS(mihr(206, 118, .8), poseS('stand', 128, 168, .72, 'umar'), poseS('stand', 156, 168, .72, 'jar'), poseS('stand', 184, 168, .76, 'imam'), pp(PX('bilal', { x: 44, y: 176, k: .92, f: 'talk', look: [1, 0], R: [66, 98] })), bub(58, 6, 122, 40, 56, 66, T(qad, 0, 8, 23, '#00695C'))),
  k3: () => masS(mihr(170, 128, 1.0), pp(PX('imam', { x: 78, y: 174, k: 1.12, f: 'laugh', look: [1, 0] })), n1(78, 22, '١'), n1(214, 22, '٢')),
  k4: () => masS(minb(116, 150, 1.1), pp(PX('imam', { x: 104, y: 98, k: .72, f: 'talk', look: [1, 0], R: [134, 60] })), dayN(204, 40, .74, 'الْجُمُعَة', '#43A047'), [186, 212].map((x, i) => poseS('sit', x, 174, .5, ['umar', 'ahmad'][i])).join('')),
  k5: () => s0('yel', R(0, 118, 240, 62, 0, '#66BB6A'), poseS('stand', 52, 168, 1.1, 'ahmad'), arrow(84, 92, 150, 92, 0), at(196, 134, R(-26, -56, 52, 56, 1, '#263238') + R(-26, -44, 52, 8, 0, '#FFD54F') + R(4, -28, 14, 28, 0, '#FFD54F'), 1.1), star(196, 54, 9)),
  k6: () => masS(mihr(120, 104, .62), rowF(['jar', 'umar', 'ahmad', 'khal', 'cousin'], 36, 166, .74, 42), W('M8 172H232', '#E53935', 5), n1(222, 28, '١')),
  k7: () => masS(rowF(isF() ? ['gma', 'umar', 'ahmad', 'mom', 'cousin', 'woman'] : ['gpa', 'umar', 'ahmad', 'khal', 'cousin', 'jar'], 30, 112, .56, 36), rowF(['driver', 'yusuf', 'dad', 'man', 'seller', 'guard'], 30, 146, .56, 36, {}), pp(PX('imam', { x: 120, y: 178, k: .6, L: [124, 150], R: [116, 150], look: [0, .8] }))),
  k8: () => wrap('mint', pan(2) + seqS(24, 122, .44, 'ahmad') + W('M16 136H108', '#43A047', 4) + P('M112 136l-10 -6v12z', '#43A047') + poseS('sujud', 166, 140, .92, 'ahmad')),
  k9: () => s0('blue', SUN5.map((_, i) => skyP(i, 8 + i * 46, 10, 40, 44) + poseS('ruku', 20 + i * 46, 84, .34, 'ahmad')).join(''), ['gma', 'driver', 'mom', 'dad', 'maryam', 'ahmad', 'gpa'].map((w, i) => pp(PX(w, { x: 26 + i * 31, y: 176, k: .62 }))).join('')),
  k10: () => night(o('mosque', 74, 136, .96), clk(178, 66, 36, 8, 0), poseS('stand', 176, 174, .5, 'ahmad'), poseS('stand', 200, 174, .5, 'umar')),
  k11: () => pray5(0, 2), k12: () => pray5(1, 4), k13: () => pray5(2, 4), k14: () => pray5(3, 3), k15: () => pray5(4, 4),
  d0: () => sc('blue', winS('day', 12, 12, 74, 64), minr(62, 78, .44), wav(74, 36, .5), pp(M({ x: 158, y: 176, k: 1.12, f: 'talk', look: [-1, -.4], L: [130, 96] })), bub(152, 4, 84, 40, 160, 60, T(akb, 0, 8, 24, '#00695C'))),
  d1: () => wrap('mint', pan(2) + clp(5, 36, 113, 136, tapW(48, 100, .6, 50, 9) + hndB(48, 170, .62, 10)) + clp(123, 36, 113, 136, R(123, 36, 113, 136, 0, '#E3F2FD') + R(123, 142, 113, 30, 0, '#D7CCC8') + o('mosque', 206, 142, .62) + pp(M({ x: 148, y: 168, k: .72, walk: 1, look: [1, 0] })) + arrow(162, 74, 186, 74, 0))),
  d2: () => strt({ road: 0, far: 0 }, o('mosque', 184, 136, 1.0), pp(M({ x: 70, y: 176, k: 1.04, look: [1, .4], R: [104, 112] })), o('phone', 108, 126, .4), at(108, 60, C(0, 0, 18, '#fff', 'stroke="#E53935" stroke-width="4"') + W('M0 -10V1M-7 -6A9.5 9.5 0 1 0 7 -6', '#E53935', 4), 1)),
  d3: () => s0('yel', R(140, 0, 100, 150, 0, '#26A69A') + P('M160 150V60Q160 22 196 10Q232 22 232 60V150z', '#FFFDF3', '#C8A24A', 3) + R(162, 128, 68, 22, 0, '#43A047'), R(0, 150, 240, 30, 0, '#D7CCC8'), pp(M({ x: 104, y: 172, k: 1.1, f: 'talk', look: [1, 0], barefoot: 1 })), W('M108 138L146 150', isF() ? '#7E57C2' : '#37474F', 12) + E(156, 153, 14, 6, SK, `stroke="${SKO}" stroke-width="1.6"`), arrow(128, 168, 160, 168, 0), bub(8, 6, 116, 50, 92, 66, T('افْتَحْ لِي', 0, -4, 21, '#00695C') + T('أَبْوَابَ رَحْمَتِكَ', 0, 17, 19, '#00695C'))),
  d4: () => masS(mihr(214, 118, .66), seqS(22, 100, .5, 'me'), n1(134, 56, '١'), seqS(22, 164, .5, 'me'), n1(134, 124, '٢'), poseS('sit', 190, 170, .68, 'me'), rgB(190, 146, 30).replace('#E53935', '#90A4AE')),
  d5: () => masS(mihr(206, 118, .72), poseS('sit', 86, 172, 1.3, 'me'), o('stand', 134, 172, .5), at(134, 146, open0(), 1), clk(40, 42, 24, 8, 10)),
  d6: () => masS(mihr(120, 92, .56), rowF(['jar', 'umar'], 40, 168, .82, 46), pp(M({ x: 132, y: 168, k: .82, look: [1, .3], f: 'laugh' })), rowF(['khal', 'cousin'], 178, 168, .82, 42), W('M8 173H232', '#E53935', 5)),
  d7: () => masS(mihr(204, 126, .84), poseS('takbir', 78, 172, 1.3, 'me'), arrow(126, 118, 164, 118, 0), bub(100, 8, 86, 40, 100, 60, T(akb, 0, 8, 24, '#00695C'))),
  d8: () => masS(mihr(214, 118, .66), poseS('stand', 174, 168, .96, 'imam'), wavL(150, 82), poseS('stand', 66, 172, 1.12, 'me'), heart(66, 128, 12), at(30, 66, earI, 1.2)),
  d9: () => masS(poseS('ruku', 84, 172, 1.5, 'me'), W('M74 88H160', '#E53935', 4, 'stroke-dasharray="7 5"'), clk(212, 44, 20, 12, 5), at(212, 82, ok(0, 0, 11), 1)),
  d10: () => masS(poseS('stand', 34, 168, .96, 'me'), arrow(62, 70, 62, 48, 0), poseS('sujud', 134, 170, 1.3, 'me'), rgB(202, 160, 17), arrow(226, 116, 212, 138, 0)),
  d11: () => wrap('mint', pan(2) + clp(5, 36, 113, 136, pp(M({ x: 62, y: 178, k: 1.1, look: [1.6, 0] })) + arrow(76, 58, 104, 58, 0) + arrow(48, 58, 20, 58, 0) + W('M18 150L106 48', '#E53935', 6)) + clp(123, 36, 113, 136, poseS('ruku', 140, 160, .72, 'me') + poseS('stand', 214, 160, .8, 'imam') + W('M136 160L196 84', '#E53935', 6))),
  d12: () => masS(mihr(210, 118, .7), poseS('tash', 92, 174, 1.5, 'me'), rgB(136, 134, 15)),
  d13: () => wrap('yel', pan(2) + pp(M({ x: 62, y: 178, k: 1.16, look: [-2.4, 0], f: 'talk' })) + arrow(44, 58, 16, 58, 0) + pp(M({ x: 180, y: 178, k: 1.16, look: [2.4, 0], f: 'talk' })) + arrow(198, 58, 226, 58, 0)),

  q0a: () => duo('lil', { w: 'umar', say: [[azI(), 40], prI(8), 'clock', '?'], R: [98, 104] }, { w: 'ahmad' }),
  q0b: () => s0('lil', clk(76, 96, 50, 8, 10), P('M76 96V54A42 42 0 0 1 112.4 75z', 'rgba(229,57,53,.4)'), T('١٠', 76, 172, 30, '#E65100'), arrow(180, 60, 142, 60, 0), pp(azn(190, 176, .84))),
  q1a: () => duo('blue', { w: 'hamza', say: [psI('ruku'), '#١٢٣', [o('sun', 0, 14, .3), 32], '?'], R: [90, 118] }, { w: 'ahmad' }),
  q1b: () => s0('blue', SUN5.map((_, i) => skyP(i, 6 + i * 46.4, 26, 42, 60) + at(27 + i * 46.4, 104, C(0, 0, 13, '#FB8C00') + T(ard(i + 1), 0, 7, 19, '#fff'), 1)).join(''), T('٥', 120, 170, 52, '#E65100')),
  q2a: () => duo('pch', { w: 'hamza', say: [[skyP(3, -17, -15, 34, 30), 40], psI('ruku'), '#١٢٣', '?'], R: [90, 118] }, { w: 'ahmad' }),
  q2b: () => s0('pch', [0, 1, 2].map(i => at(46 + i * 74, 92, R(-34, -42, 68, 84, 9, '#fff') + poseS('ruku', -19, 24, .66, 'ahmad'), 1) + n1(46 + i * 74, 34, '١٢٣'[i])).join('')),
  q3a: () => masS(pp(PX('umar', { x: 52, y: 174, k: .96, f: 'talk', look: [1, 0], R: [88, 104] })), pp(PX('ahmad', { x: 186, y: 174, k: .94, look: [-1, 0] })), bubI(64, 64, [[at(0, 15, R(-13, -28, 26, 28, 1, '#263238') + R(-13, -22, 26, 4, 0, '#FFD54F'), 1), 32], [pinM(0, 14, .8), 26], '?'], 1)),
  q3b: () => masS(mihr(200, 128, .94), pp(PX('ahmad', { x: 72, y: 176, k: 1.06, f: 'talk', look: [1, 0], R: [118, 96] })), arrow(126, 88, 160, 88, 0)),
  q4a: () => duo('mint', { w: 'ahmad', say: [hd1('imam'), [mihr(0, 16, .27), 28], '?'], R: [98, 104] }, { w: 'umar' }),
  q4b: () => masS(mihr(66, 122, .8), pp(PX('imam', { x: 92, y: 174, k: 1.04, f: 'laugh', look: [1, 0], R: [134, 120] })), pp(PX('umar', { x: 172, y: 174, k: .9, f: 'laugh', look: [-1, 0], L: [142, 122] })), heart(134, 64, 13)),
  q5a: () => duo('yel', { w: 'ahmad', say: [psI('ruku', 'umar'), nTok(1), 'y', '?'], R: [98, 104] }, { w: 'umar' }),
  q5b: () => s0('yel', [0, 1, 2, 3].map(i => at(34 + i * 57, 72, R(-26, -34, 52, 68, 8, i ? '#fff' : '#FFCDD2') + (i ? poseS('ruku', -15, 22, .52, 'umar') : `<g opacity=".35">${poseS('ruku', -15, 22, .52, 'umar')}</g>` + W('M-20 -26L20 26M20 -26L-20 26', '#E53935', 5)), 1) + n1(34 + i * 57, 124, '١٢٣٤'[i])).join(''), headOf('umar', 120, 190, .5)),
  q6a: () => duo('blue', { w: 'hamza', say: ['?', '>', psI('takbir', 'hamza')], R: [90, 118] }, { w: 'ahmad' }),
  q6b: () => duo('blue', { w: 'hamza' }, { w: 'ahmad', say: [hwI, '!', '>', psI('takbir', 'hamza')], L: [146, 104] }),
  q7a: () => duo('pch', { w: 'umar', say: [[o('home', 0, 15, .32), 40], '?', mosI()], R: [98, 104] }, { w: 'ahmad' }),
  q7b: () => isF() ? s0('yel', R(0, 118, 240, 62, 0, '#D7B98E'), winS('dawn', 34, 24), [[78, 'mom'], [156, 'ahmad']].map(([x, w]) => P(`M${x - 34} 176L${x - 26} 146H${x + 26}L${x + 34} 176z`, '#2E7D32', '#C8A24A', 2)).join(''), rowF(['mom', 'ahmad'], 78, 170, 1.05, 78)) : masS(mihr(214, 118, .66), poseS('stand', 176, 168, .92, 'imam'), poseS('stand', 128, 170, .82, 'jar'), poseS('stand', 96, 170, .82, 'ahmad'), poseS('stand', 64, 170, .82, 'umar'), poseS('stand', 32, 170, .82, 'khal'), arrow(96, 62, 96, 82, 0)),
  q8a: () => duo('mint', { w: 'hamza', say: [psI('ruku'), 'dots', '?'], R: [90, 118] }, { w: 'ahmad' }),
  q8b: () => s0('mint', R(0, 140, 240, 40, 0, '#66BB6A'), poseS('ruku', 52, 170, 1.34, 'ahmad'), bub(92, 8, 142, 44, 132, 74, T('سُبْحَانَ رَبِّيَ الْعَظِيمِ', 0, 8, 22, '#00695C'))),
  q9a: () => duo('lil', { w: 'hamza', say: [psI('sujud'), 'dots', '?'], R: [90, 118] }, { w: 'ahmad' }),
  q9b: () => s0('lil', R(0, 140, 240, 40, 0, '#66BB6A'), poseS('sujud', 82, 172, 1.4, 'ahmad'), bub(92, 8, 142, 44, 146, 124, T('سُبْحَانَ رَبِّيَ الْأَعْلَى', 0, 8, 22, '#00695C'))),

  c0a: () => cm('ok', poseS('takbir', 160, 172, 1.14, 'yusuf') + heart(160, 126, 12)),
  c0b: () => cm('no', pp(PX('yusuf', { x: 168, y: 170, k: .98, look: [2.4, 0] })) + arrow(190, 76, 212, 76, 0) + arrow(146, 76, 124, 76, 0), { by: 108 }),
  c1a: () => cm('ok', poseS('ruku', 112, 116, .66, 'yusuf') + poseS('sujud', 164, 170, .86, 'yusuf') + clk(206, 74, 18, 12, 5)),
  c1b: () => cm('no', poseS('ruku', 140, 100, .52, 'yusuf') + poseS('sujud', 160, 146, .6, 'yusuf') + speed(112, 84, .7) + speed(112, 124, .7), { by: 108 }),
  c2a: () => cm('ok', rowF(['umar', 'yusuf', 'cousin', 'jar'], 100, 166, .66, 40) + W('M80 172H238', '#43A047', 5) + ok(160, 60, 11)),
  c2b: () => cm('no', poseS('ruku', 128, 148, .66, 'yusuf') + poseS('stand', 198, 148, .74, 'imam'), { by: 106 }),
  c3a: () => cm('ok', o('mosque', 196, 150, .74) + pp(PX('yusuf', { x: 118, y: 172, k: .86, walk: 1, look: [1, 0] })) + arrow(134, 60, 160, 60, 0)),
  c3b: () => cm('no', o('mosque', 196, 142, .5) + `<g transform="rotate(12 146 156)">${pp(PX('yusuf', { x: 146, y: 156, k: .74, walk: 1.5, look: [1, 0], L: [128, 108], R: [172, 106] }))}</g>` + speed(110, 108, .8), { by: 108 }),
  c4a: () => cm('ok', o('phone', 176, 160, 1.0) + at(176, 106, C(0, 0, 17, '#fff', 'stroke="#E53935" stroke-width="4"') + W('M0 -10V1M-7 -6A9.5 9.5 0 1 0 7 -6', '#E53935', 4), 1)),
  c4b: () => cm('no', mihr(200, 150, .5) + pp(PX('yusuf', { x: 156, y: 164, k: .86, f: 'laugh', look: [1, 0] })) + wav(174, 94, .7), { by: 108 }),

  r0a: () => duo('blue', { w: 'ahmad', say: [[o('shoes', 0, 12, .3), 40], [pinM(0, 14, .8), 26], '?'], R: [98, 116] }, { w: 'amin' }, { over: o('shoes', 112, 132, .38) }),
  r0b: () => sc('blue', opn(212, 172, .86, '', '#B3E5FC'), R(96, 82, 62, 5, 1, '#8D6E63') + R(96, 116, 62, 5, 1, '#8D6E63') + R(96, 150, 62, 5, 1, '#8D6E63') + W('M97 72V172M157 72V172', '#6D4C41', 5), o('shoes', 126, 82, .28), o('brownshoes', 126, 150, .28), arrow(126, 92, 126, 110, 0), pp(PX('amin', { x: 48, y: 174, k: .96, f: 'talk', look: [1, 0], R: [86, 100] }))),
  r1a: () => masS(mihr(120, 86, .5), rowF(['jar', 'umar'], 30, 168, .84, 42), rowF(['khal'], 160, 168, .84, 40), pp(PX('ahmad', { x: 214, y: 168, k: .84, look: [-1, 0] })), W('M94 166V104M134 166V104M94 166H134', '#E53935', 3.4, 'stroke-dasharray="6 5"'), arrow(134, 70, 104, 70, .3), bubI(74, 88, ['palm', 'down'], 1)),
  r1b: () => duo('mint', { w: 'umar', f: 'laugh' }, { w: 'ahmad', f: 'laugh', say: ['y', duaI, 'h'], L: [146, 112] }),
  r2a: () => duo('pch', { w: 'umar', say: [[o('phone', 0, 14, .3), 26], [C(0, 0, 12, '#fff', 'stroke="#E53935" stroke-width="3"') + W('M0 -7V1M-5 -4A6.4 6.4 0 1 0 5 -4', '#E53935', 3), 30], 'palm'], R: [98, 100] }, { w: 'ahmad', R: [206, 116] }, { over: o('phone', 208, 128, .3) + wav(216, 98, .3) }),
  r2b: () => duo('pch', { w: 'umar' }, { w: 'ahmad', f: 'worry', say: ['sorry', 'mind'], L: [158, 116] }, { over: o('phone', 154, 132, .32) }),
  r3a: () => duo('lil', { w: 'umar', say: [psI('ruku', 'umar'), '>', 'clock', 'palm'], R: [98, 100] }, { w: 'ahmad' }),
  r3b: () => duo('lil', { w: 'umar' }, { w: 'ahmad', f: 'laugh', say: ['clock', hd1('ahmad'), [R(-10, -15, 20, 30, 1, '#8D6E63') + C(5, 2, 2, '#FFD54F'), 26]], L: [146, 104] }),
  r4a: () => duo('yel', { w: 'ahmad', say: [duaI, '>', hd1('ahmad'), 'palm'], R: [98, 100] }, { w: 'gpa' }),
  r4b: () => duo('yel', { w: 'ahmad', f: 'laugh' }, { w: 'gpa', f: 'laugh', say: [duaI, 's', 's'], L: [152, 92], R: [206, 92] }),
};
function azI() { return at(0, 15, headOf('bilal', -6, 26, .5) + wav(6, -14, .42), 1); }
function open0() { return obk(0, -6, .34, '#43A047'); }
function wavL(x, y) { return wav(x, y, .8, -1); }
/* কথোপকথন: রাতে মসজিদের পথে, উমার বাঁয়ে, আহমাদ ডানে */
const G = (A, B, x = {}) => night(o('mosque', 120, 134, x.mk || .8), pp(PX('umar', { x: 46, y: 174, k: .94, look: [1, 0], f: A.f || (A.say ? 'talk' : ''), R: A.R || (A.say ? [82, 104] : undefined) })), pp(PX('ahmad', { x: 194, y: 174, k: .94, look: [-1, 0], f: B.f || (B.say ? 'talk' : ''), L: B.L || (B.say ? [158, 104] : undefined) })), x.it || '', A.say ? bubI(60, 70, A.say, 1) : '', B.say ? bubI(180, 70, B.say, -1) : '');
const s1I = w => [poseS('stand', -2, 16, .33, w), 26];
Object.assign(S, {
  g0: () => G({ say: ['wave', '!', 'go', '>', mosI(), '?'] }, {}),
  g1: () => G({}, { say: ['wave', 'y', '!', [azI(), 40], prI(8)] }),
  g2: () => G({ f: 'worry', say: ['go', '!', hwX, '>', hwI] }, {}),
  g3: () => G({}, { f: 'laugh', say: ['thumb', tapI, '>', mosI(), 'clock'] }),
  g4: () => G({}, { say: ['y', psI('ruku', 'umar'), nTok(1), '?'] }, { it: prB() }),
  g5: () => G({ f: 'worry', say: ['n', nTok(1), '!', psI('ruku', 'imam'), '>', [headOf('umar', 0, 42, .5), 32]] }, {}, { it: prB() }),
  g6: () => G({}, { say: [[headOf('imam', 0, 42, .52), 34], 'wave', '>', '?'] }, { it: prB() }),
  g7: () => G({ f: 'laugh', say: ['up', s1I('umar'), psI('ruku', 'umar'), [poseS('sujud', -4, 14, .32, 'umar'), 42]] }, {}, { it: prB() }),
  g8: () => G({}, { f: 'laugh', say: ['s', '!', 'eye', [speed(-24, -8, .42) + pp(PX('umar', { x: 4, y: 16, k: .33, walk: 1.5, look: [1, 0] })), 46], '!'] }, { it: prB() }),
  g9: () => G({ f: 'worry', say: ['y', [speed(-24, -8, .42) + pp(PX('umar', { x: 4, y: 16, k: .33, walk: 1.5, look: [1, 0] })), 46], '>', psI('ruku', 'imam')] }, {}, { it: prB() }),
  g10: () => G({}, { say: [hd1('gpa'), '!', [pp(PX('ahmad', { x: 0, y: 16, k: .33, walk: 1, look: [1, 0] })), 26], '>', mosI(), 'y'] }, { it: prB() }),
  g11: () => G({ f: 'laugh', say: ['y', duaI, '!', psI('ruku', 'umar'), 'clock'] }, {}, { it: prB() }),
  g12: () => night(pp(PX('ahmad', { x: 200, y: 174, k: .94, f: 'talk', look: [-1, 0], L: [164, 104] })), pp(PX('umar', { x: 40, y: 174, k: .94, look: [1, 0] })), bub(26, 4, 192, 72, 186, 82, poseS('ruku', -78, 26, .56, 'man') + clkS(-12, 16) + poseS('sujud', 34, 26, .58, 'man') + ok(82, -20, 9))),
  g13: () => G({ f: 'laugh', say: [prI(5), '>', [obk(0, -6, .3, '#43A047'), 40], hd1('imam'), 'y', '?'] }, {}, { it: prB() }),
  g14: () => G({}, { f: 'laugh', say: ['y', prI(5), 'wave'] }, { it: prB() }),
  p0: () => strt({ far: 0 }, minr(182, 116, .84), o('mosque', 134, 118, .6), pp(M({ x: 40, y: 134, k: .62, look: [1, -.3] })), gaze(52, 76, 160, 30)),
  p1: () => wrap('mint', pan(3) + at(42, 140, O.mosque(), .56) + W('M12 154H72', '#90A4AE', 3) + `<g opacity=".25">${at(120, 146, O.mosque(), .1)}</g>` + at(120, 104, broomI(), 1) + star(140, 66, 8) + star(100, 72, 6) + at(198, 104, shhI, 1.9)),
  p2: () => masS(mihr(70, 118, .84), minb(182, 146, .92)),
  p3: () => masS(R(16, 50, 118, 8, 2, '#8D6E63') + R(16, 94, 118, 8, 2, '#8D6E63'), [0, 1, 2, 3, 4].map(i => at(32 + i * 21, 50, O.quran(), .34)).join(''), [0, 1, 2, 3, 4, 5].map(i => R(24 + i * 17, 62, 13, 32, 1.5, ['#E53935', '#1E88E5', '#FFB300', '#7E57C2', '#26A69A', '#8D6E63'][i])).join(''), at(196, 122, W('M0 0V-44', '#78909C', 6) + E(0, 2, 22, 5, '#546E7A') + C(0, -64, 30, 'rgba(255,255,255,.6)', 'stroke="#546E7A" stroke-width="3.4"') + [0, 120, 240].map(a => `<g transform="translate(0 -64) rotate(${a})">${P('M0 0Q-13 -14 0 -26Q13 -14 0 0z', '#90CAF9', '#1E88E5', 1.6)}</g>`).join('') + C(0, -64, 5, '#37474F'), 1), T('٢٠', 196, 164, 30, '#fff')),
  p4: () => sc('yel', pp(PX('bilal', { x: 92, y: 178, k: 1.24, f: 'laugh', look: [1, 0] })), minr(190, 168, 1.0), star(150, 40, 10)),
  p5: () => wrap('blue', pan(3) + at(42, 128, O.bus(), .56) + headOf('bilal', 42, 122, .42) + T('٣٠', 42, 162, 28, '#E65100') + clp(83, 36, 74, 136, skyP(0, 83, 36, 74, 60) + R(83, 96, 74, 76, 0, '#43A047') + pp(PX('bilal', { x: 108, y: 166, k: .7, look: [1, .3], R: [130, 116] })) + o('broom', 138, 166, .66)) + clp(161, 36, 74, 136, pp(azn(192, 180, .82)) + wav(212, 100, .42))),
  p6: () => duo('mint', { w: 'me', say: [hd1('bilal'), [tired(), 34], '?'], R: [98, 104] }, { w: 'bilal' }),
  p7: () => wrap('pch', pan(2) + clp(5, 36, 113, 136, at(62, 124, O.bus(), .92) + arrow(40, 146, 84, 146, 0)) + clp(123, 36, 113, 136, at(192, 156, O.mosque(), .8) + pp(azn(148, 172, .66)) + wav(162, 110, .36)) + star(206, 58, 9)),
  p8: () => sc('pch', pp(PX('bilal', { x: 100, y: 178, k: 1.2, f: 'laugh', look: [1, 0], L: [58, 92], R: [142, 92] })), at(196, 70, tired() + W('M-17 -15L17 15', '#E53935', 5), 1.5), heart(190, 130, 14)),
  p9: () => strt({ road: 0, far: 0 }, o('mosque', 206, 136, .8), pp(PX('doctor', { x: 28, y: 174, k: .8, walk: 1, look: [1, 0] })), pp(PX('seller', { x: 68, y: 174, k: .8, walk: 1, look: [1, 0] })), pp(PX('cousin', { x: 108, y: 174, k: .8, walk: 1, look: [1, 0] })), pp(PX('guard', { x: 146, y: 174, k: .8, walk: 1, look: [1, 0] }))),
  p10: () => masS(rowF(['doctor', 'seller', 'cousin', 'guard'], 48, 170, 1.0, 48), W('M56 114H186', '#E53935', 4), W('M66 108l-8 6l8 6M176 108l8 6l-8 6', '#E53935', 4)),
  p11: () => wrap('mint', pan(3) + pp(PX('imam', { x: 42, y: 168, k: .8, f: 'talk', look: [1, 0], R: [66, 100] })) + clp(83, 36, 74, 136, rowF(['umar', 'jar', 'ahmad'], 98, 158, .56, 22) + W('M88 164H152', '#43A047', 5) + W('M96 74H144M103 67l-8 7l8 7M137 67l8 7l-8 7', '#E53935', 4)) + poseS('takbir', 194, 166, 1.0, 'imam')),
  p12: () => wrap('blue', pan(3) + poseS('stand', 28, 162, .8, 'ahmad') + mihr(64, 162, .34) + arrow(34, 60, 60, 60, 0) + poseS('ruku', 104, 162, .62, 'ahmad') + clk(120, 66, 14, 12, 5) + poseS('sujud', 190, 162, .72, 'ahmad') + clk(198, 66, 14, 12, 5)),
  p13: () => wrap('pch', pan(2) + pp(PX('ahmad', { x: 62, y: 178, k: 1.12, look: [0, .9], L: [68, 124], R: [56, 126] })) + heart(62, 150, 15) + pp(PX('ahmad', { x: 180, y: 178, k: 1.12, look: [2.4, 0], L: [186, 124], R: [174, 126] })) + W('M134 156L226 58', '#E53935', 6)),
  p14: () => masS(poseS('sit', 206, 170, .8, 'imam'), T('السَّلَامُ', 206, 78, 20, '#00695C'), poseS('sit', 160, 172, .66, 'jar'), poseS('stand', 84, 172, 1.0, 'umar'), arrow(114, 84, 114, 58, 0), at(38, 66, R(-24, -30, 48, 58, 7, '#fff') + poseS('ruku', -14, 20, .48, 'umar'), 1), plS(38, 112, 1.2, '#43A047')),
  p15: () => strt({ road: 0, far: 0 }, o('mosque', 164, 136, 1.1), pp(M({ x: 56, y: 174, k: 1.04, f: 'laugh', look: [1, 0], R: [80, 116] })), heart(56, 38, 15), heart(88, 58, 10)),
  p16: () => wrap('mint', pan(2) + clp(5, 36, 113, 136, pp(PX('imam', { x: 34, y: 168, k: .78, f: 'talk', look: [1, .4] })) + pp(M({ x: 92, y: 168, k: .76, look: [-1, .4] })) + obk(63, 150, .4, '#43A047')) + clp(123, 36, 113, 136, pp(PX('jar', { x: 206, y: 168, k: .72, f: 'laugh', look: [-1, 0], L: [184, 122] })) + pp(PX('khal', { x: 180, y: 160, k: .62, f: 'laugh' })) + pp(M({ x: 148, y: 168, k: .76, f: 'laugh', look: [1, 0], R: [176, 122] })))),
  p17: () => wrap('blue', pan(2) + rowF(['jar', 'umar'], 24, 158, .6, 26) + at(76, 158, W('M-10 0V-46M10 0V-46M-10 -46Q0 -64 10 -46', '#90A4AE', 3, 'stroke-dasharray="5 4"') + T('؟', 0, -20, 26, '#E53935'), 1) + rowF(['khal'], 102, 158, .6, 26) + nBadge(2, 98, 58, 11) + at(76, 58, dayN(0, 0, .5, 'يَوْم', '#8E24AA'), 1) + clp(123, 36, 113, 136, o('bed', 200, 168, .5) + pp(M({ x: 140, y: 168, k: .72, f: 'talk', look: [1, 0], R: [162, 116] })) + pp(PX('umar', { x: 158, y: 168, k: .72, look: [1, 0] })))),
  p18: () => wrap('lil', o('bed', 74, 168, 1.0) + headOf('bilal', 34, 172, .62) + minr(192, 170, 1.02) + at(222, 60, spkI(1), 1)),
  p19: () => wrap('mint', pan(2) + pp(PX('umar', { x: 56, y: 172, k: 1.0, f: 'talk', L: [34, 86], R: [78, 86] })) + wav(92, 84, .5) + clp(123, 36, 113, 136, R(123, 128, 113, 44, 0, '#43A047') + pp(M({ x: 164, y: 164, k: .92, look: [1, .5], R: [196, 116] })) + o('broom', 204, 166, .82))),
  p20: () => s0('yel', R(120, 0, 120, 150, 0, '#26A69A') + P('M138 150V56Q138 18 182 6Q226 18 226 56V150z', '#FFFDF3', '#C8A24A', 3), R(0, 150, 240, 30, 0, '#43A047'), star(150, 164, 6), star(206, 166, 6), pp(PX('bilal', { x: 90, y: 174, k: 1.12, f: 'laugh', look: [1, .4], R: [126, 96] })), drp(80, 92, .7), drp(100, 92, .7), heart(182, 74, 16)),
  x0: () => s0('pch', [0, 1, 2, 3].map(i => at(33 + i * 58, 92, R(-26, -36, 52, 72, 8, '#fff') + poseS('ruku', -15, 22, .52, 'ahmad'), 1) + n1(33 + i * 58, 38, '١٢٣٤'[i])).join('')),
  x1: () => s0('lil', clk(76, 96, 50, 8, 5), P('M76 96V54A42 42 0 0 1 97 59.6z', 'rgba(229,57,53,.4)'), T('٥', 76, 172, 30, '#E65100'), arrow(180, 60, 142, 60, 0), pp(azn(190, 176, .84))),
  x2: () => s0('yel', [0, 1, 2, 3].map(i => at(34 + i * 57, 72, R(-26, -34, 52, 68, 8, i ? '#fff' : '#C8E6C9') + poseS('ruku', -15, 22, .52, 'umar'), 1) + n1(34 + i * 57, 124, '١٢٣٤'[i])).join(''), ok(56, 42, 11), headOf('umar', 120, 190, .5)),
  x3: () => masS(mihr(66, 122, .8), pp(PX('amm', { x: 92, y: 174, k: 1.04, f: 'laugh', look: [1, 0], R: [134, 128] })), pp(PX('hamza', { x: 172, y: 174, k: 1.1, f: 'laugh', look: [-1, 0], L: [144, 128] })), heart(134, 64, 13)),
  x4: () => duo('blue', { w: 'ahmad', say: [[o('bag', 0, 15, .32), 36], [pinM(0, 14, .8), 26], '?'], R: [98, 116] }, { w: 'amin' }, { over: o('bag', 112, 140, .38) }),
  x5: () => duo('yel', { w: 'ahmad', say: [duaI, '>', hd1('ahmad'), 'palm'], R: [98, 100] }, { w: 'dad' }),
  x6: () => duo('lil', { w: 'umar', say: [[wbd(-17, -13, 34, 22, wln(-13, -7, 26, 2, '#3949AB', 8)), 44], '>', 'clock', 'palm'], R: [98, 100] }, { w: 'ahmad' }),
  x7: () => duo('pch', { w: 'hamza', say: [[skyP(0, -17, -15, 34, 30), 40], psI('ruku'), '#١٢٣', '?'], R: [90, 118] }, { w: 'ahmad' }),
});
function clkS(x, y) { return clk(x, y - 14, 13, 12, 5); }
function prB() { return ''; }
function broomI() { return at(0, 40, O.broom(), .8); }
function tired() { return headOf('bilal', 0, 42, .52) + drp(-13, -3, .9) + drp(13, 0, .8); }
return S;

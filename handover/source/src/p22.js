/* পাঠ ২২ : ওযু */
const M = d => PX('me', Object.assign({ x: 62, y: 172, k: 1 }, d));
const tapI = [tapW(0, 16, .3, 0), 34];
const BSM = 'بِسْمِ اللَّهِ';
const bsm = (x, y, s = 24, c = '#00695C') => T(BSM, x, y, s, c);
const bsI = [T(BSM, 0, 6, 18, '#00695C'), 66];
const P1 = s => clp(5, 36, 113, 136, s), P2 = s => clp(123, 36, 113, 136, s);
const mosB = (x, y, k) => o('mosque', x, y, k);
const fac2 = (w, x, y, k, d) => { const p = fcB(w, x, y, k, d); return p.b + nose(x, y + 2 * k, k) + (d && d.mid || '') + p.a; };
const washF = (bg, w, n, d = {}) => s0(bg, noA(w, 92, 94, 1.9, { f: 'sleep', mid: [[64, 76], [120, 78], [92, 60], [76, 122], [108, 122]].map(([a, b]) => drp(a, b, 1.2)).join('') }), armO(w, 92, 94, 1.9, [33, -52], [16, -72]), n ? drN(194, 74, n, n > 1 ? .9 : 1.5) : '');
const EAR = () => P('M-22 -8Q-26 -44 4 -46Q34 -44 28 -10Q24 6 14 16Q10 38 -4 38Q-18 36 -14 18z', SK, SKO, 2.6) + W('M-12 -8Q-14 -32 4 -33Q21 -32 17 -10Q13 0 5 6M-2 -12Q4 -22 10 -12Q8 0 0 8Q4 18 -4 24', '#C98B5A', 3);
const noA = (w, x, y, k, d = {}) => { const p = fcB(w, x, y, k, d); return p.b + nose(x, y + 2 * k, k) + (d.mid || ''); };
const noB = (w, x, y, k, d) => isGl(w) ? hbk(w, x, y + 84 * k, k) : noA(w, x, y, k, d);
const wipeH = (x, y, k, w = 'me', d = {}) => noB(w, x, y, k, d) + armO(w, x, y, k, [34, -72], [10, -103]) + arrow(x - 22, y - 32 * k, x + 22, y - 32 * k, -.25);
const earW = (x, y, k, w = 'me') => noB(w, x, y, k) + armO(w, x, y, k, [32, -58], [21, -80]) + drp(x - 27 * k, y + 14, 1) + drp(x + 27 * k, y + 14, 1);
const S = {
  k0: () => midS(R(30, 40, 180, 10, 4, '#78909C'), [58, 118, 178].map(x => tapW(x, 92, .56, 66, 8)).join(''), R(20, 128, 200, 12, 4, '#90A4AE'), [62, 122, 182].map(x => stlS(x, 174, .8)).join(''), at(30, 34, O.mosque(), .34)),
  k1: () => wrap('mint', pan(2) + tapW(58, 126, .84, 34, 9) + stlS(180, 142, 1.7) + drp(214, 90, 1.4) + drp(150, 84, 1.4)),
  k2: () => wrap('blue', pan(2) + P1(tapW(34, 92, .5, 60, 8) + hndB(44, 150, .5, 20) + o('pray', 90, 164, .56) + arrow(56, 62, 76, 74, 0)) + P2(armsUp0()) ),
  k3: () => wrap('yel', pan(2) + P1(armB(74, 150, .8) ) + hndB(180, 156, 1.0) + rgB(180, 122, 27)),
  k4: () => wrap('mint', pan(2) + `<g transform="translate(62 160)">${R(-20, -12, 40, 30, 4, SLV())}${dbl([rr(-26, -50, 52, 42, 16), rr(-22, -106, 14, 70, 7)])}${W('M-6 -46v16M6 -46v16M17 -44v14', '#C98B5A', 2.4)}</g>` + hndB(182, 160, 1.02) + arrow(214, 62, 204, 78, 0)),
  k5: () => wrap('pch', pan(2) + P1(fac2('me', 62, 98, 1.8, { f: 'talk' })) + rgB(62, 116, 19) + P2(fac2('me', 180, 98, 1.8, {})) + rgB(181, 104, 15)),
  k6: () => wrap('blue', pan(2) + P1(armB(76, 138, .82, { roll: 1 }) + W('M84 114L108 74', '#E53935', 4) ) + P2(armB(196, 138, .82, { roll: 1 })) + rgB(196, 138, 19)),
  k7: () => wrap('lil', pan(2) + P1(fac2('me', 62, 104, 1.7, {})) + rgB(62, 100, 45) + (isGl('me') ? at(178, 104, EAR(), 1) : P2(fac2('me', 172, 104, 1.7, {})) + rgB(203, 108, 14)) + arrow(222, 76, 210, 92, 0)),
  k8: () => wrap('mint', pan(2) + P1(footB(54, 160, .84) ) + P2(footB(168, 160, .84)) + rgB(165, 130, 15) + arrow(206, 84, 182, 118, 0)),
  k9: () => s0('pch', footB(118, 162, 1.24), rgB(84, 146, 27), arrow(30, 96, 58, 126, 0)),
  k10: () => wrap('yel', pan(2) + drN(61, 118, 1, 1.9) + drN(180, 114, 3, 1.18)),
  d0: () => wrap('mint', pan(2) + P1(R(5, 36, 113, 136, 0, '#E0F2F1') + tapW(88, 92, .46, 60, 8) + pp(M({ x: 42, y: 168, k: .86, walk: 1, look: [1, 0], barefoot: 1 })) + arrow(66, 60, 82, 60, 0)) + pp(M({ x: 160, y: 160, k: .92, barefoot: 1, look: [.6, .8], R: [196, 124] })) + o('shoes', 206, 164, .42) + arrow(206, 112, 206, 128, 0)),
  d1: () => s0('yel', armB(130, 138, 1.16, { roll: 1 }), hndB(66, 108, .6, 200, 0), arrow(116, 92, 74, 84, .2)),
  d2: () => wrap('lil', pan(2) + P1(fac2('me', 62, 104, 1.5, { f: 'sleep' })) + heart(62, 158, 22) + P2(fac2('me', 180, 128, 1.3, { f: 'talk' })) + bub(134, 42, 92, 38, 180, 96, bsm(0, 8, 24))),
  d3: () => wrap('blue', pan(2) + tapW(58, 114, .74, 60, 3.4) + ok(98, 56, 11) + tapW(174, 114, .74, 56, 28) + foam(184, 156, 1.2) + W('M136 52L226 160', '#E53935', 7)),
  d4: () => s0('mint', tapW(70, 74, .74, 44, 9), hndB(52, 160, .86, 16), hndB(112, 160, .86, -16), drp(76, 112, 1.2), drp(92, 98, 1), drp(60, 100, 1), drN(192, 92, 3, .94)),
  d5: () => s0('blue', fac2('me', 104, 100, 2.2, { f: 'wow', L: [62, 140], mid: E(104, 122, 15, 10, '#4FC3F7', 'stroke="#0288D1" stroke-width="2"') + C(74, 118, 9, '#FFB98A') + C(134, 118, 9, '#FFB98A') }), hndB(60, 176, .5, 30), W('M178 120A20 20 0 1 1 196 136', '#1E88E5', 6), P('M202 126L190 138L204 146z', '#1E88E5'), drp(196, 118, 1.4)),
  d6: () => wrap('mint', pan(2) + P1(fac2('me', 62, 96, 1.7, {})) + drp(62, 132, 1.6) + arrow(62, 146, 62, 110, 0) + P2(fac2('me', 180, 96, 1.7, { f: 'pain' })) + arrow(180, 110, 180, 146, 0) + [[162, 150], [200, 150], [170, 164], [192, 164]].map(([a, b]) => drp(a, b, 1.2)).join('')),
  d7: () => washF('pch', 'me', 3),
  d8: () => wrap('yel', pan(2) + armsU('me', 62, 164, 1.12, 'R', { look: [-1, 0] }) + armsU('me', 180, 164, 1.12, 'L', { look: [1, 0] })),
  d9: () => wrap('pch', pan(3) + clp(5, 36, 74, 136, tapW(36, 86, .44, 60, 9) + hndB(28, 158, .5, 12) + hndB(58, 158, .5, -12)) + clp(83, 36, 74, 136, wipeH(120, 118, 1.1)) + clp(161, 36, 74, 136, earW(198, 118, 1.1)) + drN(216, 60, 1, .7)),
  d10: () => wrap('blue', pan(2) + legsF(62, 160, 1.02, 'R') + legsF(180, 160, 1.02, 'L')),
  d11: () => wrap('mint', pan(3) + clp(5, 36, 74, 136, inter(39, 132, .6)) + clp(83, 36, 74, 136, toesT(120, 138, .9)) + clp(161, 36, 74, 136, footB(196, 160, .64)) + eye(192, 64) + rgB(178, 152, 15) + ok(222, 104, 9)),
  d12: () => wrap('lil', pan(2) + tapW(66, 160, .86, 0) + W('M26 74A26 20 0 0 1 72 66', '#E53935', 5) + P('M82 74L64 76L76 60z', '#E53935') + P2(fac2('me', 180, 104, 1.6, { f: 'laugh', R: [214, 112], mid: at(204, 124, O.hanky(), .4) }))),
  d13: () => sc('blue', pp(M({ x: 70, y: 176, k: 1.08, f: 'talk', look: [1, -.3] })), drp(48, 78, .8), drp(96, 92, .8), bub(96, 12, 140, 62, 84, 74, T('أَشْهَدُ أَنْ لَا إِلَهَ', 0, -4, 20, '#00695C') + T('إِلَّا اللَّهُ', 0, 20, 20, '#00695C')), tapW(206, 150, .4, 0)),

  q0a: () => duo('blue', { w: 'umar', say: [hd1('ahmad'), hwI, 'y', '?'], R: [98, 104] }, { w: 'ahmad' }),
  q0b: () => duo('blue', { w: 'umar' }, { w: 'ahmad', say: [hwX, '>', tapI], L: [142, 104] }),
  q1a: () => duo('yel', { w: 'ahmad', say: [tapI, [pinM(0, 14, .8), 26], '?'], R: [98, 104] }, { w: 'guard' }),
  q1b: () => strt({ road: 0, far: 0 }, R(150, 74, 66, 62, 2, '#B2DFDB', 'stroke="#00897B" stroke-width="2.4"') + tapW(200, 118, .3, 40, 8), mosB(98, 136, 1.1), rgB(190, 104, 34), R(120, 98, 22, 38, 2, '#6D4C41'), W('M40 164Q124 186 176 150', '#E53935', 5, 'stroke-dasharray="9 7"'), P('M184 142L180 160L168 148z', '#E53935')),
  q2a: () => duo('mint', { w: 'umar', say: [nTok(1), hwI, '?'], R: [98, 104] }, { w: 'ahmad' }),
  q2b: () => sc('mint', pp(PX('ahmad', { x: 120, y: 178, k: 1.1, f: 'talk' })), heart(120, 132, 13), n1(30, 34, '١'), heart(58, 34, 17), arrow(84, 34, 108, 34, 0), n1(134, 34, '٢'), at(190, 36, R(-40, -20, 80, 38, 8, '#fff', 'stroke="#90A4AE" stroke-width="2"') + bsm(0, 7, 23), 1)),
  q3a: () => duo('pch', { w: 'hamza', say: [fwI('ahmad'), '#١٢٣', '?'], R: [90, 118] }, { w: 'ahmad' }),
  q3b: () => s0('pch', headOf('ahmad', 48, 142, .86) + drp(28, 84, 1) + drp(68, 86, 1), drN(156, 104, 3, 1.5)),
  q4a: () => duo('lil', { w: 'hamza', say: [fwI('ahmad'), '>', '?'], R: [90, 118] }, { w: 'ahmad' }),
  q4b: () => s0('lil', armsU('ahmad', 120, 184, 1.66, 'RL', { f: 'laugh' })),
  q5a: () => duo('yel', { w: 'hamza', say: [wpI(), '#١٢٣', '?'], R: [90, 118] }, { w: 'ahmad' }),
  q5b: () => s0('yel', wipeH(78, 108, 1.5, 'ahmad'), drN(190, 108, 1, 2.1)),
  q6a: () => duo('blue', { w: 'umar', say: [whoI, '>', hwI, '?'], R: [98, 104] }, { w: 'ahmad' }),
  q6b: () => midS(tapW(118, 92, .5, 66, 8), R(86, 126, 64, 10, 3, '#90A4AE'), pp(PX('gpa', { x: 58, y: 174, k: .94, f: 'talk', look: [1, .3], R: [104, 108] })), pp(PX('ahmad', { x: 182, y: 174, k: .84, f: 'laugh', look: [-1, .2], L: [134, 112] })), bub(96, 4, 64, 34, 76, 56, duaI)),
  q7a: () => duo('mint', { w: 'gpa', say: [hwI, 'mind', '?'], R: [98, 104] }, { w: 'ahmad' }),
  q7b: () => s0('mint', toesT(112, 126, 1.36, { dry: 1 }), [[93, 64], [114, 70], [133, 78], [149, 88]].map(([a, b]) => W(`M${a - 5} ${b - 5}l10 10M${a + 5} ${b - 5}l-10 10`, '#E53935', 3.6)).join(''), at(200, 60, drp(0, 6, 2) + W('M-18 -20L18 12', '#E53935', 5), 1), headOf('ahmad', 204, 178, .6)),
  q8a: () => duo('pink', { w: 'umar', say: [fwI('ahmad'), [o('hanky', 0, 14, .32), 32], '?'], R: [98, 104] }, { w: 'ahmad' }),
  q8b: () => s0('pink', fac2('ahmad', 70, 108, 1.5, { f: 'laugh', R: [102, 116], mid: at(94, 130, O.hanky(), .38) }), at(180, 90, R(-46, -48, 92, 92, 6, '#fff', 'stroke="#546E7A" stroke-width="2.6"') + R(-46, -48, 92, 18, 6, '#E53935') + [0, 1, 2].map(j => [0, 1, 2].map(i => { const v = [1, 0, 0, 0, 1, 0, 1, 0, 0][j * 3 + i], a = -28 + i * 28, b = -14 + j * 23; return v ? W(`M${a - 6} ${b}l4 5l8 -10`, '#43A047', 4) : W(`M${a - 5} ${b}h10`, '#B0BEC5', 3.4); }).join('')).join(''))),
  q9a: () => duo('yel', { w: 'umar', say: [hd1('gpa'), hwI, '>', '?'], R: [98, 104] }, { w: 'ahmad' }),
  q9b: () => sc('yel', pp(PX('gpa', { x: 66, y: 176, k: 1.04, f: 'talk', look: [1, 0] })), drp(42, 96, .8), drp(92, 110, .8), bub(96, 12, 140, 62, 84, 74, T('أَشْهَدُ أَنْ لَا إِلَهَ', 0, -4, 20, '#00695C') + T('إِلَّا اللَّهُ', 0, 20, 20, '#00695C'))),

  c0a: () => cm('ok', at(110, 0, [[0, 60, headOf('yusuf', 0, 32, .42)], [50, 60, armB(2, 12, .24)], [0, 122, wpI()[0]], [50, 122, footB(0, 14, .27)]].map(([a, b, z]) => at(a + 16, b, R(-22, -24, 44, 48, 6, '#fff', 'stroke="#80CBC4" stroke-width="2"') + z + drp(13, 18, .7), 1)).join(''), 1) + ok(156, 158, 11) + '' ),
  c0b: () => cm('no', tapW(192, 100, .5, 60, 9) + pp(PX('yusuf', { x: 152, y: 156, k: .7, walk: 1, look: [1, 0], R: [184, 118] })) + speed(112, 100, .8), { by: 108 }),
  c1a: () => cm('ok', clp(104, 36, 62, 130, fac2('yusuf', 135, 88, 1.4, {}) + drp(135, 122, 1.2) + arrow(135, 136, 135, 102, 0)) + clp(170, 36, 62, 130, fac2('yusuf', 201, 88, 1.4, { f: 'pain' }) + arrow(201, 102, 201, 136, 0) + drp(190, 146, 1) + drp(212, 146, 1))),
  c1b: () => cm('no', tapW(160, 108, .74, 62, 24) + foam(166, 152, 1.1), { by: 108 }),
  c2a: () => cm('ok', inter(166, 134, .86)),
  c2b: () => cm('no', footB(160, 150, .8, { dry: 1 }), { by: 106 }),
  c3a: () => cm('ok', armsU('yusuf', 166, 172, 1.2, 'R', { look: [-1, 0] }) + n1(112, 70, '١') + n1(220, 70, '٢')),
  c3b: () => cm('no', wipeH(168, 122, 1.05, 'yusuf') + '', { by: 108 }),
  c4a: () => cm('ok', armB(176, 142, .74, { roll: 1, c: '#8BC34A' }) + arrow(166, 104, 132, 100, .2)),
  c4b: () => cm('no', at(168, 154, shirtC('#81D4FA'), .82) + [[150, 104], [178, 96], [186, 126], [156, 134], [168, 118]].map(([a, b]) => drp(a, b, 1.5)).join(''), { by: 108 }),

  r0a: () => duo('blue', { w: 'ahmad', say: [hwI, 'eye', 'palm'], R: [98, 100] }, { w: 'gpa' }),
  r0b: () => duo('blue', { w: 'ahmad' }, { w: 'gpa', f: 'laugh', say: [':)', 'eye', hd1('gpa')], L: [150, 104] }),
  r1a: () => duo('yel', { w: 'umar', say: [tapI, 'down', 'palm'], R: [98, 100] }, { w: 'ahmad' }, { over: tapW(126, 142, .34, 40, 6) }),
  r1b: () => duo('yel', { w: 'umar' }, { w: 'ahmad', f: 'worry', say: ['y', 'sorry'], L: [138, 116] }, { over: tapW(126, 142, .34, 0) }),
  r2a: () => duo('mint', { w: 'ahmad', say: [[o('hanky', 0, 14, .32), 32], 'palm'], R: [98, 100] }, { w: 'umar' }, { over: drp(44, 72, .8) + drp(78, 76, .8) }),
  r2b: () => duo('mint', { w: 'ahmad', f: 'laugh', R: [98, 116] }, { w: 'umar', f: 'laugh', say: [':)'], L: [146, 112] }, { over: at(122, 136, O.hanky(), .4) }),
  r3a: () => duo('pch', { w: 'umar', say: [[o('shoes', 0, 12, .3), 40], 'palm', 'clock'], R: [98, 116] }, { w: 'ahmad' }, { over: o('shoes', 112, 132, .4) }),
  r3b: () => duo('pch', { w: 'umar', f: 'laugh' }, { w: 'ahmad', f: 'laugh', say: ['y', 'thumb'], L: [150, 118], R: [190, 118] }, { over: o('shoes', 172, 134, .44) }),
  r4a: () => duo('lil', { w: 'umar', f: 'worry', say: [hwX, 'palm', 'clock'], R: [98, 100] }, { w: 'ahmad' }),
  r4b: () => duo('lil', { w: 'umar' }, { w: 'ahmad', f: 'laugh', say: ['thumb', hwI, 'clock'], L: [150, 104] }),
};
function wpI() { return [(isGl('ahmad') ? C(0, 0, 15, '#FFF3E0', 'stroke="#FFB74D" stroke-width="1.6"') + E(0, 1, 9.5, 11, '#4E342E') : headOf('ahmad', 0, 42, .52)) + hndB(-9, -2, .13, 30, 0) + hndB(9, -2, .13, -30, 0) + drp(0, -9, .7), 34]; }
function armsUp0() { return fac2('me', 180, 100, 1.5, { f: 'sleep' }) + heart(180, 156, 24) + star(150, 148, 7) + star(210, 148, 7); }
function hd1(w) { return [headOf(w, 0, 42, .52), 34]; }
/* কথোপকথন: ওযুখানায় দাদা বাঁয়ে, আহমাদ ডানে */
const G = (A, B, x = {}) => midS(tapW(118, 88, .46, x.tap === undefined ? 74 : x.tap, x.w || 7), R(90, 124, 60, 10, 3, '#90A4AE'), pp(PX('gpa', { x: 48, y: 174, k: .92, look: [1, 0], f: A.f || (A.say ? 'talk' : ''), R: A.R || (A.say ? [82, 104] : undefined) })), x.ah || pp(PX('ahmad', { x: 190, y: 174, k: .94, look: [-1, 0], f: B.f || (B.say ? 'talk' : ''), L: B.L || (B.say ? [156, 104] : undefined) })), x.it || '', A.say ? bubI(60, 62, A.say, 1) : '', B.say ? bubI(178, 70, B.say, -1) : '');
Object.assign(S, {
  g0: () => strt({ road: 0, far: 0 }, mosB(196, 134, .9), pp(PX('gpa', { x: 48, y: 174, k: .92, f: 'talk', look: [1, 0], R: [84, 104] })), pp(PX('ahmad', { x: 142, y: 174, k: .9, look: [-1, 0] })), bubI(60, 62, [prI(3.75), '!', hwI, '?'], 1)),
  g1: () => strt({ road: 0, far: 0 }, mosB(100, 134, .9), pp(PX('gpa', { x: 48, y: 174, k: .92, look: [1, 0] })), pp(PX('ahmad', { x: 184, y: 174, k: .94, f: 'talk', look: [-1, 0], L: [148, 106] })), bubI(172, 70, [hwX, '!', tapI, [pinM(0, 14, .8), 26], '?'], -1)),
  g2: () => strt({ road: 0, far: 0 }, R(150, 76, 60, 60, 2, '#B2DFDB', 'stroke="#00897B" stroke-width="2.4"') + tapW(192, 118, .3, 40, 8), mosB(110, 136, 1.0), pp(PX('gpa', { x: 48, y: 174, k: .84, f: 'laugh', walk: 1, look: [1, 0], R: [86, 100] })), pp(PX('ahmad', { x: 104, y: 174, k: .8, walk: 1, look: [1, 0] })), W('M126 164Q172 172 186 146', '#E53935', 5, 'stroke-dasharray="8 6"'), P('M194 138L190 156L178 146z', '#E53935')),
  g3: () => G({}, { say: ['eye', hwI, 'y', '?'] }),
  g4: () => G({ f: 'laugh', say: [nTok(1), nyI, nTok(2), bsI] }, {}),
  g5: () => G({}, { f: 'laugh', L: [142, 114], say: [bsI, [hndB(0, 14, .28, 0, 0), 30], [headOf('ahmad', 0, 42, .52) + E(0, 5, 5, 3.4, '#4FC3F7'), 34]] }),
  g6: () => G({ say: ['s', '!', tapI, 'down', [drp(0, 8, 1.6) + W('M-10 -12L10 12', '#E53935', 4), 26]] }, {}, { w: 22 }),
  g7: () => G({}, { f: 'laugh', say: [fwI('ahmad'), [armB(4, 12, .26), 46], wpI()] }),
  g8: () => G({ say: ['+', [headOf('ahmad', 0, 42, .52) + C(-11, 0, 6, 'none', 'stroke="#E53935" stroke-width="2.6"') + C(11, 0, 6, 'none', 'stroke="#E53935" stroke-width="2.6"'), 36]] }, {}),
  g9: () => G({}, { f: 'laugh', say: ['y', [footB(-4, 14, .26) + drp(12, 0, .9), 44]] }),
  g10: () => G({ f: 'worry', say: ['eye', [footB(-4, 14, .26, { dry: 1 }) + C(-9, 8, 9, 'none', 'stroke="#E53935" stroke-width="3"'), 44], '!'] }, {}),
  g11: () => G({}, { f: 'worry', say: ['sorry', '>', [footB(-4, 14, .26) + drp(-12, -4, .9), 44], '+', [toesT(0, 8, .3), 30]] }),
  g12: () => sc('yel', pp(PX('gpa', { x: 48, y: 174, k: .96, f: 'talk', look: [1, 0], R: [84, 104] })), pp(PX('ahmad', { x: 196, y: 174, k: .9, look: [-1, 0] })), bub(70, 4, 160, 66, 64, 74, at(-46, 22, footB(0, 0, .36, { dry: 1 }), 1) + at(2, 22, O.fire(), .4) + at(48, 0, hwI[0], 1.1))),
  g13: () => G({}, { f: 'laugh', say: [[bulb(0, -2, .32), 26], hwI, 'thumb', 'y'] }),
  g14: () => strt({ road: 0, far: 0 }, mosB(196, 134, .9), pp(PX('gpa', { x: 54, y: 174, k: .94, f: 'laugh', look: [1, 0], R: [90, 100] })), pp(PX('ahmad', { x: 120, y: 174, k: .88, f: 'laugh', look: [1, 0], walk: 1 })), bubI(66, 62, [duaI, '!', dashI(), '>', [o('mosque', 0, 15, .32), 36]], 1)),
  p0: () => sc('yel', opn(206, 172, 1.1, '', '#B3E5FC'), pp(PX('amm', { x: 172, y: 172, k: .92, f: 'laugh', look: [-1, 0], L: [142, 96] })), pp(PX('hamza', { x: 122, y: 172, k: 1, f: 'laugh', look: [-1, 0] })), pp(M({ x: 46, y: 172, k: .94, f: 'laugh', look: [1, 0], R: [80, 92] })), nBadge(7, 122, 82, 11), dayN(92, 38, .7, 'الْجُمُعَة', '#43A047')),
  p1: () => duo('blue', { w: 'hamza', f: 'talk', say: [hd1('hamza'), '+', hd1('me'), [o('pray', 0, 14, .32), 34], [o('mosque', 0, 15, .32), 36]], R: [90, 118] }, { w: 'me' }),
  p2: () => sc('pink', pp(M({ x: 92, y: 178, k: 1.14, f: 'laugh', look: [1, 0], L: [56, 90], R: [130, 100] })), pp(PX('hamza', { x: 184, y: 172, k: 1, f: 'laugh', look: [-1, 0] })), star(40, 46, 13), star(146, 40, 11), heart(92, 30, 13)),
  p3: () => wrap('mint', pan(2) + P1(tapW(44, 96, .6, 50, 9) + hndB(60, 158, .56, 14)) + o('pray', 180, 162, .92) + arrow(108, 102, 132, 102, 0)),
  p4: () => duo('yel', { w: 'me', f: 'talk', say: [hd1('hamza'), hwI, 'mind', '?'], R: [98, 104] }, { w: 'hamza' }),
  p5: () => duo('lil', { w: 'me' }, { w: 'hamza', f: 'flat', say: [[W('M-12 0L-2 0M2 0H4', '#1E88E5', 5) + R(-16, -7, 32, 14, 7, 'none', 'stroke="#90A4AE" stroke-width="2.4"') + R(-14, -5, 9, 10, 4, '#1E88E5'), 40]], L: [160, 122] }),
  p6: () => wrap('blue', o('sink', 170, 170, 1.0) + pp(M({ x: 58, y: 172, k: .98, f: 'laugh', look: [1, .6], R: [96, 130] })) + stlS(118, 174, .96) + arrow(118, 112, 118, 138, 0) + pp(PX('hamza', { x: 222, y: 172, k: .92, look: [-1, 0] }))),
  p7: () => duo('mint', { w: 'me', f: 'talk', say: [nyI, 'y', [E(0, 3, 13, 8, '#A0453A') + E(0, 6, 8, 5, '#F48FB1'), 32], 'n'], R: [98, 104] }, { w: 'hamza' }),
  p8: () => duo('blue', { w: 'me', f: 'talk', say: [bsI], R: [98, 104] }, { w: 'hamza', f: 'laugh' }),
  p9: () => wrap('blue', o('sink', 166, 172, 1.0) + stlS(76, 174, .8) + pp(PX('hamza', { x: 76, y: 154, k: 1.2, f: 'wow', look: [1, 0], R: [126, 90] })) + W('M172 86Q140 62 96 92M172 92Q140 80 104 106M172 98Q150 98 110 118', '#29B6F6', 7) + drp(86, 128, 1.2) + drp(66, 120, 1.2) + drp(78, 138, 1.2) + W('M196 40l12 -8M202 52h14M188 32l4 -14', '#E53935', 4)),
  p10: () => wrap('mint', tapW(120, 116, .8, 60, 3.6) + W('M94 34A28 28 0 0 1 148 36', '#E53935', 4) + P('M154 26L150 46L138 32z', '#E53935') + pp(M({ x: 46, y: 172, k: .94, f: 'laugh', look: [1, 0], R: [86, 70] })) + pp(PX('hamza', { x: 200, y: 172, k: 1.1, f: 'laugh', look: [-1, 0] })) + drp(198, 126, 1) + drp(208, 136, 1)),
  p11: () => s0('pch', tapW(78, 72, .7, 46, 9), hndB(62, 158, .76, 16, '#FFCA28'), hndB(114, 158, .76, -16, '#FFCA28'), drp(82, 112, 1.2), drN(192, 92, 3, .94)),
  p12: () => wrap('mint', pan(3) + clp(5, 36, 74, 136, fac2('hamza', 42, 100, 1.7, { f: 'wow', mid: E(42, 114, 8, 6, '#4FC3F7') })) + clp(83, 36, 74, 136, fac2('hamza', 120, 100, 1.7, {}) + drp(120, 138, 1.2) + arrow(120, 152, 120, 116, 0)) + clp(161, 36, 74, 136, fac2('hamza', 198, 112, 1.6, { f: 'pain' }) + [[180, 134], [198, 142], [216, 134]].map(([a, b]) => drp(a, b, 1)).join('') + W('M174 128l-9 6M222 128l9 6', '#E53935', 4)) + bub(166, 38, 66, 32, 198, 80, duaI)),
  p13: () => duo('yel', { w: 'me', f: 'laugh', say: [duaI, 'h', hd1('hamza')], R: [98, 104] }, { w: 'hamza', f: 'laugh' }),
  p14: () => wrap('lil', pan(3) + clp(5, 36, 74, 136, noA('hamza', 42, 104, 1.5, { f: 'sleep', mid: drp(42, 92, 1) + drp(28, 104, 1) + drp(56, 104, 1) }) + armO('hamza', 42, 104, 1.5, [22, -46], [15, -70])) + armsU('hamza', 120, 160, .82, 'R') + armsU('hamza', 198, 160, .82, 'L')),
  p15: () => s0('pch', armB(108, 146, 1.1, { roll: 1, c: '#FFCA28' }), at(108, 146, C(0, 2, 17, '#D7CCC8', 'stroke="#8D6E63" stroke-width="2"') + W('M-6 -4l5 5l-4 5M4 -2l4 6', '#8D6E63', 2)), rgB(108, 148, 28), eye(60, 70), headOf('me', 30, 80, .54), at(206, 128, drp(0, 8, 2) + W('M-18 -18L18 16', '#E53935', 5), 1)),
  p16: () => duo('mint', { w: 'me', f: 'laugh', say: [[armB(4, 12, .26, { c: '#FFCA28' }), 46], hwI, [W('M10 -8A13 13 0 1 0 12 6', '#1E88E5', 5) + P('M14 -15L14 0L2 -8z', '#1E88E5'), 34]], R: [98, 104] }, { w: 'hamza' }),
  p17: () => wrap('yel', pan(3) + clp(5, 36, 74, 136, wipeH(42, 116, 1.05, 'hamza')) + legsF(120, 158, .8, 'RL') + clp(161, 36, 74, 136, footB(196, 160, .62) + drp(184, 154, 1.2) + drp(216, 148, 1)) + ok(222, 62, 10)),
  p18: () => duo('blue', { w: 'hamza', f: 'talk', say: [hwI, [armB(4, 12, .24, { c: '#FFCA28' }), 44], [footB(-4, 14, .24), 40], '?'], R: [90, 118] }, { w: 'me' }),
  p19: () => duo('mint', { w: 'hamza' }, { w: 'me', f: 'talk', say: [[obk(0, -6, .3, '#43A047'), 40], '>', [foam(0, 4, .8), 34], '+', 's', 's'], L: [146, 104] }),
  p20: () => s0('blue', hndB(92, 128, .98, 0, '#FFCA28'), tapW(64, 40, .3, 0), [[60, 140], [78, 152], [96, 146], [116, 154], [130, 138]].map(([a, b], i) => drp(a, b, 1.3) + C(a + 12, b + 12, 4.4, '#616161')).join(''), arrow(160, 104, 160, 150, 0), star(192, 50, 12), star(214, 80, 9), at(196, 128, hwI[0], 1.5)),
  p21: () => sc('yel', pp(PX('hamza', { x: 62, y: 174, k: 1.34, f: 'laugh', look: [1, 0], R: [104, 84] })), bub(94, 8, 142, 72, 92, 78, [-46, 0, 46].map((a, i) => at(a, -10, clk(0, 0, 13, 8 + i, 0) + drp(-6, 32, 1.1) + drp(6, 32, 1.1), 1)).join(''))),
  p22: () => wrap('mint', pan(3) + clp(5, 36, 74, 136, fac2('hamza', 42, 104, 1.7, { f: 'laugh', R: [60, 120], mid: at(56, 142, O.towel(), .38) })) + clp(83, 36, 74, 136, noA('hamza', 120, 118, 1.2, { f: 'laugh', cap: 1 }) + armO('hamza', 120, 118, 1.2, [30, -78], [17, -96])) + clp(161, 36, 74, 136, pp(PX('amm', { x: 214, y: 168, k: .84, look: [-1, .4], L: [196, 126] })) + pp(PX('hamza', { x: 180, y: 168, k: 1.0, f: 'laugh', cap: 1, look: [1, 0], R: [196, 128] })))),
  p23: () => strt({ road: 0, far: 0 }, mosB(204, 132, .7), pp(M({ x: 30, y: 174, k: .8, walk: 1, look: [1, 0] })), pp(PX('amm', { x: 68, y: 174, k: .8, walk: 1, look: [1, 0] })), pp(PX('hamza', { x: 108, y: 174, k: .98, f: 'laugh', cap: 1, walk: 1, look: [1, 0], R: [132, 112] })), pp(PX('jar', { x: 182, y: 174, k: .82, f: 'laugh', look: [-1, 0], L: [156, 100] })), bubI(110, 88, ['wave', '!', hwI, 'y'], 1)),
  x0: () => wrap('blue', at(120, 164, legsF(0, 0, 1.36, 'L'), 1)),
  x1: () => duo('blue', { w: 'umar' }, { w: 'ahmad', f: 'laugh', say: ['y', hwI], L: [142, 104] }),
  x2: () => midS(tapW(118, 92, .5, 66, 8), R(86, 126, 64, 10, 3, '#90A4AE'), pp(PX('dad', { x: 58, y: 174, k: .94, f: 'talk', look: [1, .3], R: [104, 108] })), pp(PX('ahmad', { x: 182, y: 174, k: .84, f: 'laugh', look: [-1, .2], L: [134, 112] })), bub(96, 4, 64, 34, 76, 56, duaI)),
  x3: () => strt({ road: 0, far: 0 }, mosB(150, 112, .84), R(158, 78, 16, 34, 2, '#6D4C41'), R(150, 122, 74, 46, 3, '#B2DFDB', 'stroke="#00897B" stroke-width="2.4"') + tapW(188, 154, .32, 30, 8), rgB(188, 146, 34), W('M24 164Q80 176 134 154', '#E53935', 5, 'stroke-dasharray="9 7"'), P('M146 150L132 162L128 146z', '#E53935')),
  x4: () => duo('mint', { w: 'ahmad', say: [[o('towel', 0, 15, .32), 30], 'palm'], R: [98, 100] }, { w: 'umar' }, { over: drp(44, 72, .8) + drp(78, 76, .8) }),
  x5: () => duo('blue', { w: 'ahmad', say: [hwI, 'eye', 'palm'], R: [98, 100] }, { w: 'dad' }),
  x6: () => s0('mint', footB(104, 160, 1.1, { dry: 1 }), rgB(76, 146, 26), at(200, 60, drp(0, 6, 2) + W('M-18 -20L18 12', '#E53935', 5), 1), headOf('ahmad', 212, 176, .56)),
  x7: () => duo('pch', { w: 'umar', say: [[o('bag', 0, 15, .32), 36], 'palm', 'clock'], R: [98, 116] }, { w: 'ahmad' }, { over: o('bag', 112, 142, .4) }),
});
function dashI() { return [T('أَشْهَدُ', 0, 7, 20, '#00695C'), 50]; }
return S;

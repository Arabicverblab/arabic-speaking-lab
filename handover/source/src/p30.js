/* পাঠ ৩০ : আমার অনুভূতি */
const M = d => PX('me', Object.assign({ x: 70, y: 174, k: 1.04 }, d));
const fT = (F, w = 'ahmad', ex = '') => [hd(w, { f: F }, 0, 0, .78, 0) + ex, 34];
const hF = w => [headOf(w, 0, 42, .52), 34];
const tr1 = (x, y, k = 1) => drp(x, y, k);
const BF = (w, F, x, y, k, ex = '') => fcB(w, x, y, k, { f: F }).b + ex;
const dcT = [at(0, 15, O.dict(), .36), 32], uniT = [at(0, 14, O.uni(), .26), 42], exT = [at(0, 17, exMini(), 1), 28], quT = [obk(0, -7, .3, '#2E7D32'), 40], bdT = () => [bed(0, 14, .22, { w: 'ahmad' }), 44], hrT = [heart(0, 0, 13), 30], giT = [at(0, 15, O.gift(), .34), 32];
function exMini() { return R(-11, -32, 22, 30, 2, '#fff', 'stroke="#546E7A" stroke-width="2.2"') + W('M7 -25H-7M7 -18H-7M7 -11H-2', '#90A4AE', 2) + T('؟', 0, 0, .1); }
function trT(F = 'laugh') { return [hd('ahmad', { f: F }, 0, 0, .78, 0) + drp(-6, 8, .5) + drp(6, 8, .5), 34]; }
function lamp3(x, y, r) { return C(x, y, r * 1.7, '#FFF59D', 'opacity=".45"') + heart(x, y, r) + W([0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + .2; return `M${f(x + Math.cos(a) * r * 1.9)} ${f(y + Math.sin(a) * r * 1.9)}L${f(x + Math.cos(a) * r * 2.5)} ${f(y + Math.sin(a) * r * 2.5)}`; }).join(''), '#FFB300', 4); }
function hugI() { return [headOf('mom', -10, 42, .46) + headOf('dad', 10, 42, .46), 48]; }
function shQ(x, y, k) { return at(x, y, P('M0 -26L22 -18V2Q20 20 0 28Q-20 20 -22 2V-18z', '#66BB6A', '#2E7D32', 3) + W('M-9 0L-2 8L11 -8', '#fff', 5), k); }
function mouX(x, y, k) { return at(x, y, R(-16, -9, 32, 18, 9, '#fff', 'stroke="#546E7A" stroke-width="2.4"') + W('M-9 0H9M-5 -4V4M0 -4V4M5 -4V4', '#E53935', 2.2), k); }
function letS(x, y, k, t = '') { return at(x, y, R(-40, -100, 80, 100, 2, '#FFFDE7', 'stroke="#A1887F" stroke-width="2.4"') + t, k); }
const lnS = (y0, n) => W(Array.from({ length: n }, (_, i) => `M30 ${y0 + i * 12}H${i === n - 1 ? 0 : -30}`).join(''), '#90A4AE', 3);
/* পরিবার একসাথে, আহমাদ ডানে */
const FX = { maryam: 24, dad: 66, mom: 110, gpa: 154, ahmad: 212 };
const FG = (who, say, x = {}) => roomL(R(8, 104, 170, 40, 10, '#8D6E63') + R(4, 118, 178, 30, 10, '#A1887F'), Object.keys(FX).map(w => { const s = w === who; return pp(PX(w, { x: FX[w], y: 176, k: w === 'maryam' ? .84 : w === 'ahmad' ? .86 : .78, look: [w === 'ahmad' ? -1 : 1, 0], f: s ? x.f || 'talk' : (x.fs || {})[w] || '', R: s && w !== 'ahmad' ? [FX[w] + 26, 104] : (x.R || {})[w], L: s && w === 'ahmad' ? x.L || [184, 108] : (x.Lh || {})[w] })); }).join(''), x.over || '', bubI(FX[who], who === 'maryam' ? 88 : who === 'ahmad' ? 86 : 80, say, FX[who] < 130 ? 1 : -1));
const V30 = (say, d = {}, o2 = '') => sc(d.bg || 'yel', pp(M(Object.assign({ x: 62 }, d))), say, o2);
const hall = (...s) => roomC(wbd(18, 14, 92, 50, wln(32, 28, 60, 2)), s.join(''));
const S = {
  k0: () => wrap('yel', pan(2) + clp(5, 36, 113, 136, BF('ahmad', 'laugh', 62, 104, 1.6)) + clp(123, 36, 113, 136, BF('cousin', 'sad', 180, 104, 1.6))),
  k1: () => s0('yel', BF('ahmad', 'laugh', 120, 100, 2.2), star(38, 46, 13), star(204, 46, 13), star(30, 110, 9), star(212, 112, 9), heart(56, 78, 0.1)),
  k2: () => s0('blue', BF('ahmad', 'laugh', 82, 104, 2.0), drp(66, 128, 1.1), drp(190, 92, 4), rgB(66, 129, 16), heart(214, 34, 11)),
  k3: () => sc('lil', pp(PX('tifl', { x: 78, y: 174, k: 1.34, f: 'worry', L: [62, 104], R: [94, 104] })), W('M38 92q-6 6 0 12M34 116q-6 6 0 12M118 92q6 6 0 12M122 116q6 6 0 12', '#5C6BC0', 4), at(190, 100, P('M-34 40Q-44 -40 0 -44T34 40L22 30L11 40L0 30L-11 40L-22 30z', '#455A64') + C(-11, -10, 5, '#FFF59D') + C(11, -10, 5, '#FFF59D'), .001), cloud(188, 54, 1.5, '#546E7A'), P('M190 66L176 98H188L180 126L206 90H193L202 66z', '#FFCA28', '#E65100', 2)),
  k4: () => sc('pink', pp(PX('ghad', { x: 78, y: 176, k: 1.16, f: 'angry', L: [50, 122], R: [106, 122] })), W('M48 40q-8 -8 0 -16M62 30q-6 -8 2 -16M108 40q8 -8 0 -16M94 30q6 -8 -2 -16', '#E53935', 5), arrow(132, 104, 156, 104, 0), at(196, 0, BF('ghad', '', 0, 100, 1.0) + W('M26 104q10 -7 18 0M26 114q10 -7 18 0', '#4FC3F7', 3.6), 1)),
  k5: () => roomL(winS('night', 150, 18, 60, 52), pp(PX('mom', { x: 66, y: 174, k: 1.06, f: 'worry', look: [1, 0], R: [90, 92] })), clk(112, 34, 20, 10, 0), at(196, 168, chair(0, 0, .8), 1), C(196, 104, 22, '#fff', 'stroke="#90A4AE" stroke-width="3" stroke-dasharray="6 5"'), headOf('yusuf', 196, 128, .001), qm(196, 116, 30)),
  k6: () => wrap('mint', pan(3) + [['worry', 42, '#7E57C2'], ['angry', 120, '#E53935'], ['sad', 198, '#1E88E5']].map(([F, x, c]) => clp(x - 37, 36, 74, 136, BF('ahmad', F, x, 104, 1.2)) + (F === 'sad' ? drp(x - 8, 124, .8) : F === 'angry' ? W(`M${x - 18} 62q-6 -7 0 -14M${x + 18} 62q6 -7 0 -14`, c, 4) : W(`M${x - 30} 92q-5 5 0 10M${x + 30} 92q5 5 0 10`, c, 4))).join('')),
  k7: () => sc('mint', pp(PX('gpa', { x: 78, y: 176, k: 1.1, L: [70, 118], R: [88, 118] })), at(176, 96, P('M-22 -44H22M-22 44H22', '#6D4C41') + R(-26, -50, 52, 8, 2, '#8D6E63') + R(-26, 42, 52, 8, 2, '#8D6E63') + P('M-20 -42H20Q20 -14 4 0Q20 14 20 42H-20Q-20 14 -4 0Q-20 -14 -20 -42z', '#E1F5FE', '#78909C', 2.4) + P('M-13 -24H13Q10 -10 0 -2Q-10 -10 -13 -24z', '#FFB300') + P('M-16 40Q-10 22 0 20T16 40z', '#FFB300') + W('M0 -2V22', '#FFB300', 2.4), 1.2), heart(218, 34, 12)),
  k8: () => s0('sky', sky('night', 0, 0, 240, 180, 0), pp(PX('ahmad', { x: 66, y: 196, k: 1.5, f: 'laugh' })), lamp3(66, 130, 13)),
  k9: () => sc('blue', pp(PX('ahmad', { x: 58, y: 174, k: 1.04, f: '', look: [1, -.6], R: [72, 116] })), bub(98, 14, 134, 92, 82, 80, at(-26, 34, O.home(), .56) + headOf('mom', 20, 42, .5) + headOf('dad', 50, 42, .5) + heart(34, -32, 9)), heart(74, 118, 9)),
  k10: () => roomL(clk(196, 40, 24, 3, 0), at(148, 172, sofaX(), 1), pp(PX('ahmad', { x: 90, y: 166, k: 1.1, f: 'yawn', L: [74, 96] })), W('M180 78h8M194 78h8M208 78h8', '#90A4AE', 5)),
  k11: () => sc('mint', pp(PX('ahmad', { x: 74, y: 176, k: 1.1, f: 'laugh', R: [104, 88] })), at(118, 58, duaI, 1.4), at(184, 58, O.home(), .001), bub(142, 14, 90, 120, 118, 122, at(-20, -18, O.bread(), .34) + at(22, -18, cupW(0, 0, .5, 0), 1) + headOf('mom', -20, 38, .42) + headOf('dad', 6, 38, .42) + heart(30, 12, 10) + at(0, 50, `<g></g>`, 1) + shQ(24, 40, .4) + obk(-14, 34, .28, '#2E7D32'))),
  k12: () => sc('pch', at(120, 168, P('M-40 -46H40V0H-40z', '#EF5350', '#B71C1C', 2.4) + R(-6, -46, 12, 46, 0, '#FFD54F') + P('M-46 -46L-60 -74L18 -92L30 -62z', '#E53935', '#B71C1C', 2.4), 1), at(126, 112, O.dict(), .62), star(66, 40, 14), star(186, 44, 14), star(46, 100, 10), star(204, 100, 10), star(120, 24, 11), at(30, 176, '', 1)),

  d0: () => roomL(winS('day', 20, 18, 56, 48), clk(120, 36, 18, 3, 0), at(172, 172, sofaX(), 1), pp(M({ x: 172, y: 164, k: 1.0, f: 'yawn', L: [158, 100] })), at(48, 172, `<g>${R(-26, -60, 52, 60, 2, '#8D6E63', 'stroke="#5D4037" stroke-width="2.4"')}</g>`, .001)),
  d1: () => sc('pch', bed(168, 172, .66, { w: 'me', f: 'laugh' }), pp(PX('mom', { x: 60, y: 174, k: 1.04, f: 'laugh', look: [1, 0], R: [96, 112] })), at(108, 118, O.tea(), .5), at(134, 60, O.lemon(), .34), heart(60, 34, 11)),
  d2: () => sc('blue', pp(M({ x: 52, look: [1, -.6], R: [66, 116] })), bub(92, 12, 142, 92, 76, 80, at(-30, 30, O.uni(), .5) + headOf('umar', 24, 34, .46) + headOf('cousin', 50, 34, .46) + heart(36, -30, 10))),
  d3: () => sc('lil', pp(M({ x: 58, f: 'sad' })), bub(98, 14, 134, 90, 80, 84, wbd(-54, -34, 62, 32, wln(-46, -26, 44, 2)) + at(-22, 34, deskA(0, 0, 40), .5) + C(34, 6, 19, '#fff', 'stroke="#90A4AE" stroke-width="3" stroke-dasharray="6 5"') + headOf('me', 34, 40, .4) + W('M18 -10L50 22', '#E53935', 5))),
  d4: () => wrap('mint', pan(2) + pp(PX('gpa', { x: 34, y: 170, k: .8, f: 'talk', look: [1, 0], R: [58, 106] })) + bed(86, 168, .34, { w: 'me' }) + at(82, 66, sandG(0, 0), .5) + pp(M({ x: 176, y: 170, k: 1.0, f: 'laugh', R: [202, 92] })) + at(212, 62, duaI, 1.1)),
  d5: () => sc('yel', bed(72, 172, .72, { w: 'me', f: 'laugh' }), pp(PX('umar', { x: 164, y: 174, k: .96, f: 'laugh', look: [-1, 0], L: [132, 104] })), pp(PX('yusuf', { x: 208, y: 174, k: 1.0, f: 'laugh', look: [-1, 0] })), heart(48, 60, 12), heart(76, 44, 8)),
  d6: () => sc('lil', pp(PX('umar', { x: 58, y: 174, k: 1.0, f: 'talk', look: [1, 0], R: [98, 104] })), pp(M({ x: 190, k: 1.0, f: 'worry', look: [-1, 0] })), bubI(70, 62, [exT, [cal(0, 0, .42, ''), 38], '!'], 1), W('M160 60q-6 6 0 12M220 60q6 6 0 12', '#5C6BC0', 4)),
  d7: () => sc('mint', pp(PX('yusuf', { x: 58, y: 174, k: 1.06, f: 'laugh', look: [1, 0], R: [98, 104] })), pp(M({ x: 190, k: 1.0, f: '', look: [-1, 0] })), bubI(70, 62, [hF('yusuf'), hF('me'), [obk(0, -7, .3), 40], 'thumb'], 1), W('M214 98q10 -7 18 0M214 108q10 -7 18 0', '#4FC3F7', 4)),
  d8: () => wrap('blue', pan(2) + at(76, 164, O.uni(), .62) + pp(M({ x: 30, y: 170, k: .74, walk: 1, look: [1, 0], f: 'laugh' })) + pp(M({ x: 146, y: 170, k: .8, f: 'laugh', look: [1, 0], R: [172, 110] })) + headOf('umar', 208, 122, .56) + headOf('cousin', 208, 170, .56) + bub(128, 40, 48, 38, 148, 92, heart(0, 0, 12))),
  d9: () => wrap('lil', pan(2) + clp(5, 36, 113, 136, BF('me', 'worry', 36, 116, 1.1) + at(90, 140, exMini(), 2.2)) + clp(123, 36, 113, 136, pp(M({ x: 176, y: 170, k: 1.0, f: '', L: [150, 96], R: [202, 96] })) + at(146, 66, duaI, .01) + at(212, 62, duaI, 1.1) + heart(176, 120, 9))),
  d10: () => wrap('pch', pan(2) + pp(PX('cousin', { x: 36, y: 170, k: .92, f: 'angry', look: [1, 0], R: [62, 112] })) + pp(M({ x: 92, y: 170, k: .86, f: 'wow', look: [-1, 0] })) + no(64, 58, 8) + pp(PX('cousin', { x: 152, y: 170, k: .92, f: 'flat', look: [1, 0] })) + pp(M({ x: 208, y: 170, k: .86, f: 'worry', look: [-1, .3], L: [202, 122], R: [214, 122] })) + at(196, 58, ic1('sorry'), 1.1)),
  d11: () => sc('mint', pp(M({ x: 56, f: 'laugh', look: [1, 0], R: [78, 96] })), at(92, 72, duaI, 1.2), arrow(108, 84, 140, 84, 0), heart(124, 58, 11), pp(PX('cousin', { x: 188, y: 174, k: 1.1, f: 'laugh', look: [-1, 0] })), W('M150 50q-10 0 0 0', '#fff', .1)),
  d12: () => sc('blue', dayN(36, 44, .66, '٧', '#1E88E5'), pp(M({ x: 64, k: .98, f: '', look: [1, 0], R: [96, 118] })), sackF(104, 150, .5), bed(178, 172, .6, { w: 'yusuf', f: 'sad' }), dTh(222, 104, .5, .95), dHv(148, 112, .5)),
  d13: () => wrap('yel', pan(2) + headOf('mom', 26, 96, .5) + headOf('dad', 26, 134, .5) + headOf('gpa', 26, 172, .5) + arrow(46, 108, 66, 108, 0) + at(92, 138, O.dict(), .7) + clp(123, 36, 113, 136, BF('me', 'laugh', 180, 104, 1.6, drp(167, 124, .8) + drp(193, 124, .8)))),

  q0a: () => duo('mint', { w: 'umar', say: [hF('ahmad'), fT('laugh'), fT('sad'), '?'], R: [98, 104] }, { w: 'ahmad' }),
  q0b: () => sc('yel', pp(PX('ahmad', { x: 92, y: 176, k: 1.14, f: 'laugh', L: [54, 84], R: [122, 92] })), at(140, 60, duaI, 1.3), star(196, 50, 13), star(206, 106, 10), star(28, 50, 11), heart(178, 80, 10)),
  q1a: () => duo('blue', { w: 'umar', say: [fT('sad'), '?', '?'], R: [98, 104] }, { w: 'ahmad', f: 'sad' }),
  q1b: () => sc('blue', pp(PX('ahmad', { x: 58, y: 174, k: 1.04, f: 'sad' })), bub(98, 26, 134, 82, 80, 84, bed(0, 32, .6, { w: 'umar', f: 'sad' }) + dHv(-34, -10, .5))),
  q2a: () => duo('lil', { w: 'umar', say: [fT('worry'), '>', [T('؟', 0, 10, 28, '#E53935'), 26]], R: [98, 104] }, { w: 'ahmad' }),
  q2b: () => sc('lil', pp(PX('ahmad', { x: 74, y: 176, k: 1.1, f: 'worry', look: [1, 0], L: [60, 108], R: [88, 108] })), at(184, 160, exMini(), 4), W('M40 80q-6 6 0 12M112 80q6 6 0 12', '#5C6BC0', 4)),
  q3a: () => duo('yel', { w: 'umar', say: [fT('laugh'), 'clock', '?'], R: [98, 104] }, { w: 'ahmad' }),
  q3b: () => wrap('yel', pan(2) + pp(PX('ahmad', { x: 40, y: 170, k: .94, f: 'laugh', L: [18, 82], R: [62, 82] })) + at(92, 150, exMini(), 2) + ok(100, 104, 11) + pp(PX('ahmad', { x: 152, y: 170, k: .94, f: 'laugh', look: [1, 0], R: [178, 118] })) + pp(PX('umar', { x: 208, y: 170, k: .94, f: 'laugh', look: [-1, 0], L: [182, 118] })) + heart(180, 62, 10)),
  q4a: () => duo('pink', { w: 'umar', say: [fT('angry'), '>', '?'], R: [98, 104] }, { w: 'ahmad' }),
  q4b: () => wrap('mint', pan(2) + clp(5, 36, 113, 136, BF('ahmad', 'angry', 62, 104, 1.6)) + mouX(62, 126, 1.2) + clp(123, 36, 113, 136, BF('ahmad', '', 160, 128, 1.3)) + bub(168, 42, 62, 48, 172, 116, shQ(-13, 0, .6) + at(15, 0, duaI, .9))),
  q5a: () => duo('blue', { w: 'umar', say: [hF('ahmad'), '>', hugI(), hrT, '?'], R: [98, 104] }, { w: 'ahmad' }),
  q5b: () => sc('blue', pp(PX('ahmad', { x: 58, y: 174, k: 1.04, f: 'sad', look: [1, -.6], R: [72, 116] })), heart(74, 118, 10), bub(98, 14, 134, 84, 82, 80, headOf('mom', -42, 42, .6) + headOf('dad', 0, 42, .6) + headOf('gpa', 42, 42, .6)), heart(140, 124, 12), heart(168, 132, 12), heart(196, 124, 12)),
  q6a: () => duo('mint', { w: 'umar', say: [hF('ahmad'), duaI, [star(0, 0, 12), 30], '?'], R: [98, 104] }, { w: 'ahmad' }),
  q6b: () => sc('mint', pp(PX('ahmad', { x: 74, y: 176, k: 1.1, f: 'laugh', look: [1, 0] })), at(182, 134, O.quran(), .94), P('M176 58Q140 26 100 46', 'none', '#E53935', 5), arrow(112, 38, 98, 50, 0), star(206, 40, 11)),
  q7a: () => duo('lil', { w: 'umar', say: [hF('ahmad'), trT('sad'), '?'], R: [98, 104] }, { w: 'ahmad' }),
  q7b: () => s0('lil', BF('ahmad', 'sad', 96, 104, 2.0), drp(82, 132, 1.1), drp(110, 132, 1.1), ok(194, 60, 17), dayN(196, 124, .001, ''), at(196, 126, ic1('thumb'), 1.4)),
  q8a: () => duo('pink', { w: 'umar', say: [hF('ahmad'), hrT, hF('mom'), '?'], R: [98, 104] }, { w: 'ahmad' }),
  q8b: () => wrap('pink', pan(2) + pp(PX('mom', { x: 36, y: 170, k: .84, f: 'laugh', look: [1, 0], R: [64, 124] })) + sackF(66, 160, .5) + pp(PX('ahmad', { x: 94, y: 170, k: .86, f: 'laugh', look: [-1, 0], L: [70, 124] })) + pp(PX('ahmad', { x: 154, y: 170, k: .94, f: '', look: [1, 0], L: [146, 112], R: [168, 112] })) + at(158, 104, duaI, .001) + bub(174, 42, 58, 56, 162, 92, headOf('mom', 0, 34, .56))),
  q9a: () => duo('blue', { w: 'umar', say: [fT('yawn'), [cal(0, 0, .42, ''), 38], '?'], R: [98, 104] }, { w: 'ahmad' }),
  q9b: () => s0('blue', bed(112, 168, 1.02, { w: 'ahmad', f: 'yawn' }), dTh(28, 86, .6, .95), [0, 1, 2].map(i => dayN(96 + i * 52, 44, .6, '١٢٣'[i], '#78909C')).join('')),

  c0a: () => cm('ok', bed(164, 168, .68, { w: 'yusuf' }) + at(196, 78, sandG(0, 0), .56) + dTh(134, 108, .5, .9), { w: 'gpa' }),
  c0b: () => cm('no', BF('yusuf', 'sad', 168, 104, 1.1, drp(159, 122, .7) + drp(177, 122, .7)), { w: 'gpa', by: 108 }),
  c1a: () => cm('ok', BF('ghad', '', 138, 100, 1.2) + W('M164 104q12 -8 20 0t20 0M164 116q12 -8 20 0t20 0', '#4FC3F7', 4)),
  c1b: () => cm('no', BF('ghad', 'angry', 168, 108, 1.1, W('M142 78q-7 -7 0 -14M194 78q7 -7 0 -14', '#E53935', 4))),
  c2a: () => cm('ok', pp(PX('yusuf', { x: 136, y: 172, k: .96, f: 'talk', look: [1, 0], R: [128, 118] })) + bub(154, 44, 78, 48, 146, 92, heart(-20, 0, 12) + at(16, 0, ic1(':)'), 1.1)) + pp(PX('man', { x: 206, y: 172, k: .66, f: 'laugh', look: [-1, 0] }))),
  c2b: () => cm('no', BF('tifl', 'worry', 168, 108, .92, W('M134 96q-6 6 0 12M202 96q6 6 0 12', '#5C6BC0', 4))),
  c3a: () => cm('ok', pp(PX('yusuf', { x: 140, y: 172, k: 1.04, f: 'laugh', R: [164, 92] })) + at(174, 62, duaI, 1.1) + at(208, 116, O.bread(), .36) + at(208, 160, cupW(0, 0, .6, 0), 1)),
  c3b: () => cm('no', BF('tifl', 'sad', 168, 104, .96, drp(158, 124, .9) + drp(178, 124, .9) + drp(154, 140, .7) + drp(182, 140, .7)), { by: 108 }),
  c4a: () => cm('ok', at(136, 110, O.apple(), .46) + cupW(182, 114, .8, 0) + bed(164, 168, .5, { w: 'yusuf' }) + heart(210, 74, 11)),
  c4b: () => cm('no', at(136, 112, duaI, 1.3) + headOf('mom', 168, 124, .5) + headOf('dad', 200, 124, .5) + qm(168, 156, 26), { by: 104 }),

  r0a: () => duo('lil', { w: 'ahmad', f: 'worry', say: [hF('umar'), duaI, '>', exT, fT('worry')], R: [98, 104] }, { w: 'umar' }),
  r0b: () => duo('lil', { w: 'ahmad' }, { w: 'umar', f: 'laugh', say: [duaI, '>', exT, 'y', ':)'], L: [150, 92] }),
  r1a: () => duo('mint', { w: 'umar', say: [exT, '#١٠٠', '?', '>', hF('umar')], R: [98, 104] }, { w: 'ahmad' }),
  r1b: () => sc('yel', pp(PX('ahmad', { x: 186, y: 174, k: 1.0, f: 'laugh', look: [-1, 0], R: [214, 88] })), pp(PX('umar', { x: 58, y: 174, k: 1.0, f: 'laugh', look: [1, 0], L: [26, 88], R: [90, 88] })), at(150, 118, exMini(), 1.6), ok(160, 74, 11), bub(4, 8, 108, 46, 54, 70, at(-30, 0, ic1('thumb'), 1) + star(0, 0, 10) + heart(30, 0, 10)), bub(156, 8, 78, 46, 184, 70, ok(-14, 0, 12) + T('!', 18, 11, 30, '#E53935'))),
  r2a: () => duo('blue', { w: 'ahmad', f: 'sad', say: [hF('ahmad'), [C(0, 0, 13, '#fff', 'stroke="#90A4AE" stroke-width="2.4" stroke-dasharray="4 4"'), 30], fT('sad'), 'palm'], R: [98, 104] }, { w: 'umar' }),
  r2b: () => sc('blue', pp(PX('ahmad', { x: 78, y: 174, k: 1.02, f: '', look: [1, 0] })), pp(PX('umar', { x: 126, y: 174, k: 1.02, f: 'laugh', look: [-1, 0], L: [90, 114] })), bub(134, 8, 98, 48, 132, 74, at(-26, 0, ic1(':)'), 1) + headOf('umar', 4, 40, .5) + pinM(34, 14, .7))),
  r3a: () => duo('pch', { w: 'ahmad', f: 'worry', say: ['sorry', fT('angry'), '>', hF('umar'), 'n'], R: [76, 108] }, { w: 'umar' }),
  r3b: () => duo('pch', { w: 'ahmad', R: [118, 120] }, { w: 'umar', f: 'laugh', say: [':)', fT('angry'), '>', [cBin(0, 0, .5), 30], hrT], L: [122, 120] }),
  r4a: () => duo('yel', { w: 'umar', say: [hF('ahmad'), fT('flat'), '?', 'eye'], R: [98, 104] }, { w: 'ahmad', f: 'flat' }),
  r4b: () => duo('yel', { w: 'umar' }, { w: 'ahmad', f: 'yawn', say: ['n', [fBat(0, 0, .8, .25), 38], ':)'], L: [150, 124] }),

  g0: () => FG('maryam', [hF('ahmad'), 'palm', '>', giT, '!'], { f: 'laugh' }),
  g1: () => FG('ahmad', [giT, '?', hF('ahmad'), '?'], { f: 'wow' }),
  g2: () => FG('dad', [hF('ahmad'), [piggy(0, 14, .32), 38], coinT(), '>', dcT]),
  g3: () => FG('mom', [hF('ahmad'), bdT(), sgT(), '>', giT, ':)']),
  g4: () => FG('gpa', [giT, '>', hF('ahmad'), 'h'], { f: 'laugh', R: { gpa: [182, 116] }, over: at(184, 132, O.gift(), .34) }),
  g5: () => FG('ahmad', [giT, '!', dcT, '!', 'h'], { f: 'wow', over: at(184, 152, O.dict(), .3), L: [188, 122] }),
  g6: () => FG('maryam', [hF('ahmad'), trT('sad'), '?'], { fs: { ahmad: 'laugh' }, over: at(184, 152, O.dict(), .3) + drp(207, 116, .4) + drp(217, 116, .4) }),
  g7: () => FG('ahmad', ['y', trT(), duaI, 'h'], { f: 'laugh', over: at(184, 152, O.dict(), .3) + drp(207, 116, .4) + drp(217, 116, .4), L: [188, 122] }),
  g8: () => FG('dad', [hF('ahmad'), fT('laugh'), 'clock', '?']),
  g9: () => FG('ahmad', [fT('laugh'), [bed(0, 14, .22, {}), 44], 'y', '+', hugI(), hrT], { f: 'laugh', fs: { maryam: 'laugh', dad: 'laugh', mom: 'laugh', gpa: 'laugh' } }),
  g10: () => FG('gpa', [duaI, bdT(), sgT(), '+', giT, duaI], { f: 'laugh' }),
  g11: () => FG('mom', [hF('ahmad'), hrT, '!', [moon(0, 0, 13), 32], [obk(0, -7, .3), 40], 'n']),
  g12: () => FG('ahmad', ['y', [zz(-12, 9, .5), 28], '!', suN(), dcT], { f: 'laugh', over: at(184, 152, O.dict(), .3), L: [188, 122] }),
  g13: () => FG('maryam', [hF('ahmad'), [W('M-16 -8H-4M-20 0H-4M-16 8H-4', '#90A4AE', 3) + P('M0 -10L14 0L0 10z', '#E53935'), 40], '!', ':)'], { f: 'laugh', fs: { dad: 'laugh', mom: 'laugh', gpa: 'laugh', ahmad: 'laugh' } }),

  p0: () => s0('yel', letS(84, 170, 1.5, headOf('yusuf', 14, -56, .46) + heart(-20, -80, 8) + at(-14, -78, `<g></g>`, 1) + lnS(-40, 3)), at(196, 62, ic1('wave'), 1.8), cEnv(190, 148, 1.2)),
  p1: () => roomL(winS('rain', 130, 16, 86, 64), W('M142 30l-5 12M160 26l-5 12M178 34l-5 12M196 28l-5 12M150 54l-5 12M170 56l-5 12M190 54l-5 12M208 48l-5 12', '#E1F5FE', 3), pp(M({ x: 70, y: 168, k: 1.0, look: [.4, .8], R: [98, 122] })), dkO(100, 176, 130), R(84, 126, 34, 6, 1, '#FFFDE7', 'stroke="#A1887F" stroke-width="1.6"'), at(110, 126, O.pen(), .3)),
  p2: () => sc('blue', pp(M({ x: 44, k: .96, look: [1, 0], R: [58, 118] })), heart(60, 120, 9), W('M76 60Q120 20 164 60', '#E53935', 4, 'stroke-dasharray="7 6"'), at(120, 110, O.train(), .5), headOf('yusuf', 194, 140, .84), R(150, 142, 88, 28, 3, '#1565C0') + T('رَاجْشَاهِي', 194, 162, 18, '#fff')),
  p3: () => hall(headOf('ahmad', 60, 142, .001), dskS('umar', 176, 176, .9, { f: 'worry', look: [-1, 0] }), no(210, 82, 9), at(66, 176, deskA(0, 0, 64), 1), C(66, 108, 24, '#fff', 'stroke="#90A4AE" stroke-width="3" stroke-dasharray="6 5"'), headOf('yusuf', 66, 146, .001), at(66, 108, hd('yusuf', { f: 'laugh' }, 0, 0, .9, 0), 1).replace('<g', '<g opacity=".28"'), qm(120, 120, 24)),
  p4: () => s0('pink', headOf('ygma', 104, 184, 1.4), qm(190, 116, 74)),
  p5: () => wrap('lil', pan(2) + clp(5, 36, 113, 136, BF('me', 'sad', 34, 126, .94)) + at(84, 96, bed(0, 20, .34, { w: 'ygma', f: 'sad' }), 1) + clp(123, 36, 113, 136, BF('me', 'laugh', 152, 126, .94)) + pp(PX('ygma', { x: 206, y: 168, k: .84, f: 'laugh' })) + arrow(228, 100, 228, 64, 0)),
  p6: () => s0('mint', at(150, 166, O.mosque(), 1.1), pp(PX('ahmad', { x: 42, y: 176, k: .9, L: [32, 118], R: [54, 118] })), at(44, 108, duaI, .001), bub(64, 12, 60, 54, 52, 86, headOf('ygma', 0, 36, .54)), loopX(214, 34)),
  p7: () => s0('yel', pp(M({ x: 46, k: .94, f: 'talk', look: [1, 0], R: [74, 104] })), [0, 1, 2, 3, 4, 5, 6].map(i => dayN(98 + (i % 4) * 38, i < 4 ? 52 : 100, .48, '١٢٣٤٥٦٧'[i], '#8E24AA')).join(''), arrow(84, 146, 230, 146, 0)),
  p8: () => roomC(wbd(14, 12, 100, 60, W('M30 30H98M44 44H98', '#1565C0', 4) + at(34, 56, pap(0, 0, .001, ''), 1)), dayN(214, 30, .5, 'الْأَحَد', '#E53935'), pp(M({ x: 64, y: 168, k: .9, f: 'talk', look: [1, 0], R: [96, 100] })), pp(PX('prof', { x: 140, y: 172, k: .8, look: [-1, 0] })), dskS('umar', 182, 178, .66, { look: [-1, 0] }), dskS('cousin', 220, 178, .66, { look: [-1, 0] })),
  p9: () => s0('lil', BF('me', 'worry', 60, 108, 1.5), W('M20 70q-6 7 0 14M100 70q6 7 0 14', '#5C6BC0', 4), snwI(148, 40, .8), at(150, 90, `<g transform="scale(.42)">${hndB(-46, 30, 1, 0, '')}</g>`, 1), at(196, 90, `<g transform="scale(.42)">${hndB(-20, 30, 1, 0, '')}</g>`, 1), snwI(204, 40, .8), at(150, 172, O.book(), .5), qm(200, 164, 34)),
  p10: () => wrap('mint', pan(3) + clp(5, 36, 74, 136, BF('me', '', 34, 110, .9) + W('M54 112q7 -6 12 0t10 0M54 122q7 -6 12 0t10 0', '#4FC3F7', 3.4)) + at(120, 84, duaI, 2) + lamp3(120, 138, 9) + pp(M({ x: 190, y: 170, k: .82, f: 'talk', look: [1, 0], R: [214, 106] })) + R(206, 60, .1, .1, 0, '#fff')),
  p11: () => sc('pch', pp(PX('zamil', { x: 58, y: 174, k: .96, f: 'laugh', look: [1, 0], R: [98, 100] })), pp(M({ x: 190, k: 1.0, f: 'flat', look: [-1, 0] })), bubI(70, 62, ['?', ':)', ':)'], 1), no(190, 48, 10)),
  p12: () => sc('pink', pp(M({ x: 92, k: 1.12, f: 'angry', L: [66, 124], R: [116, 124] })), W('M62 40q-8 -8 0 -16M122 40q8 -8 0 -16', '#E53935', 5), bub(142, 20, 90, 54, 116, 80, W('M-32 -8H-18M-36 0H-18M-32 8H-18', '#E53935', 4) + at(14, 0, ic1('!'), 1.3)), headOf('zamil', 200, 176, .7)),
  p13: () => sc('mint', pp(M({ x: 58, k: 1.0, f: 'angry', look: [1, -.4] })), bub(96, 12, 138, 92, 80, 78, headOf('gpa', -36, 46, .66) + at(8, -14, hd('me', { f: 'angry' }, 0, 0, .66, 0), 1) + arrow(8, 6, 8, 18, 0) + mouX(8, 30, .9) + at(46, 6, ic1('thumb'), 1))),
  p14: () => wrap('blue', pan(3) + clp(5, 36, 74, 136, BF('me', 'flat', 42, 110, 1.1)) + mouX(42, 125, .8) + cupW(120, 136, 1.4, 0) + clp(161, 36, 74, 136, BF('me', 'talk', 188, 118, .96) + W('M210 116q8 -5 14 0t10 0', '#4FC3F7', 3.6))),
  p15: () => duo('yel', { w: 'zamil', f: 'worry', say: ['sorry', fT('worry', 'zamil'), deT(), '!'], R: [76, 108] }, { w: 'me', f: '' }),
  p16: () => sc('yel', pp(M({ x: 60, k: 1.02, f: 'laugh', look: [1, 0], R: [106, 118] })), pp(PX('zamil', { x: 152, y: 174, k: .98, f: 'laugh', look: [-1, 0], L: [108, 118] })), heart(106, 74, 13), at(208, 0, clk(0, 40, 17, 12, 1), 1), at(208, 92, hd('me', { f: 'angry' }, 0, 0, .8, 0), 1), W('M188 26L228 112', '#E53935', 5)),
  p17: () => s0('lil', star(66, 86, 38), headOf('yusuf', 66, 184, .001), clk(134, 86, 24, 12, 5), qm(196, 114, 70)),
  p18: () => sc('mint', pp(PX('prof', { x: 74, y: 176, k: 1.06, f: 'laugh', look: [1, 0], R: [118, 112] })), pap(140, 150, .9, ''), bub(108, 10, 124, 50, 88, 72, at(-36, 0, ic1('thumb'), 1.1) + star(0, 0, 11) + star(24, 0, 11) + star(48, 0, 11))),
  p19: () => roomC(opn(188, 172, 1.05), pp(PX('dad', { x: 188, y: 172, k: .94, f: 'laugh', look: [-1, 0], L: [160, 100] })), pp(M({ x: 50, y: 174, k: .98, f: 'wow', look: [1, 0] })), arrow(78, 84, 144, 84, 0), dskE(112, 176)),
  p20: () => wrap('blue', pan(2) + at(62, 110, O.building(), .62) + pp(PX('dad', { x: 40, y: 170, k: .5, walk: -1, look: [-1, 0] })) + no(94, 60, 11) + pp(PX('dad', { x: 154, y: 170, k: .82, look: [1, 0], R: [160, 100] })) + mouX(154, 107, .5) + headOf('me', 210, 158, .7) + qm(210, 84, 26)),
  p21: () => s0('pch', headOf('dad', 120, 190, 1.4), star(40, 50, 15), star(200, 50, 15), star(76, 26, 11), star(164, 26, 11), star(34, 116, 11), star(206, 116, 11), heart(60, 150, 11), heart(180, 150, 11)),
  p22: () => s0('blue', BF('dad', '', 112, 104, 2.0), drp(97, 128, 1.2), rgB(97, 126, 17), mouX(196, 56, 1.3), headOf('me', 206, 180, .001)),
  p23: () => sc('mint', pp(M({ x: 120, y: 176, k: 1.0, f: 'laugh', L: [106, 108], R: [134, 108] })), [[36, 70, headOf('mom', 0, 40, .5)], [36, 138, headOf('dad', 0, 40, .5)], [204, 70, at(0, 14, O.bread(), .3)], [204, 138, at(0, 15, cupW(0, 0, .56, 0), 1)], [80, 30, at(0, 13, O.home(), .28)], [160, 30, obk(0, -6, .36, '#2E7D32')]].map(([x, y, s]) => C(x, y, 24, '#fff', 'stroke="#FFB300" stroke-width="2.6"') + at(x, y, s, 1)).join('')),
  p24: () => out2({ w: 'yusuf', x: 168, f: 'laugh', walk: -1, look: [-1, 0], k: 1.0 }, { w: 'me', x: 48, f: 'laugh', look: [1, 0], R: [80, 92] }, arrow(140, 120, 96, 120, 0)),
  p25: () => wrap('yel', pan(3) + headOf('umar', 42, 110, .52) + at(42, 154, O.notebook(), .54) + headOf('cousin', 120, 110, .52) + at(120, 156, O.quran(), .5) + headOf('mom', 198, 110, .52) + at(198, 150, O.fish(), .5)),
  p26: () => wrap('lil', pan(2) + pp(PX('yusuf', { x: 46, y: 170, k: .96, f: 'sad', R: [68, 100] })) + fPh(74, 114, .26, '') + sky('night', 128, 42, 102, 40, 5) + pp(M({ x: 168, y: 170, k: .84, f: 'laugh', R: [188, 112] })) + fPh(192, 122, .24, '') + at(212, 146, zz(-8, 10, .7) + W('M-14 -16L14 14', '#E53935', 4), .8)),
  p27: () => wrap('mint', pan(2) + pp(PX('yusuf', { x: 62, y: 170, k: .94, f: 'yawn' })) + at(98, 84, fBat(0, 0, .8, .12), 1) + sandG(28, 78, .4) + at(182, 170, sofaX(), .78) + pp(PX('yusuf', { x: 180, y: 162, k: .84, f: 'laugh' })) + skyP(1, 128, 40, 30, 28)),
  p28: () => s0('pink', at(48, 96, duaI, 2.6), arrow(82, 90, 106, 90, 0), headOf('yusuf', 140, 136, .76), headOf('ygma', 200, 136, .76), heart(140, 36, 12), heart(200, 36, 12), star(170, 26, 9), star(170, 150, 11)),
  p29: () => s0('yel', letS(76, 172, 1.5, lnS(-84, 4) + T(isF() ? 'فَاطِمَة' : 'أَحْمَد', -4, -12, 20, '#1565C0')), headOf('me', 186, 160, 1.1), heart(186, 34, 0.1), at(140, 150, O.pen(), .001)),
  x0: () => roomL(clk(196, 40, 22, 3, 0), at(110, 172, sofaX(), 1.1), pp(PX('ahmad', { x: 110, y: 162, k: 1.12, f: 'yawn', L: [94, 92] }))),
  x1: () => sc('blue', pp(PX('ahmad', { x: 58, y: 174, k: 1.04, f: 'sad' })), bub(98, 26, 134, 82, 80, 84, bed(0, 32, .6, { w: 'gma', f: 'sad' }) + dHv(-34, -12, .5))),
  x2: () => sc('blue', pp(PX('ahmad', { x: 58, y: 174, k: 1.04, f: 'laugh', look: [1, 0], R: [80, 92] })), fPh(84, 106, .28, ''), bub(108, 14, 124, 84, 86, 84, headOf('mom', -34, 42, .56) + headOf('dad', 4, 42, .56) + fCal(42, 0, .9)), heart(120, 126, 11), ok(210, 124, 11)),
  x3: () => sc('mint', pp(PX('ahmad', { x: 62, y: 176, k: 1.06, f: 'laugh', look: [1, 0], R: [96, 108] })), bub(100, 18, 132, 72, 82, 80, T('أ ب ت', -14, 14, 38, '#1B5E20') + at(48, 0, ic1('thumb'), 1)), star(208, 130, 11), star(150, 130, 9)),
  x4: () => wrap('pink', pan(2) + pp(PX('ahmad', { x: 34, y: 170, k: .86, f: 'laugh', look: [1, 0], R: [60, 116] })) + at(64, 130, O.gift(), .34) + pp(PX('mom', { x: 92, y: 170, k: .84, f: 'laugh', look: [-1, 0], L: [70, 118] })) + pp(PX('ahmad', { x: 154, y: 170, k: .94, look: [1, 0], L: [146, 112], R: [168, 112] })) + bub(174, 42, 58, 56, 162, 92, headOf('mom', 0, 34, .56))),
  x5: () => roomL(dayN(204, 44, .66, '', '#78909C'), W('M222 46H188M196 38L186 46L196 54', '#E53935', 4), at(96, 172, sofaX(), 1.1), pp(PX('ahmad', { x: 96, y: 162, k: 1.12, f: 'yawn', L: [80, 92] })), at(204, 168, O.home(), .5)),
  x6: () => duo('blue', { w: 'ahmad', f: 'flat', say: [hF('ahmad'), fT('yawn'), [clk(0, 0, 14, 3, 0), 32], 'palm'], R: [98, 104] }, { w: 'umar' }),
  x7: () => duo('pch', { w: 'ahmad', f: 'worry', say: ['sorry', [clk(0, 0, 14, 9, 20), 32], '!'], R: [76, 108] }, { w: 'umar' }),
};
function sofaX() { return R(-46, -62, 92, 40, 12, '#5C6BC0') + R(-54, -44, 18, 40, 8, '#3F51B5') + R(36, -44, 18, 40, 8, '#3F51B5') + R(-40, -30, 80, 22, 6, '#7986CB') + W('M-40 -4V0M40 -4V0', '#37474F', 5); }
function sandG(x, y, k = 1) { return at(x, y, R(-26, -50, 52, 8, 2, '#8D6E63') + R(-26, 42, 52, 8, 2, '#8D6E63') + P('M-20 -42H20Q20 -14 4 0Q20 14 20 42H-20Q-20 14 -4 0Q-20 -14 -20 -42z', '#E1F5FE', '#78909C', 2.4) + P('M-13 -24H13Q10 -10 0 -2Q-10 -10 -13 -24z', '#FFB300') + P('M-16 40Q-10 22 0 20T16 40z', '#FFB300'), k); }
function sgT() { return [sandG(0, 0, .3), 26]; }
function sackF(x, y, k) { return at(x, y, P('M-34 -50H34L40 0H-40z', '#A1887F', '#6D4C41', 3) + C(-14, -54, 11, '#FB8C00') + C(10, -56, 11, '#E53935') + P('M-34 -50H34L36 -34H-36z', '#8D6E63'), k); }
function coinT() { return [coinS(4), 26]; }
function suN() { return [C(-8, 0, 8, '#FFB300') + W('M4 0H16M11 -5L16 0L11 5', '#E53935', 3.4), 42]; }
function deT() { return [exMini() && at(0, 17, exMini(), 1), 28]; }
function loopX(x, y) { return cal(x, y, .7, ''); }
function dskE(x, y) { return deskA(x, y, 46); }
return S;

/* পাঠ ১৭ : লাইব্রেরি */
const M = d => PX('me', Object.assign({ x: 62, y: 172, k: 1 }, d));
const hd1 = w => [headOf(w, 0, 42, .52), 34];
const oi = (n, k, w) => [o(n, 0, 16, k), w];
const libI = [libB(-19, -14, 38, 2, 14), 48], refI = oi('refb', .33, 30), novI = oi('novel', .34, 28), encI = oi('encyc', .34, 38), copI = oi('copier', .36, 42), catI = oi('catalog', .4, 42);
const weekI = [R(-17, -14, 34, 28, 3, '#fff', 'stroke="#546E7A" stroke-width="2.4"') + R(-17, -14, 34, 7, 2, '#43A047') + T('٧', 0, 12, 19, '#43A047'), 40];
const cardI = [cardL(0, 0, .52), 42], signI = [W('M-15 8H15', '#90A4AE', 3) + W('M-12 4q5 -14 8 -4t6 -2t8 0', '#1A237E', 3), 36], moneyI = [R(-16, -10, 32, 20, 2, '#A5D6A7', 'stroke="#2E7D32" stroke-width="2"') + C(0, 0, 6, '#fff', 'stroke="#2E7D32" stroke-width="2"'), 38];
const tafB = (x, y, k, t = 'تفسير') => at(x, y, o('book', 0, 0, 1) + R(-28, -74, 56, 26, 3, '#fff') + T(t, 0, -55, 16, '#1A237E'), k);
const roadB = (x, y, k) => at(x, y, o('book', 0, 0, 1) + R(-26, -52, 52, 40, 3, '#fff') + o('street', 0, -14, .38), k);
const rdI = [roadB(0, 16, .34), 30];
const S = {
  k0: () => roomL(libB(12, 22, 92, 3, 36), libB(136, 22, 92, 3, 36), table(70, 140, 100, 34), obk(120, 118, .4), chair(56, 176, .8, 1), chair(186, 176, .8, -1)),
  k1: () => roomL(libB(10, 18, 220, 2, 34), pp(PX('amin', { x: 120, y: 166, k: 1.02, f: 'laugh' })), deskA(120, 176, 120), o('books', 82, 130, .34), arrow(120, 2, 120, 20, 0)),
  k2: () => roomL(libB(34, 46, 172, 3, 36), signT(120, 24, 124, 'كُتُبٌ عَرَبِيَّةٌ')),
  k3: () => s0('blue', o('catalog', 120, 160, 1.6), lens(168, 110, 20, '')),
  k4: () => s0('yel', o('refb', 104, 160, 1.36), at(188, 74, ic1('!'), 2.4), star(188, 124, 12), star(206, 146, 8)),
  k5: () => s0('mint', o('encyc', 108, 160, 1.44), W('M196 26V160M189 26h14M189 160h14', '#E53935', 5)),
  k6: () => s0('lil', o('novel', 106, 164, 1.46), heart(192, 56, 17), star(194, 104, 11), star(42, 48, 9)),
  k7: () => s0('pch', [0, 1, 2].map(i => at(62 + i * 58, 156, R(-22, -96, 44, 96, 3, i === 0 ? '#E53935' : '#CFD8DC', 'stroke="rgba(0,0,0,.35)" stroke-width="2.4"') + T(['١', '٢', '٣'][i], 0, -36, 42, i === 0 ? '#fff' : '#90A4AE'), i === 0 ? 1.12 : .96)).join(''), arrow(62, 8, 62, 36, 0)),
  k8: () => s0('blue', o('book', 118, 160, 1.4), star(190, 40, 15), star(214, 72, 9), star(176, 78, 8), star(48, 44, 9), W('M194 110l12 -8M198 128h14', '#FFB300', 4)),
  k9: () => sc('yel', o('sheet', 158, 168, 1.34), R(122, 66, 72, 48, 3, '#fff', 'stroke="#90A4AE" stroke-width="2"') + o('street', 158, 110, .48), pp(M({ x: 52, look: [1, 0], R: [106, 102] })), `<g transform="translate(212 126) rotate(24) scale(.8)">${O.pen()}</g>`),
  k10: () => s0('mint', cardL(120, 92, 2.6)),
  k11: () => s0('pink', o('book', 58, 152, .86), dayS(128, 96), arrow(162, 96, 180, 96, 0), at(208, 96, moneyI[0], 1.7), no(208, 56, 12)),
  d0: () => roomL(libB(120, 22, 110, 3, 36), opn(40, 174, .96, '', '#B3E5FC'), pp(M({ x: 94, y: 174, k: .96, walk: 1, look: [1, 0] })), at(66, 34, shhI, 1.3)),
  d1: () => roomL(libB(10, 16, 220, 1, 30), table(116, 130, 112, 44), o('catalog', 176, 130, .86), pp(M({ x: 70, y: 176, look: [1, 0], R: [128, 112] })), lens(176, 84, 14, '')),
  d2: () => roomL(libB(128, 52, 100, 3, 32), signT(178, 30, 92, 'الْمَرَاجِعُ', 18, '#B71C1C'), pp(M({ x: 52, y: 176, k: .98, walk: 1, look: [1, 0] })), arrow(84, 132, 120, 132, 0)),
  d3: () => roomL(libB(126, 16, 104, 3, 38), (() => { const p = M({ x: 62, y: 176, k: 1.04, f: 'laugh', look: [1, -.2], R: [120, 98] }); return p.b + oldB(136, 126, .56) + p.a; })(), W('M156 76l8 -8M160 90h11', '#FFB300', 4)),
  d4: () => roomL(libB(10, 14, 220, 1, 32), chair(84, 174, 1.1, 1), pp(PX('me', { x: 84, y: 172, k: 1.02, sit: 1, look: [.7, .6], R: [138, 112] })), table(112, 130, 104, 44), obk(158, 98, .6), clk(214, 72, 14, 10, 10)),
  d5: () => roomL(pp(PX('amin', { x: 186, y: 168, k: .94, look: [-1, 0], f: 'laugh' })), deskA(186, 178, 84), o('encyc', 164, 132, .34), pp(M({ x: 56, y: 176, look: [1, 0], R: [92, 112], f: 'talk' })), bubI(66, 62, [encI, [dayN(0, 0, .42, '٧'), 34], hd1('me')], 1)),
  d6: () => roomL(pp(PX('amin', { x: 196, y: 168, k: .9, look: [-1, 0] })), table(90, 130, 144, 44), o('novel', 206, 130, .4), obk(150, 108, .46), pp(M({ x: 56, y: 176, look: [1, .4], R: [142, 112] })), `<g transform="translate(148 112) rotate(24) scale(.5)">${O.pen()}</g>`, cardL(104, 50, 1.0), arrow(134, 60, 180, 88, -.2)),
  d7: () => roomL(o('copier', 172, 172, 1.14), pp(M({ x: 60, y: 176, look: [1, .2], R: [116, 98] })), o('refb', 128, 118, .36), o('sheet', 172, 60, .32), o('sheet', 196, 60, .32), arrow(184, 86, 184, 68, 0)),
  d8: () => roomL(o('book', 64, 124, .98), at(64, 46, R(-28, -10, 56, 20, 2, '#fff', 'stroke="#E53935" stroke-width="3"') + W('M-18 0H18', '#1A237E', 4), 1), at(64, 98, R(-24, -9, 48, 18, 2, '#fff', 'stroke="#43A047" stroke-width="3"') + headOf('prof', -13, 20, .24) + W('M-2 0H18', '#1A237E', 3.4), 1), o('notebook', 178, 164, .92), W('M152 98H200', '#E53935', 5), W('M152 116H190', '#43A047', 5), `<g transform="translate(206 104) rotate(24) scale(.62)">${O.pen()}</g>`, arrow(104, 46, 148, 88, -.2), arrow(98, 100, 144, 114, 0)),
  d9: () => roomL(obk(60, 56, .82, '#26A69A'), T('١', 60, 46, 26, '#FB8C00'), arrow(110, 84, 144, 100, -.1), o('notebook', 186, 166, .84), W('M164 108H206M164 122H196', '#1A237E', 4.6), `<g transform="translate(208 106) rotate(24) scale(.6)">${O.pen()}</g>`, n1(24, 24, '١')),
  d10: () => roomL(libB(10, 14, 220, 1, 32), pp(PX('umar', { x: 170, y: 176, k: 1.02, look: [-1, 0], L: [148, 98] })), pp(M({ x: 96, y: 176, k: 1.02, look: [1, 0], f: 'talk', R: [134, 98] })), bubI(104, 62, [[tafB(0, 16, .34), 32], '?'], 1), at(210, 62, shhI, 1.1)),
  d11: () => roomL(o('refb', 176, 172, 1.0), pp(M({ x: 66, y: 176, k: 1.06, f: 'laugh', look: [1, 0], L: [46, 116], R: [92, 116] })), at(66, 32, bulb(0, 6, .9), 1), arrow(138, 110, 104, 84, .2), arrow(138, 130, 108, 110, .1), star(116, 60, 8), star(130, 44, 7)),
  d12: () => roomL(libB(10, 14, 100, 2, 34), chair(56, 176, .92, 1), pp(PX('me', { x: 56, y: 174, k: .88, sit: 1, look: [.6, .6], R: [96, 122] })), table(80, 138, 60, 36), obk(110, 112, .42), arrow(146, 108, 162, 108, 0), prT(196, 104, 1.05, 16.5)),
  d13: () => wrap('mint', pan(2) + libB(66, 52, 48, 3, 34) + pp(PX('me', { x: 36, y: 168, k: .74, look: [1, -.2], R: [70, 104] })) + o('refb', 74, 116, .24) + arrow(56, 70, 74, 80, -.2) + doorIn(150, 164, .68, 1) + pp(PX('me', { x: 200, y: 168, k: .78, walk: 1, look: [1, 0] }))),

  q0a: () => duo('blue', { w: 'umar', say: [tomI, 'go', '?'], R: [98, 100] }, { w: 'ahmad' }),
  q0b: () => duo('blue', { w: 'umar' }, { w: 'ahmad', say: [tomI, '>', libI], L: [144, 104] }),
  q1a: () => duo('yel', { w: 'umar', say: ['clock', 'book:.34', loopI, '?'], R: [98, 100] }, { w: 'ahmad', hold: 'book' }),
  q1b: () => duo('yel', { w: 'umar' }, { w: 'ahmad', say: [weekI, '>', 'book:.34', loopI], hold: 'book' }),
  q2a: () => duo('mint', { w: 'amin', say: [novI, loopI, '+', '?'], R: [98, 104] }, { w: 'ahmad' }),
  q2b: () => duo('mint', { w: 'amin' }, { w: 'ahmad', say: ['y', novI, '+', weekI] }),
  q3a: () => duo('lil', { w: 'umar', say: [holI, 'book:.34', '?'], R: [98, 100] }, { w: 'ahmad' }),
  q3b: () => duo('lil', { w: 'umar' }, { w: 'ahmad', f: 'laugh', say: [holI, '>', [at(0, 16, `<g transform="scale(.36)">${o('book', 0, 0, 1) + R(-26, -56, 52, 44, 3, '#fff') + P('M-20 -20Q0 -8 20 -20L14 -12H-14z', '#8D6E63') + R(-9, -34, 18, 13, 1, '#D7B98E') + W('M-22 -14q6 -5 11 0t11 0t11 0t11 0', '#29B6F6', 3)}</g>`), 32]] }),
  q4a: () => duo('pch', { w: 'mom', say: [hd1('umar'), 'go', hd1('ahmad'), '?'], R: [98, 104] }, { w: 'ahmad' }),
  q4b: () => duo('pch', { w: 'mom' }, { w: 'ahmad', say: ['y', hd1('umar'), 'go', prI(16.5)] }),
  q5a: () => duo('blue', { w: 'dad', say: ['clock', 'books:.36', loopI, '?'], R: [98, 104] }, { w: 'ahmad' }),
  q5b: () => duo('blue', { w: 'dad' }, { w: 'ahmad', say: [[at(-26, 0, dC('#CFD8DC')) + at(0, 0, dC('#CFD8DC')) + at(26, 0, dC('#43A047', 1)), 80], 'books:.36'] }),
  q6a: () => duo('yel', { w: 'umar', say: [[o('sheet', 0, 16, .34), 28], `<g>${qm(0, 13, 34)}</g>`], R: [98, 100] }, { w: 'ahmad' }),
  q6b: () => strt({}, pp(PX('ahmad', { x: 66, y: 140, k: .86, f: 'talk', look: [1, 0], R: [90, 72] })), pp(PX('gpa', { x: 164, y: 140, k: .84, look: [-1, 0], f: 'laugh' })), bubI(76, 66, ['wave', 's'], 1)),
  q7a: () => duo('mint', { w: 'mom', say: ['book:.34', '#١٢٣', '?'], R: [98, 104] }, { w: 'ahmad' }),
  q7b: () => sc('mint', (() => { const p = PX('ahmad', { x: 120, y: 184, k: 1.16, f: 'laugh', L: [66, 118], R: [174, 118] }); return p.b + o('book', 58, 126, .52) + o('novel', 182, 126, .52) + p.a; })(), at(120, 24, C(0, 0, 15, '#FB8C00') + T('٢', 0, 9, 24, '#fff'), 1)),
  q8a: () => duo('pch', { w: 'umar', say: ['pen:.34', '>', hd1('umar'), '?'], R: [98, 116] }, { w: 'ahmad' }),
  q8b: () => duo('pch', { w: 'umar', f: 'laugh', R: [98, 116] }, { w: 'ahmad', f: 'laugh', give: 'pen', say: ['y', ':)'] }),
  q9a: () => duo('lil', { w: 'yusuf', say: [hd1('amin'), 'bread:.36', 'y', '?'], R: [98, 100] }, { w: 'ahmad' }),
  q9b: () => roomL(libB(12, 24, 80, 3, 34), at(166, 84, C(0, 0, 50, '#fff', 'stroke="#E53935" stroke-width="10"') + o('bread', -10, 14, .5) + o('juice', 22, 20, .34) + W('M-34 -34L34 34', '#E53935', 9), 1)),

  c0a: () => cm('ok', pp(PX('amin', { x: 200, y: 172, k: .84, look: [-1, 0], f: 'laugh', L: [172, 110] })) + pp(PX('yusuf', { x: 116, y: 174, k: .84, f: 'talk', look: [1, 0], R: [144, 116] })) + o('book', 160, 124, .3) + bubI(124, 76, ['book:.34', 'palm'], 1)),
  c0b: () => cm('no', libB(120, 62, 36, 2, 34) + pp(PX('yusuf', { x: 182, y: 154, k: .74, walk: 1, look: [1, 0] })) + o('book', 200, 124, .28), { by: 106 }),
  c1a: () => cm('ok', pp(PX('yusuf', { x: 160, y: 176, k: 1.04, f: 'talk', R: [164, 94] })) + at(210, 70, spkI(), .8) + arrow(210, 88, 210, 112, 0)),
  c1b: () => cm('no', pp(PX('yusuf', { x: 156, y: 164, k: .88, f: 'talk' })) + W('M176 82q14 14 0 30M188 72q24 24 0 50M200 62q32 34 0 70', '#E53935', 4), { by: 108 }),
  c2a: () => cm('ok', dayS(118, 62) + pp(PX('yusuf', { x: 130, y: 176, k: .8, look: [1, 0], R: [162, 118], f: 'laugh' })) + o('book', 168, 128, .32) + pp(PX('amin', { x: 210, y: 174, k: .78, look: [-1, 0], L: [184, 114] }))),
  c2b: () => cm('no', o('book', 146, 140, .5) + dayS(184, 90) + clk(180, 132, 14, 9, 0), { by: 106 }),
  c3a: () => cm('ok', obk(146, 66, .42, '#26A69A') + arrow(160, 106, 176, 122, 0) + o('sheet', 200, 172, .5) + pp(PX('yusuf', { x: 110, y: 176, k: .7, look: [1, 0], R: [134, 122] }))),
  c3b: () => cm('no', obk(142, 78, .3, '#26A69A') + [0, 1, 2, 3].map(i => o('sheet', 170 + i * 10, 140 - i * 4, .46)).join('') + arrow(150, 74, 172, 72, -.3), { by: 106 }),
  c4a: () => cm('ok', chair(150, 174, 1.1, 1) + pp(PX('yusuf', { x: 150, y: 172, k: 1.0, sit: 1, f: 'laugh', look: [1, 0] })) + clk(210, 74, 17, 4, 10) + P('M210 74V60A14 14 0 0 1 222 67z', 'rgba(67,160,71,.6)')),
  c4b: () => cm('no', obk(166, 74, .8, '#26A69A') + W('M136 96H160M136 106H156', '#E53935', 4) + `<g transform="translate(164 100) rotate(24) scale(.66)">${O.pen()}</g>`, { by: 106 }),

  r0a: () => duo('blue', { w: 'yusuf', say: [[tafB(0, 16, .34), 32], libI, '?'], R: [98, 100] }, { w: 'amin' }),
  r0b: () => roomL(pp(PX('amin', { x: 44, y: 174, k: .96, f: 'talk', look: [1, 0], R: [84, 96] })), libB(108, 60, 54, 3, 34), libB(176, 60, 54, 3, 34), signT(135, 38, 54, 'تَفْسِيرٌ', 16), signT(203, 38, 54, 'حَدِيثٌ', 16, '#5C6BC0'), arrow(135, 2, 135, 20, 0)),
  r1a: () => duo('yel', { w: 'yusuf', say: ['palm', refI, '>', copI], R: [98, 100] }, { w: 'amin' }),
  r1b: () => duo('yel', { w: 'yusuf' }, { w: 'amin', f: 'laugh', say: ['y', copI, 'thumb'] }),
  r2a: () => duo('mint', { w: 'yusuf', say: ['palm', novI, loopI], R: [98, 116] }, { w: 'amin' }),
  r2b: () => duo('mint', { w: 'yusuf' }, { w: 'amin', say: ['y', novI, '+', weekI] }),
  r3a: () => duo('pch', { w: 'ahmad', say: ['book:.34', 'palm', hd1('umar')], R: [98, 116] }, { w: 'umar', hold: 'book' }),
  r3b: () => duo('pch', { w: 'ahmad', f: 'laugh', R: [98, 116] }, { w: 'umar', f: 'laugh', give: 'book', say: [':)', weekI, loopI] }),
};
function oldB(x, y, k) { return at(x, y, O.book().replace(/#26A69A|#00897B|#00796B/gi, '#A1887F') + W('M-22 -70l10 8l-6 10M14 -20l12 -8M-20 -10l8 -8', '#5D4037', 3.4), k); }
function dayS(x, y) { return at(x, y, R(-26, -24, 52, 48, 4, '#fff', 'stroke="#546E7A" stroke-width="3"') + R(-26, -24, 52, 12, 3, '#EF5350') + [0, 1, 2].map(j => [0, 1, 2, 3].map(i => R(-20 + i * 11, -7 + j * 10, 7, 7, 1, '#CFD8DC')).join('')).join('') + C(6, 6, 8, 'none', 'stroke="#43A047" stroke-width="3"'), 1); }
function dC(c, st) { return R(-11, -13, 22, 26, 3, '#fff', `stroke="${c}" stroke-width="2.6"`) + R(-11, -13, 22, 7, 2, c) + (st ? star(0, 4, 6) : ''); }
/* কথোপকথন */
const G = (A, B) => roomL(libB(84, 18, 72, 3, 30), pp(PX('amin', { x: 192, y: 168, k: .92, look: [-1, 0], f: B.f || (B.say ? 'talk' : ''), L: B.L || [162, 122] })), deskA(192, 178, 84), pp(PX('ahmad', { x: 50, y: 176, k: 1, look: [1, 0], f: A.f || (A.say ? 'talk' : ''), R: A.R || (A.say ? [88, 104] : undefined) })), A.it || '', A.say ? bubI(62, 66, A.say, 1) : '', B.say ? bubI(184, 58, B.say, -1) : '');
Object.assign(S, {
  g0: () => G({ say: ['wave', 'seek', rdI] }, {}),
  g1: () => G({}, { say: ['wave', catI, 'seek', hd1('amin')] }),
  g2: () => G({ f: 'laugh', say: [duaI, 'h'] }, {}),
  g3: () => G({}, { say: [rdI, '>', refI, '#١'] }),
  g4: () => G({ say: [rdI, '>', 'home:.34', '?'] }, {}),
  g5: () => G({}, { say: ['n', '>', copI, '?', 'book:.34'] }),
  g6: () => G({ say: [copI, '#١', '+', novI, '?'] }, {}),
  g7: () => G({}, { f: 'laugh', say: [novI, weekI] }),
  g8: () => G({ say: [weekI, '>', loopI, '?'] }, {}),
  g9: () => G({}, { say: ['y', loopI, '#١', '!', moneyI] }),
  g10: () => G({ f: 'laugh', say: [novI, '>', libI, 'y'] }, {}),
  g11: () => G({}, { say: [cardI, 'pen:.34', signI] }),
  g12: () => G({ say: ['clock', libI, [padlock(0, -2, .66), 24], '?'] }, {}),
  g13: () => G({}, { say: [[at(0, 0, prI(17.5)[0]), 52], [shhI, 34], libI] }),
  p0: () => sc('yel', o('sheet', 168, 170, 1.2), o('street', 168, 112, .44), pp(M({ x: 56, look: [1, 0], R: [104, 104] })), at(56, 30, tomI[0], 1.2), `<g transform="translate(214 128) rotate(24) scale(.7)">${O.pen()}</g>`),
  p1: () => sc('mint', at(36, 44, dC('#43A047'), 1.6), W('M60 44H176', '#90A4AE', 4, 'stroke-dasharray="7 7"'), at(204, 44, dC('#E53935', 1), 1.8), n1(118, 44, '٣٠'), table(108, 132, 120, 40), o('books', 196, 132, .56), o('papers', 144, 132, .42), pp(M({ x: 58, f: 'laugh', look: [1, 0], R: [116, 112] }))),
  p2: () => wrap('blue', R(92, 14, 136, 104, 3, '#fff', 'stroke="#90A4AE" stroke-width="3"') + [0, 1, 2, 3].map(j => C(108, 34 + j * 22, 6, 'none', 'stroke="#43A047" stroke-width="3"') + W(`M122 ${34 + j * 22}H${206 - j * 12}`, '#3949AB', 4)).join('') + C(160, 14, 4.6, '#E53935') + pp(M({ x: 58, y: 172, look: [1, -.4], R: [98, 72] }))),
  p3: () => strt({ road: 0, far: 0 }, at(178, 126, R(-52, -80, 104, 80, 2, '#FFF3E0', 'stroke="#8D6E63" stroke-width="2.4"') + P('M-58 -80L0 -106L58 -80z', '#8D6E63') + libB(-44, -68, 34, 2, 26) + libB(10, -68, 34, 2, 26) + R(-8, -34, 16, 34, 1, '#5D4037'), 1), dayN(38, 44, .84, 'السَّبْت'), ['me', 'umar', 'cousin'].map((w, i) => pp(PX(w, { x: 30 + i * 34, y: 172, k: .72, walk: 1, look: [1, 0] }))).join('')),
  p4: () => roomL(table(84, 130, 90, 44), o('catalog', 128, 130, .8), ['umar', 'me', 'cousin'].map((w, i) => pp(PX(w, { x: 26 + i * 26, y: 178, k: .76, look: [1, 0] }))).join(''), pp(PX('amin', { x: 206, y: 174, k: .94, f: 'talk', look: [-1, 0], L: [166, 96] })), lens(128, 86, 13, '')),
  p5: () => wrap('pch', pan(3) + o('encyc', 42, 156, .7) + headOf('amin', 106, 162, .58) + no(130, 146, 11) + o('encyc', 120, 98, .34) + arrow(140, 82, 152, 82, 0) + o('copier', 198, 162, .58) + o('sheet', 198, 104, .4)),
  p6: () => s0('lil', winS('night', 18, 20, 46, 38), bed(120, 174, 1.2, { w: 'me', f: 'laugh' }), o('novel', 118, 112, .5), o('lamp', 212, 118, .56), heart(150, 50, 11)),
  p7: () => roomL(libB(10, 14, 220, 1, 30), E(120, 156, 84, 18, '#A1887F', 'stroke="#6D4C41" stroke-width="2.4"'), pp(PX('umar', { x: 70, y: 150, k: .84, look: [1, 0], f: 'talk', R: [92, 88] })), pp(PX('me', { x: 122, y: 146, k: .88, look: [-1, 0], L: [106, 88] })), pp(PX('cousin', { x: 176, y: 150, k: .84, look: [-1, .4] })), E(120, 158, 88, 18, '#A1887F', 'stroke="#6D4C41" stroke-width="2.4"'), at(28, 66, shhI, 1.2), at(214, 66, spkI(1), 1.2), no(214, 92, 9)),
  p8: () => sc('mint', dayN(40, 46, .84, 'الْأَحَد'), table(60, 134, 168, 38), pp(PX('me', { x: 104, y: 176, k: 1.0, look: [.8, .7], R: [178, 110] })), table(60, 134, 168, 38), obk(118, 106, .46, '#26A69A'), o('notebook', 186, 136, .46), `<g transform="translate(192 104) rotate(24) scale(.5)">${O.pen()}</g>`),
  p9: () => sc('yel', dayN(38, 46, .84, 'الِاثْنَيْن'), prT(102, 50, .9, 16.5), pp(PX('me', { x: 84, y: 172, k: .94, look: [1, .2], R: [116, 112] })), pp(PX('umar', { x: 180, y: 172, k: .94, look: [-1, .2], L: [148, 112], f: 'laugh' })), o('notebook', 132, 134, .46)),
  p10: () => sc('pch', table(96, 132, 136, 40), pp(PX('mom', { x: 52, y: 172, k: .94, f: 'laugh', look: [1, 0], R: [104, 104] })), o('tea', 128, 132, .4), steam(120, 92), o('tea', 164, 132, .4), o('sweets', 204, 132, .46)),
  p11: () => wrap('blue', dayN(38, 46, .84, 'الثُّلَاثَاء') + pp(PX('me', { x: 84, y: 172, k: .94, f: 'talk', look: [1, 0], R: [112, 108] })) + pp(PX('prof', { x: 188, y: 172, k: .98, f: 'talk', look: [-1, 0], L: [152, 104] })) + bubI(94, 70, [qmI(), qmI(), qmI()], 1) + at(206, 40, bulb(0, 6, .8), 1)),
  p12: () => wrap('mint', pan(2) + dayN(94, 60, .5, 'الْأَرْبِعَاء') + o('bank', 62, 116, .62) + pp(PX('me', { x: 42, y: 168, k: .58 })) + pp(PX('dad', { x: 82, y: 168, k: .52 })) + o('resto', 180, 116, .6) + [160, 200].map((x, i) => headOf(['me', 'dad'][i], x, 164, .4)).join('') + plt(180, 162, .66, o('meat', 0, -4, .3))),
  p13: () => roomL(dayN(38, 42, .84, 'الْخَمِيس'), pp(PX('amin', { x: 196, y: 168, k: .9, look: [-1, 0], L: [166, 116] })), deskA(196, 178, 80), (() => { const p = M({ x: 78, y: 176, f: 'laugh', look: [1, 0], R: [128, 112] }); return p.b + o('novel', 138, 126, .36) + p.a; })(), at(120, 38, moneyI[0], 1.3), no(142, 52, 10)),
  p14: () => wrap('yel', pan(3) + dayN(42, 56, .46, 'الْجُمُعَة', '#43A047') + o('mosque', 42, 160, .58) + sofaB(120, 158, .56) + (() => { const p = PX('me', { x: 120, y: 152, k: .62, sit: 1, f: 'sleep' }); return p.b + p.a; })() + pp(PX('gma', { x: 212, y: 166, k: .62, f: 'laugh', look: [-1, 0], L: [198, 128] })) + pp(PX('me', { x: 182, y: 166, k: .6, f: 'laugh', look: [1, 0], R: [196, 128] })) + heart(198, 66, 9)),
  p15: () => sc('lil', o('sheet', 164, 168, 1.0), at(214, 46, dC('#E53935', 1), 1.5), pp(M({ x: 58, y: 180, k: 1.14, f: 'worry', look: [1, -.2], R: [74, 106] })), qm(112, 74, 54)),
  p16: () => s0('mint', [0, 1, 2, 3, 4, 5].map(i => at(28 + i * 30, 150 - i * 0, R(-11, -14 - i * 14, 22, 14 + i * 14, 2, i === 5 ? '#43A047' : '#81C784', 'stroke="#2E7D32" stroke-width="1.6"') + C(0, 12, 6, '#fff', 'stroke="#43A047" stroke-width="2"') + W('M-3 12l2 2 4 -4', '#43A047', 2), 1)).join(''), at(210, 110, duaI, 1.8), arrow(24, 112, 150, 44, -.1), star(180, 40, 12)),
  p17: () => wrap('blue', pan(3) + o('sheet', 40, 146, .56) + W('M24 136q6 -12 9 -4t8 -3t10 1', '#1A237E', 3.2) + `<g transform="translate(58 128) rotate(24) scale(.44)">${O.pen()}</g>` + headOf('prof', 104, 172, .54) + o('papers', 128, 110, .5) + arrow(120, 116, 108, 128, 0) + pp(PX('me', { x: 198, y: 168, k: .76, f: 'laugh', L: [188, 126], R: [208, 126] })) + o('papers', 198, 146, .3)),
});
function qmI() { return [qm(0, 13, 34), 18]; }
Object.assign(S, {
  x0: () => duo('blue', { w: 'umar' }, { w: 'ahmad', say: [tomI, '>', 'mosque:.36'], L: [144, 104] }),
  x1: () => duo('lil', { w: 'umar' }, { w: 'ahmad', f: 'laugh', say: [holI, '>', novI, 's'] }),
  x2: () => duo('pch', { w: 'mom' }, { w: 'ahmad', say: ['y', hd1('umar'), 'go', prI(13)] }),
  x3: () => duo('pch', { w: 'umar', say: ['notebook:.34', '>', hd1('umar'), '?'], R: [98, 116] }, { w: 'ahmad' }),
  x4: () => duo('blue', { w: 'yusuf', say: [refI, libI, '?'], R: [98, 100] }, { w: 'amin' }),
  x5: () => duo('pch', { w: 'ahmad', say: ['pen:.34', 'palm', hd1('umar')], R: [98, 116] }, { w: 'umar', hold: 'pen' }),
  x6: () => roomL(libB(10, 14, 100, 2, 34), chair(56, 176, .92, 1), pp(PX('me', { x: 56, y: 174, k: .88, sit: 1, look: [.6, .6], R: [96, 122] })), table(80, 138, 60, 36), obk(110, 112, .42), arrow(146, 108, 162, 108, 0), R(166, 62, 68, 78, 6, '#7E57C2'), prT(196, 104, .92, 17.5)),
  x7: () => sc('mint', (() => { const p = PX('ahmad', { x: 100, y: 184, k: 1.16, f: 'laugh', R: [154, 118] }); return p.b + o('book', 164, 128, .56) + p.a; })(), at(120, 24, C(0, 0, 15, '#FB8C00') + T('١', 0, 9, 24, '#fff'), 1)),
});
return S;

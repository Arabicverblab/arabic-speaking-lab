/* পাঠ ১৬ : ক্লাসরুম */
const M = d => PX('me', Object.assign({ x: 62, y: 172, k: 1 }, d));
const hd1 = w => [headOf(w, 0, 42, .52), 34];
const bdI = [wbd(-18, -14, 36, 24, wln(-13, -8, 26, 2, '#3949AB', 8)), 46], teachI = [headOf('prof', -14, 40, .48) + wbd(6, -13, 24, 20, wln(9, -7, 18, 2, '#3949AB', 7)), 64];
const ex16 = (x, y, s = 20) => T('اُكْتُبُوا', x, y, s, '#3949AB');
const nahw = (x, y, k) => at(x, y, o('book', 0, 0, 1) + R(-26, -74, 52, 26, 3, '#fff') + T('نحو', 0, -54, 20, '#1A237E'), k);
const tafs = (x, y, k) => at(x, y, o('book', 0, 0, 1) + R(-28, -74, 56, 26, 3, '#fff') + T('تفسير', 0, -55, 16, '#1A237E'), k);
const seats3 = (y, k, ws, d = {}) => ws.map((w, i) => dskS(w, 44 + i * 76, y, k, Object.assign({ look: [0, -.6] }, d[i] || {}))).join('');
const attS = (x, y, k, a) => at(x, y, R(-34, -92, 68, 92, 4, '#8D6E63') + R(-28, -84, 56, 78, 2, '#fff') + R(-12, -98, 24, 12, 3, '#CFD8DC') + a, k);
const rowsA = ['ahmad', 'umar', 'cousin', 'brother'].map((w, i) => headOf(w, -17, -54 + i * 18, .24) + W(`M-6 ${-73 + i * 18}h14`, '#78909C', 3) + at(18, -74 + i * 18, C(0, 0, 5.4, i === 3 ? '#E53935' : '#43A047') + (i === 3 ? W('M-2 -2L2 2M2 -2L-2 2', '#fff', 1.8) : W('M-2.4 0l2 2 3 -4', '#fff', 1.8)), 1)).join('');
const S = {
  k0: () => roomC(wbd(66, 20, 108, 52, wln(80, 34, 80, 3, '#90A4AE', 12)), winS('day', 12, 26, 36, 40), clk(212, 42, 17, 9, 0), [36, 92, 148, 204].map(x => dskS2(x, 132, .62)).join(''), [28, 92, 156, 220].map(x => dskS2(x, 174, .8)).join('')),
  k1: () => roomC(wbd(36, 24, 168, 92), arrow(120, 160, 120, 134, 0)),
  k2: () => roomC(R(24, 18, 192, 8, 3, '#546E7A'), R(32, 26, 176, 92, 0, '#E3F2FD', 'stroke="#263238" stroke-width="5"'), o('book', 74, 104, .62), wln(116, 54, 74, 4, '#5C6BC0', 14), W('M32 126H208M32 121v10M208 121v10', '#E53935', 4), R(110, 140, 20, 12, 3, '#37474F'), C(120, 146, 4, '#81D4FA')),
  k3: () => roomC(wbd(110, 20, 116, 70, wln(124, 36, 88, 4, '#3949AB', 13)), pp(PX('prof', { x: 70, y: 174, k: 1.08, f: 'talk', look: [.4, 0], R: [122, 82] })), arrow(70, 6, 70, 26, 0)),
  k4: () => roomC(dskS('me', 72, 172, 1.08, { look: [1, 0], R: [108, 104] }), dskS('umar', 172, 172, 1.08, { f: 'laugh', look: [-1, 0] }), arrow(172, 8, 172, 34, 0), heart(120, 60, 9)),
  k5: () => roomC(wbd(70, 12, 100, 30, wln(84, 21, 72, 2, '#90A4AE', 10)), [44, 120, 196].map((x, i) => dskS(['umar', 'maryam', 'ahmad'][i], x, 112, .62, { f: 'laugh' })).join(''), R(6, 62, 228, 54, 8, 'none', 'stroke="#FB8C00" stroke-width="5" stroke-dasharray="12 7"'), [28, 92, 156, 220].map(x => dskS2(x, 144, .56)).join(''), [20, 88, 152, 224].map(x => dskS2(x, 176, .62)).join(''), at(16, 62, C(0, 0, 13, '#FB8C00') + T('١', 0, 8, 22, '#fff'), 1)),
  k6: () => roomC(winS('dawn', 14, 24, 52, 44), clk(212, 38, 17, 9, 0), wbd(94, 18, 92, 48, wln(106, 30, 68, 3, '#3949AB', 12)), pp(PX('prof', { x: 120, y: 142, k: .74, f: 'talk', R: [150, 72] })), [36, 88, 152, 206].map((x, i) => pp(PX(['umar', 'maryam', 'cousin', 'ahmad'][i], { x, y: 196, k: .74, look: [0, -1] }))).join('')),
  k7: () => s0('blue', o('book', 74, 156, 1.0), openBig(), star(204, 34, 14), star(180, 22, 8), star(222, 62, 8)),
  k8: () => sc('pink', nahw(156, 166, 1.24), heart(212, 44, 17), pp(M({ x: 58, f: 'laugh', look: [1, 0], R: [106, 108] }))),
  k9: () => wrap('mint', pan(2) + headOf('ahmad', 62, 178, .66) + bub(24, 46, 76, 50, 62, 104, qm(0, 16, 54)) + headOf('prof', 180, 178, .66) + bub(142, 46, 76, 50, 180, 104, at(-14, 0, ic1('y'), 1) + at(16, 2, bulb(0, 4, .7), 1))),
  k10: () => roomC(wbd(24, 20, 192, 92, ex16(120, 78, 42)), W('M66 94H174', '#E53935', 4), arrow(206, 156, 184, 124, 0), `<g transform="translate(212 150) rotate(-40) scale(.6)">${O.pen()}</g>`),
  k11: () => sc('yel', o('notebook', 158, 164, 1.3), pp(M({ x: 54, f: 'laugh', look: [1, 0], R: [106, 104] })), heart(214, 34, 9), `<g transform="translate(206 128) rotate(24) scale(.7)">${O.pen()}</g>`),
  k12: () => roomC(E(120, 142, 92, 26, '#A1887F', 'stroke="#6D4C41" stroke-width="2.4"'), pp(PX('umar', { x: 50, y: 150, k: .84, look: [1, .2] })), pp(PX('cousin', { x: 190, y: 150, k: .84, look: [-1, .2] })), pp(PX('me', { x: 120, y: 142, k: .92, f: 'laugh' })), E(120, 146, 92, 24, '#A1887F', 'stroke="#6D4C41" stroke-width="2.4"'), o('notebook', 92, 152, .3), obk(146, 132, .3), W('M24 40Q120 -8 216 40', '#43A047', 4, 'stroke-dasharray="8 7"')),
  k13: () => s0('blue', attS(120, 172, 1.72, rowsA)),
  d0: () => roomC(clk(34, 38, 21, 8, 45), wbd(90, 22, 108, 50, wln(104, 36, 80, 3, '#90A4AE', 12)), [104, 164, 216].map(x => dskS2(x, 140, .64)).join(''), pp(M({ x: 52, y: 174, k: .92, f: 'laugh', walk: 1, look: [1, 0] })), ok(216, 40, 13), speed(4, 122, .8)),
  d1: () => roomC(opn(38, 172, .96, '', '#B3E5FC'), pp(M({ x: 78, y: 174, k: .94, f: 'talk', look: [1, 0], R: [104, 92] })), [150, 206].map((x, i) => dskS(['umar', 'cousin'][i], x, 168, .84, { f: 'laugh', look: [-1, 0], L: [x - 20, 90] })).join(''), bubI(88, 62, ['wave', 's'], 1)),
  d2: () => roomC(wbd(70, 12, 100, 34, wln(84, 22, 72, 2, '#90A4AE', 11)), dskS('me', 82, 130, .82, { f: 'laugh', look: [1, 0] }), dskS('umar', 156, 130, .82, { look: [-1, 0] }), [30, 92, 152, 214].map(x => dskS2(x, 174, .66)).join(''), at(24, 100, C(0, 0, 14, '#FB8C00') + T('١', 0, 8, 22, '#fff'), 1)),
  d3: () => roomC(table(110, 132, 116, 40), o('bagopen', 184, 132, .74), (() => { const p = M({ x: 66, look: [1, .2], L: [104, 88], R: [136, 80] }); return p.b + o('notebook', 108, 92, .46) + `<g transform="translate(142 84) rotate(30) scale(.62)">${at(0, 40, O.pen(), 1)}</g>` + p.a; })(), arrow(178, 60, 152, 48, .3)),
  d4: () => roomC(dskS('me', 70, 172, 1.08, { look: [1, 0], R: [122, 104] }), phoneP(158, 158, 1.0, R(-28, -110, 56, 98, 3, '#263238') + at(0, -62, C(0, 0, 16, 'none', 'stroke="#E53935" stroke-width="5"') + W('M0 -20V-4', '#263238', 9) + W('M0 -20V-4', '#E53935', 5), 1)), bigHand(172, 104)),
  d5: () => roomC(pp(PX('prof', { x: 54, y: 172, k: .98, f: 'talk', look: [1, 0], R: [90, 116] })), attS(96, 136, .44, rowsA), dskS('me', 176, 172, 1.0, { f: 'talk', look: [-1, 0], R: [206, 76] }), bubI(168, 58, ['up', 'y', hd1('me')], -1)),
  d6: () => roomC(pp(PX('prof', { x: 196, y: 172, k: .96, f: 'talk', look: [-1, 0] })), dskS('me', 66, 172, 1.08, { f: 'flat', look: [1, 0], R: [72, 98] }), eye(116, 74), gaze(96, 84, 168, 76), at(24, 40, hushI, 1.3)),
  d7: () => roomC(wbd(108, 16, 120, 88, ex16(168, 56, 28) + wln(124, 74, 88, 2, '#90A4AE', 12)), pp(PX('prof', { x: 60, y: 172, k: 1.02, f: 'talk', look: [.6, 0], R: [124, 78] })), arrow(18, 40, 44, 40, 0), n1(30, 66, '١')),
  d8: () => roomC(wbd(128, 14, 102, 60, wln(142, 30, 74, 3, '#3949AB', 14)), pp(PX('prof', { x: 190, y: 172, k: .8, f: 'talk', look: [-1, 0] })), dskS('me', 60, 172, 1.08, { look: [1, -.3], R: [84, 74] }), W('M160 100q-10 8 0 18M148 94q-15 14 0 30', '#7E57C2', 4), gaze(88, 74, 126, 48), eye(104, 48)),
  d9: () => roomC(table(20, 134, 200, 40), obk(150, 96, .72), pp(PX('me', { x: 70, y: 176, k: 1.06, look: [1, .7], R: [160, 104] })), `<g transform="translate(168 100) rotate(24) scale(.62)">${O.pen()}</g>`, bub(108, 8, 84, 44, 92, 78, bdI[0])),
  d10: () => roomC(pp(PX('prof', { x: 200, y: 172, k: .9, look: [-1, 0] })), dskS('me', 72, 172, 1.08, { f: 'worry', look: [1, 0], R: [104, 58] }), bub(114, 8, 96, 48, 96, 82, at(-20, 0, T('اُكْتُبُوا', 0, 7, 19, '#3949AB'), 1) + qm(30, 14, 40))),
  d11: () => roomC(pp(PX('umar', { x: 46, y: 154, k: .86, f: 'talk', look: [1, 0], R: [76, 100] })), pp(PX('cousin', { x: 194, y: 154, k: .86, f: 'talk', look: [-1, 0], L: [164, 100] })), pp(PX('me', { x: 120, y: 146, k: .92, f: 'talk' })), E(120, 148, 96, 24, '#A1887F', 'stroke="#6D4C41" stroke-width="2.4"'), obk(120, 132, .4), bub(18, 6, 56, 38, 50, 60, qm(0, 12, 34)), bub(92, 2, 56, 36, 120, 52, at(0, 2, bulb(0, 3, .56), 1)), bub(166, 6, 56, 38, 190, 60, ic1('y'))),
  d12: () => roomC(pp(M({ x: 58, y: 172, k: .98, f: 'laugh', look: [1, 0], L: [40, 120], R: [96, 112] })), o('papers', 34, 146, .36), o('sheet', 106, 128, .3), [148, 206].map((x, i) => dskS(['umar', 'cousin'][i], x, 170, .86, { f: 'laugh', look: [-1, 0] })).join(''), o('sheet', 206, 131, .22), arrow(100, 74, 132, 74, -.3)),
  d13: () => wrap('lil', pan(2) + clk(98, 60, 13, 10, 30) + pp(PX('prof', { x: 88, y: 168, k: .72, f: 'laugh', look: [-1, 0] })) + pp(PX('me', { x: 34, y: 168, k: .74, f: 'laugh', look: [1, 0], R: [42, 126] })) + heart(60, 72, 9) + doorIn(152, 164, .7, 1) + pp(PX('me', { x: 202, y: 168, k: .78, walk: 1, look: [1, 0] }))),

  q0a: () => duo('blue', { w: 'yusuf', say: [E(0, -3, 7, 8, '#78909C') + P('M-13 14Q-12 3 0 3T13 14z', '#78909C'), [nahw(0, 16, .34), 30], '?'], R: [98, 100] }, { w: 'ahmad' }),
  q0b: () => roomC(wbd(112, 18, 112, 78, T('نحو', 168, 70, 38, '#3949AB')), pp(PX('prof', { x: 62, y: 172, k: 1.04, f: 'laugh', look: [.5, 0], R: [122, 78] })), arrow(62, 4, 62, 24, 0)),
  q1a: () => duo('yel', { w: 'mom', say: [[o('chairo', 0, 16, .34), 26], bdI, '?'], R: [98, 100] }, { w: 'ahmad' }),
  q1b: () => roomC(wbd(70, 12, 100, 34, wln(84, 22, 72, 2, '#90A4AE', 11)), dskS2(48, 126, .74), dskS('ahmad', 120, 126, .82, { f: 'laugh', R: [142, 74] }), dskS2(192, 126, .74), [30, 92, 152, 214].map(x => dskS2(x, 174, .66)).join(''), at(204, 66, C(0, 0, 14, '#FB8C00') + T('١', 0, 8, 22, '#fff'), 1)),
  q2a: () => duo('mint', { w: 'umar', say: [['<g opacity=".6">' + o('calw', 0, 16, .34) + '</g>', 34], teachI, '?'], R: [98, 100] }, { w: 'ahmad' }),
  q2b: () => duo('mint', { w: 'umar' }, { w: 'ahmad', f: 'laugh', say: ['y', hd1('ahmad'), bdI] }),
  q3a: () => duo('pch', { w: 'prof', say: [[o('chairo', 0, 16, .34), 26], 'n', '?'], R: [98, 104] }, { w: 'umar' }),
  q3b: () => roomC(dskS('umar', 48, 170, .96, { look: [1, 0], R: [84, 100] }), dskS2(124, 170, .96), dskS('cousin', 200, 170, .96, { look: [-1, 0] }), headOf('yusuf', 120, 92, .66), no(144, 60, 11)),
  q4a: () => duo('lil', { w: 'prof', say: [hd1('yusuf'), 'n', '?'], R: [98, 104] }, { w: 'umar' }),
  q4b: () => s0('sky', R(0, 140, 240, 40, 0, '#A5D6A7'), trainS(100, 164, .8, { in: [null, 'yusuf', null] }), at(204, 96, o('mango', 0, 24, .5), 1), pinM(204, 60, 1.0), arrow(150, 60, 180, 48, -.2)),
  q5a: () => duo('pink', { w: 'umar', say: ['h', 'books:.36', '?'], R: [98, 100] }, { w: 'ahmad' }),
  q5b: () => sc('pink', nahw(148, 166, 1.0), tafs(208, 166, .8), heart(148, 56, 15), heart(208, 76, 11), pp(PX('ahmad', { x: 52, y: 172, k: 1, f: 'laugh', look: [1, 0], R: [96, 108] }))),
  q6a: () => duo('blue', { w: 'mom', say: [[at(-22, 0, headOf('umar', 0, 34, .4)) + at(0, 0, headOf('ahmad', 0, 34, .4)) + at(22, 0, headOf('cousin', 0, 34, .4)), 70], 'wide', '?'].map(t => t === 'wide' ? [W('M-13 0H13M-8 -6L-14 0L-8 6M8 -6L14 0L8 6', '#43A047', 4), 30] : t), R: [98, 104] }, { w: 'ahmad' }),
  q6b: () => roomC(pp(PX('ahmad', { x: 74, y: 160, k: .92, f: 'laugh', look: [.5, 0] })), pp(PX('umar', { x: 120, y: 156, k: .9 })), pp(PX('cousin', { x: 166, y: 160, k: .92, look: [-.5, 0] })), E(120, 160, 74, 18, '#A1887F', 'stroke="#6D4C41" stroke-width="2.4"'), W('M52 34V26H188V34', '#FB8C00', 4), at(120, 24, C(0, 0, 14, '#FB8C00') + T('٣', 0, 8, 22, '#fff'), 1)),
  q7a: () => duo('yel', { w: 'dad', say: ['bulb', 'calw:.34', '?'].map(t => t === 'bulb' ? [bulb(0, 4, .62), 30] : t), R: [98, 104] }, { w: 'ahmad' }),
  q7b: () => duo('yel', { w: 'dad' }, { w: 'ahmad', f: 'talk', say: [hd1('prof'), '>', [at(-22, 0, headOf('umar', 0, 34, .4)) + at(0, 0, headOf('ahmad', 0, 34, .4)) + at(22, 0, headOf('cousin', 0, 34, .4)), 70], '!'] }),
  q8a: () => duo('mint', { w: 'prof', say: [bdI, [bulb(0, 4, .62), 28], '?'], R: [98, 104] }, { w: 'umar' }),
  q8b: () => duo('mint', { w: 'prof' }, { w: 'umar', f: 'laugh', say: ['y', [bulb(0, 4, .62), 28], 'thumb'] }),
  q9a: () => duo('lil', { w: 'dad', say: [hd1('prof'), ':)', ':(', '?'], R: [98, 104] }, { w: 'umar' }),
  q9b: () => roomC(wbd(86, 14, 142, 50, ex16(158, 50, 30)), pp(PX('prof', { x: 52, y: 172, k: 1.0, f: 'laugh', look: [1, 0], R: [92, 66] })), [128, 172, 216].map((x, i) => pp(PX(['umar', 'ahmad', 'cousin'][i], { x, y: 176, k: .62, look: [-1, 0], R: [x + 14, 100] })) + qm(x + 2, 100, 22)).join(''), at(60, 24, bulb(0, 4, .6), 1)),

  r0a: () => duo('pch', { w: 'umar', say: ['palm', loopI, bdI], R: [98, 100] }, { w: 'prof' }),
  r0b: () => duo('pch', { w: 'umar' }, { w: 'prof', f: 'talk', say: ['y', earI, earI, earI, '!'], L: [144, 104] }),
  r1a: () => roomC(dskS('ahmad', 62, 172, 1.04, { f: 'talk', look: [1, 0], R: [92, 62] }), pp(PX('prof', { x: 190, y: 172, k: .94, look: [-1, 0] })), bubI(74, 64, [[qm(0, 13, 34), 24], '>', 'y', '?'], 1)),
  r1b: () => roomC(dskS('ahmad', 62, 172, 1.04, { look: [1, 0], R: [92, 62] }), pp(PX('prof', { x: 190, y: 172, k: .94, f: 'laugh', look: [-1, 0], L: [150, 104] })), bubI(182, 58, ['y', [qm(0, 13, 34), 24]], -1)),
  r2a: () => duo('blue', { w: 'prof', say: [spkI(), 'up', earI], R: [98, 104] }, { w: 'umar', f: 'flat' }),
  r2b: () => duo('blue', { w: 'prof' }, { w: 'umar', f: 'talk', say: ['sorry', 'book:.34', [bulb(0, 4, .62), 28], 'y'] }, { over: W('M160 82q-8 8 0 16M148 76q-13 14 0 30', '#7E57C2', 4) }),
  r3a: () => duo('yel', { w: 'ahmad', say: ['notebook:.36', 'palm', hd1('umar')], R: [98, 116] }, { w: 'umar', hold: 'notebook' }),
  r3b: () => duo('yel', { w: 'ahmad', f: 'laugh', R: [98, 116] }, { w: 'umar', f: 'laugh', give: 'notebook', say: [':)', 'h'] }),
};
function openBig() { return open(160, 100, 1.0, { c: '#26A69A' }); }
/* আদেশ ও নিষেধ */
const A_ = {
  open: (w, x, y, k) => { const p = PX(w, { x, y, k, f: 'laugh', look: [0, .6], L: [x - 17 * k, y - 50 * k], R: [x + 17 * k, y - 50 * k] }); return p.b + obk(x, y - 50 * k, .3 * k / .66, ['#FFA726', '#26A69A', '#5C6BC0'][Math.round(x) % 3]) + p.a; },
  ear: (w, x, y, k) => pp(PX(w, { x, y, k, look: [-1, 0], L: [x - 22 * k, y - 76 * k] })),
  write: (w, x, y, k) => { const p = PX(w, { x, y, k, look: [0, .7], L: [x - 14 * k, y - 48 * k], R: [x + 16 * k, y - 56 * k] }); return p.b + o('notebook', x, y - 26 * k, .34 * Math.sqrt(k / .66)) + `<g transform="translate(${x + 18 * k} ${y - 54 * k}) rotate(24) scale(${.42 * k / .66})">${O.pen()}</g>` + p.a; },
  look: (w, x, y, k) => pp(PX(w, { x, y, k, look: [-.6, -1] })) + eye(x, y - 116 * k),
  talk: (w, x, y, k, i) => pp(PX(w, { x, y, k, f: 'talk', look: [i === 2 ? -1 : 1, 0], R: [x + 20 * k, y - 66 * k] })) + bub(x - 20, y - 154 * k - (k > .8 ? 0 : 4), 40, 32, x, y - 108 * k, [qm(0, 11, 30), at(0, 2, bulb(0, 2, .46), 1), ic1('y')][i % 3]),
  come: (w, x, y, k) => pp(PX(w, { x, y, k, walk: 1, f: 'laugh', look: [1, 0] })),
};
const wv = W('M66 84q8 9 0 18M76 76q14 16 0 34', '#7E57C2', 4);
Object.assign(S, {
  c0a: () => cmG('ok', 3, A_.open), s0: () => cmG('ok', 1, A_.open),
  c0b: () => cmG('no', 3, A_.open, { over: clk(160, 46, 12, 9, 0) }),
  c1a: () => cmG('ok', 3, A_.ear, { over: wv }), s1: () => cmG('ok', 1, A_.ear, { over: wv }),
  c1b: () => cmG('no', 3, (w, x, y, k, i) => pp(PX(w, { x: 118 + i * 42, y: 158, k: .6, f: 'talk', look: [i === 2 ? -1 : 1, 0] })) + (i < 2 ? bub(116 + i * 44, 66, 40, 26, 122 + i * 42, 104, spkI()) : '')),
  c2a: () => cmG('ok', 3, A_.write, { over: wbd(116, 14, 88, 34, T('اُكْتُبُوا', 160, 38, 20, '#3949AB')) }), s2: () => cmG('ok', 1, A_.write),
  c2b: () => cmG('no', 3, (w, x, y, k, i) => i === 1 ? o('notebook', 150, 160, .86) + `<g transform="translate(184 128) rotate(24) scale(.9)">${O.pen().replace(/#[0-9A-Fa-f]{6}/g, c => /1E88E5|1565C0|42A5F5|3949AB|1A237E|0D47A1|2196F3|5C6BC0/i.test(c) ? '#E53935' : c)}</g>` + W('M132 100H168M132 114H160', '#E53935', 4) : ''),
  c3a: () => cmG('ok', 3, A_.look, { over: wbd(118, 14, 84, 38, wln(130, 26, 60, 2, '#3949AB', 13)) }), s3: () => cmG('ok', 1, A_.look, { over: at(76, 60, ic1('!'), 1.2) }),
  c3b: () => cmG('no', 3, (w, x, y, k, i) => { const X = 118 + i * 42, p = PX(w, { x: X, y: 160, k: .62, look: [0, .8], L: [X - 9, 122], R: [X + 9, 122] }); return p.b + o('phone', X, 134, .24) + p.a; }),
  c4a: () => cmG('ok', 3, A_.talk), s4: () => cmG('ok', 1, A_.talk),
  c4b: () => cmG('no', 3, (w, x, y, k, i) => { const X = 118 + i * 42; return pp(PX(w, { x: X, y: 160, k: .62, f: 'flat', look: [0, .4] })); }, { over: clk(160, 80, 10, 9, 0) + at(130, 82, hushI, .8) + at(190, 82, hushI, .8) }),
  c5a: () => cmG('ok', 3, A_.come, { over: clk(160, 38, 20, 8, 30) }), s5: () => cmG('ok', 1, A_.come, { over: clk(110, 60, 20, 8, 30) }),
  c5b: () => cmG('no', 3, (w, x, y, k, i) => { const X = 118 + i * 42; return dskS2(X, 156, .62) + T('؟', X, 96, 24, '#E53935'); }),
});
/* কথোপকথন */
const cls = (say, d = {}) => roomC(wbd(150, 10, 82, 44, wln(160, 22, 62, 3, '#90A4AE', 11)), pp(PX('prof', { x: 44, y: 172, k: .98, f: d.f || 'talk', look: [1, 0], R: d.R || [80, 100] })), dskS('ahmad', 136, 172, .82, Object.assign({ look: [-1, 0] }, d.a)), dskS('umar', 200, 172, .82, Object.assign({ look: [-1, 0] }, d.u)), d.over || '', bubI(54, 62, say, 1));
const stu = (i, say, d = {}) => roomC(wbd(150, 10, 82, 44, wln(160, 22, 62, 3, '#90A4AE', 11)), pp(PX('prof', { x: 44, y: 172, k: .98, look: [1, 0], f: d.f || '' })), dskS('ahmad', 136, 172, .82, Object.assign({ look: [-1, 0] }, i !== 1 ? { f: 'talk', L: d.L || [114, 84] } : {})), dskS('umar', 200, 172, .82, Object.assign({ look: [-1, 0] }, i !== 0 ? { f: 'talk', R: [220, 84] } : {})), d.over || '', bubI(i === 1 ? 194 : 142, 88, say, -1, d.top || 8));
const tri = () => [at(-22, 0, headOf('umar', 0, 34, .4)) + at(0, 0, headOf('ahmad', 0, 34, .4)) + at(22, 0, headOf('cousin', 0, 34, .4)), 70];
Object.assign(S, {
  g0: () => cls(['wave', 's']),
  g1: () => stu(2, ['wave', 'wave', 's', 'h']),
  g2: () => cls([[o('chairo', 0, 16, .34), 26], 'n:phone', [obk(0, -7, .28), 40]]),
  g3: () => cls([[o('chairo', 0, 16, .34), 26], 'n', '?']),
  g4: () => stu(1, [hd1('yusuf'), '>', [o('train', 0, 14, .4), 58]]),
  g5: () => cls(['book:.34', [T('اُكْتُبُوا', 0, 7, 19, '#3949AB'), 50], tri(), earI]),
  g6: () => roomC(wbd(74, 14, 156, 104, W('M152 18V114', '#90A4AE', 2.4) + T('اُكْتُبْ', 190, 44, 25, '#3949AB') + headOf('ahmad', 190, 128, .56) + T('اُكْتُبُوا', 112, 44, 25, '#E53935') + [headOf('umar', 92, 116, .4), headOf('ahmad', 112, 116, .4), headOf('cousin', 132, 116, .4)].join('')), pp(PX('prof', { x: 38, y: 174, k: .98, f: 'talk', look: [1, 0], R: [76, 90] }))),
  g7: () => roomC(wbd(86, 10, 144, 56, T('اُكْتُبُوا', 158, 50, 36, '#3949AB')), C(127, 40, 13, 'none', 'stroke="#E53935" stroke-width="4"'), qm(104, 50, 34), pp(PX('prof', { x: 44, y: 172, k: .94, look: [1, 0] })), dskS('ahmad', 150, 172, .94, { f: 'worry', look: [-.4, -1], L: [122, 90] })),
  g8: () => roomC(wbd(86, 10, 144, 56, T('اُكْتُبُوا', 158, 50, 36, '#3949AB')), C(127, 40, 13, 'none', 'stroke="#E53935" stroke-width="4"'), pp(PX('prof', { x: 48, y: 172, k: .98, f: 'laugh', look: [.6, 0], R: [100, 66] })), at(120, 104, `<g transform="rotate(24) scale(.42)">${O.pen()}</g>`, 1), ok(144, 104, 10), at(178, 104, spkI(1), 1), no(206, 104, 10), dskS('ahmad', 178, 184, .7, { look: [-1, -1] })),
  g9: () => stu(0, [[bulb(0, 4, .62), 28], duaI, 'h']),
  g10: () => cls([tri(), 'pencil:.34', bdI], { f: 'laugh' }),
  g11: () => stu(1, ['notebook:.34', '?', bdI]),
  g12: () => cls(['y', 'notebook:.34', [spkI(1), 34]]),
  g13: () => cls(['thumb', 's', tri(), 'sheet:.34', '!'], { f: 'laugh', a: { f: 'laugh' }, u: { f: 'laugh' } }),
  p0: () => roomC(winS('day', 20, 24, 52, 46), clk(120, 46, 25, 2, 0), wbd(170, 22, 56, 40, wln(178, 32, 40, 3, '#90A4AE', 10)), pp(PX('prof', { x: 196, y: 150, k: .7, f: 'talk', look: [-1, 0] })), [32, 86, 140].map((x, i) => dskS(['umar', 'cousin', 'ahmad'][i], x, 174, .76, { look: [1, 0] })).join('')),
  p1: () => wrap('blue', pan(2) + doorIn(36, 164, .72, 1) + ['umar', 'ahmad', 'cousin'].map((w, i) => pp(PX(w, { x: 66 + i * 19, y: 168, k: .54, walk: 1, look: [1, 0] }))).join('') + [150, 180, 210].map((x, i) => dskS(['umar', 'ahmad', 'cousin'][i], x, 118, .44)).join('') + [150, 180, 210].map((x, i) => dskS(['brother', 'jar', 'yusuf'][i], x, 164, .44, i === 1 ? { glasses: 0 } : {})).join('')),
  p2: () => roomC(wbd(56, 10, 128, 48, wln(74, 24, 92, 3, '#3949AB', 13)), dskS('ahmad', 84, 142, .88, { f: 'laugh', look: [1, 0] }), dskS('umar', 158, 142, .88, { f: 'laugh', look: [-1, 0] }), [30, 92, 152, 214].map(x => dskS2(x, 180, .6)).join(''), at(26, 96, C(0, 0, 14, '#FB8C00') + T('١', 0, 8, 22, '#fff'), 1)),
  p3: () => roomC(pp(PX('prof', { x: 44, y: 172, k: .98, f: 'talk', look: [1, 0], R: [80, 100] })), dskS('ahmad', 136, 172, .82, { look: [0, .6] }), o('notebook', 136, 134, .24), dskS('umar', 200, 172, .82, { look: [0, .6] }), o('notebook', 200, 134, .24), bubI(54, 62, ['wave', 'notebook:.34', 'pencil:.34', 'calw:.36'], 1)),
  p4: () => roomC(pp(PX('prof', { x: 58, y: 174, k: 1.04, f: 'talk', look: [1, .3], R: [104, 108] })), attS(152, 160, 1.28, rowsA)),
  p5: () => wrap('pch', pan(2) + hd('brother', { f: 'sad' }, 62, 124, 1.0) + R(20, 146, 84, 22, 8, '#90CAF9') + at(94, 92, `<g transform="rotate(38)">${R(-3, -24, 6, 40, 3, '#fff', 'stroke="#90A4AE" stroke-width="1.6"') + R(-1.4, -4, 2.8, 20, 1, '#E53935') + C(0, 18, 5.5, '#E53935')}</g>`, 1) + n1(30, 58, '١') + at(196, 74, o('train', 0, 0, .56), 1) + arrow(196, 86, 230, 86, 0) + pp(PX('yusuf', { x: 150, y: 168, k: .72, f: 'sad', look: [1, 0], R: [174, 112] })) + no(206, 116, 11)),
  p6: () => roomC(o('calw', 48, 100, .7), arrow(84, 72, 110, 72, 0), wbd(122, 24, 104, 78, T('نحو', 174, 78, 40, '#3949AB'))),
  p7: () => roomC(R(84, 12, 146, 82, 0, '#E3F2FD', 'stroke="#263238" stroke-width="5"'), T('اُكْتُبُوا', 158, 38, 22, '#3949AB') + T('اِفْتَحُوا', 158, 62, 22, '#00796B') + T('اِسْتَمِعُوا', 158, 86, 20, '#E53935'), pp(PX('prof', { x: 44, y: 174, k: 1.0, f: 'talk', look: [1, 0], R: [84, 76] })), [126, 172, 216].map((x, i) => pp(PX(['umar', 'ahmad', 'maryam'][i], { x, y: 200, k: .7, look: [0, -1] }))).join('')),
  p8: () => roomC(wbd(10, 14, 76, 34, wln(20, 24, 56, 2, '#3949AB', 11)), winS('day', 184, 20, 46, 54), dskS('umar', 40, 172, .84, { look: [-.4, -1] }), dskS('ahmad', 108, 172, .84, { look: [0, .8], R: [120, 128] }), o('notebook', 104, 133, .24), dskS('cousin', 184, 172, .9, { look: [1, -1] }), gaze(196, 88, 206, 62)),
  p9: () => roomC(winS('day', 188, 16, 42, 48), pp(PX('prof', { x: 52, y: 172, k: 1.0, f: 'laugh', look: [1, 0], R: [92, 96] })), dskS('cousin', 178, 172, .98, { f: 'wow', look: [-1, 0] }), bubI(62, 62, ['!', 'eye', hd1('cousin')], 1)),
  p10: () => roomC(pp(PX('prof', { x: 40, y: 172, k: .92, f: 'laugh', look: [1, 0] })), bub(80, 8, 152, 96, 62, 76, `<g transform="scale(1)">${R(-34, -40, 100, 78, 0, '#FFCC80', 'stroke="#8D6E63" stroke-width="2"') + [-28, -14, 0, 14, 28].map((y, j) => W(`M-34 ${y}H66`, '#E6A65A', 1.6)).join('') + T('الْجَوَابُ', 16, 8, 24, '#1A237E') + pp(PX('cousin', { x: -50, y: 40, k: .56, look: [1, 0], R: [-30, 8] }))}</g>`), dskS('cousin', 190, 176, .74, { f: 'wow', look: [-1, 0] })),
  p11: () => roomC(pp(PX('prof', { x: 40, y: 168, k: .9, f: 'laugh', look: [1, 0] })), ['umar', 'ahmad', 'maryam'].map((w, i) => pp(PX(w, { x: 88 + i * 38, y: 172, k: .74, f: 'laugh' }))).join(''), pp(PX('cousin', { x: 208, y: 172, k: .84, f: 'laugh', look: [-1, 0], L: [194, 100], R: [222, 100] })), [[70, 40], [120, 28], [168, 36], [212, 44]].map(([x, y]) => at(x, y, C(0, 0, 11, '#FFCA28') + W('M-6 -2l4 -2M2 -4l4 2M-6 2q6 8 12 0', '#5D4037', 2.4), 1)).join('')),
  p12: () => roomC(pp(PX('prof', { x: 40, y: 172, k: .94, f: 'talk', look: [1, 0], R: [80, 108] })), o('sheet', 90, 118, .4), [128, 168, 210].map((x, i) => pp(PX(['umar', 'ahmad', 'cousin'][i], { x, y: 162, k: .68, look: [-1, 0] })) + '').join(''), E(170, 160, 62, 15, '#A1887F', 'stroke="#6D4C41" stroke-width="2.4"'), [144, 170, 196].map(x => o('sheet', x, 164, .2)).join(''), bubI(50, 66, [tri(), [qm(0, 13, 32), 22], [spkI(1), 34]], 1)),
  p13: () => wrap('mint', pan(3) + headOf('umar', 42, 166, .62) + at(42, 70, ic1('mind'), 1.5) + headOf('ahmad', 104, 168, .5) + headOf('cousin', 138, 168, .5) + bub(88, 46, 32, 34, 102, 98, qm(0, 11, 28)) + bub(124, 58, 32, 32, 138, 98, ic1('y')) + obk(198, 134, .36) + `<g transform="translate(202 134) rotate(24) scale(.5)">${O.pen()}</g>` + headOf('maryam', 198, 122, .56)),
  p14: () => roomC(pp(PX('umar', { x: 72, y: 162, k: .9, f: 'laugh', look: [1, 0], R: [106, 104] })), pp(PX('cousin', { x: 118, y: 154, k: .84, f: 'laugh', look: [1, 0] })), E(96, 162, 66, 16, '#A1887F', 'stroke="#6D4C41" stroke-width="2.4"'), o('sheet', 96, 164, .3), pp(PX('ahmad', { x: 198, y: 172, k: .96, walk: -1, f: 'laugh', look: [-1, 0], L: [168, 104] })), arrow(212, 40, 160, 40, 0)),
  p15: () => roomC(table(40, 134, 160, 40), pp(PX('umar', { x: 66, y: 172, k: .96, f: 'worry', look: [.6, .6], L: [52, 116] })), pp(PX('ahmad', { x: 184, y: 172, k: .96, f: 'laugh', look: [-1, 0], L: [142, 98] })), table(40, 134, 160, 40), o('notebook', 88, 136, .44), W('M78 108L98 120M98 108L78 120', '#E53935', 4), o('eraser', 136, 108, .36), bubI(178, 58, ['s', 'n', '>', [bulb(0, 4, .62), 28]], -1)),
  p16: () => roomC(clk(212, 34, 17, 10, 55), pp(PX('prof', { x: 40, y: 172, k: .94, look: [1, 0] })), dskS('cousin', 156, 172, 1.0, { f: 'talk', look: [-1, 0], R: [186, 62] }), bub(70, 8, 84, 52, 140, 82, qm(-20, 16, 44) + qm(4, 18, 50) + qm(28, 16, 44))),
  p17: () => roomC(pp(PX('prof', { x: 46, y: 172, k: 1.02, f: 'laugh', look: [1, 0], R: [88, 92] })), dskS('umar', 122, 170, .66, { f: 'flat' }), dskS('ahmad', 166, 170, .66, { f: 'flat' }), dskS('cousin', 212, 170, .7, { f: 'laugh', look: [-1, 0] }), bubI(56, 60, ['thumb', 's', hd1('cousin')], 1)),
  p18: () => roomC(pp(PX('prof', { x: 60, y: 172, k: 1.06, f: 'laugh', look: [1, 0], R: [104, 84] })), bub(116, 16, 112, 78, 92, 84, qm(-22, 24, 64) + star(26, 0, 22))),
  p19: () => roomC(wbd(104, 14, 126, 84, ex16(168, 46, 25) + T('اِسْمَعُوا', 168, 82, 25, '#E53935')), pp(PX('prof', { x: 58, y: 174, k: 1.04, f: 'talk', look: [1, 0], R: [122, 88] })), `<g transform="translate(126 78) rotate(-60) scale(.42)">${O.pen()}</g>`, star(222, 116, 9)),
  p20: () => roomC(clk(196, 44, 22, 11, 0), wbd(92, 20, 74, 44), pp(PX('prof', { x: 58, y: 174, k: 1.02, f: 'talk', look: [1, 0], L: [34, 106], R: [94, 106] })), at(196, 104, stopI, 1.5), o('bag', 140, 160, .5)),
  p21: () => cls([[obk(0, -7, .28), 40], loopI, '+', 'sheet:.34', '!'], {}),
  p22: () => s0('sky', R(0, 124, 240, 56, 0, '#4FC3F7'), waves(60, 160), waves(170, 166), W('M0 128Q100 84 190 122', '#8D6E63', 13), W('M0 100Q100 56 190 96', '#6D4C41', 4), [20, 60, 100, 140, 176].map(x => W(`M${x} ${[121, 110, 105, 107, 116][[20, 60, 100, 140, 176].indexOf(x)]}v-26`, '#6D4C41', 3)).join(''), ['umar', 'ahmad', 'cousin'].map((w, i) => pp(PX(w, { x: 46 + i * 42, y: 112 - (i === 1 ? 4 : i === 2 ? 5 : 0), k: .6, f: 'laugh', walk: 1, look: [1, 0] }))).join(''), R(190, 118, 50, 62, 0, '#A5D6A7'), o('resto', 210, 122, .5)),
  x0: () => roomC(wbd(70, 12, 100, 34, wln(84, 22, 72, 2, '#90A4AE', 11)), dskS('me', 82, 130, .82, { f: 'laugh', look: [1, 0] }), dskS('yusuf', 156, 130, .82, { look: [-1, 0] }), [30, 92, 152, 214].map(x => dskS2(x, 174, .66)).join(''), at(24, 100, C(0, 0, 14, '#FB8C00') + T('١', 0, 8, 22, '#fff'), 1)),
  x1: () => roomC(dskS('yusuf', 48, 170, .96, { look: [1, 0], R: [84, 100] }), dskS('cousin', 200, 170, .96, { look: [-1, 0] }), dskS2(124, 170, .96), headOf('umar', 120, 92, .66), no(144, 60, 11)),
});
return S;

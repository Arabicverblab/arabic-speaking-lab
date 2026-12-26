/* পাঠ ৩ : ব্যাগ */
const inBag = (...a) => a.map(([n, x, k, r]) => o(n, x, -62, k, r)).join('');
const water = (x, y1, y2) => W(`M${x} ${y1}V${y2}`, '#4FC3F7', 8);
const night = (x, y, k) => o('moon', x, y, k);
const sun7 = () => cal(0, 1, .62, 7);
const jeans = (inr = '') => R(38, 18, 164, 150, 10, '#3F6EA8') + W('M38 40H202', '#FFB74D', 2.4, 'stroke-dasharray="7 5"') + inr;
const S = {
  k0: () => s0('blue', jeans(P('M76 66H164V118L120 142L76 118z', '#5B8AC6', '#FFB74D', 3) + W('M76 78H164', '#FFB74D', 2.4, 'stroke-dasharray="7 5"') + C(82, 72, 3.4, '#FFB74D') + C(158, 72, 3.4, '#FFB74D')), arrow(214, 34, 168, 60, .15)),
  k1: () => s0('pch', R(20, 34, 200, 116, 14, '#FF7043'), R(20, 82, 200, 20, 0, '#5D4037'), Array.from({ length: 13 }, (_, i) => R(24 + i * 9.4, i % 2 ? 84 : 91, 6, 9, 1, '#FFD54F')).join(''), P('M146 82H220V68H156z', '#FF8A65') + P('M146 102H220V116H156z', '#FF8A65') + P('M146 82L220 68V116L146 102z', '#6D2A12'), R(136, 80, 20, 24, 5, '#FFC107'), R(140, 102, 11, 30, 5, '#FFB300'), C(145.5, 122, 3, '#FF7043'), arrow(176, 146, 156, 126, .1)),
  k2: () => big('yel', 'key', 1.3),
  k3: () => big('mint', 'phone', 1.35),
  k4: () => s0('lil', shadow(120, 160, 70), o('charger', 84, 152, 1.15), o('phone', 176, 154, .9), arrow(84, 10, 84, 26, 0)),
  k5: () => big('blue', 'hanky', 1.4),
  k6: () => { const p = PX('me', { x: 60, y: 172, k: 1.1, f: 'laugh', look: [.7, .1], R: [118, 112], L: [58, 118] }); return sc('mint', p.b, shadow(170, 166, 40), o('bag', 170, 164, 1.02), p.a, heart(204, 44, 11)); },
  k7: () => big('yel', 'wallet', 1.6),
  k8: () => s0('blue', shadow(120, 152, 70), R(36, 40, 168, 108, 11, '#fff', 'stroke="#90A4AE" stroke-width="3"'), P('M36 66V51a11 11 0 0 1 11 -11H193a11 11 0 0 1 11 11v15z', '#26A69A'), R(48, 76, 52, 62, 5, '#E3F2FD'), headOf('me', 74, 171, .82), W('M190 84H118M190 102H132M190 120H124', '#90A4AE', 6)),
  k9: () => big('pch', 'glasses', 1.5),
  k10: () => big('sky', 'umbrella', 1.3, [[28, 40], [60, 24], [196, 30], [220, 64], [24, 92], [214, 110]].map(([x, y]) => W(`M${x} ${y}l-5 12`, '#29B6F6', 5)).join('')),
  k11: () => big('mint', 'bottle', 1.35),
  k12: () => big('yel', 'lunch', 1.6),

  d0: () => s0('pch', `<g transform="translate(120 88) rotate(158)">${o('bagopen', 0, 42, .92)}</g>`, o('book', 84, 170, .42, -24), o('notebookc', 134, 172, .4, 18), o('pencil', 176, 168, .5, 62), o('key', 48, 166, .36), arrow(200, 62, 196, 118, -.15), arrow(36, 62, 42, 112, .15)),
  d1: () => { const p = PX('me', { x: 56, y: 172, k: 1.05, look: [1, .4], R: [120, 100], L: [98, 116] }); return sc('mint', table(96, 126, 136, 44), p.b, o('books', 140, 126, .62), o('notebooks', 196, 126, .56), p.a, star(140, 62, 9), star(200, 50, 9)); },
  d2: () => s0('blue', o('bagopen', 120, 168, 1.08, 0, inBag(['book', -14, .5, -6])), o('redbook', 156, 74, .52, 10), bigHand(172, 50), arrow(74, 24, 104, 78, .15)),
  d3: () => s0('yel', R(34, 40, 172, 134, 16, '#FF7043'), P('M34 76Q120 104 206 76V56a16 16 0 0 0 -16 -16H50a16 16 0 0 0 -16 16z', '#F4511E'), o('pen', 98, 146, .72, -4), o('pencil', 124, 146, .72, 3), R(70, 112, 100, 62, 10, '#FFAB91', 'stroke="#F4511E" stroke-width="3"'), o('pen', 152, 104, .7, 6), bigHand(162, 42), arrow(152, 108, 152, 126, 0)),
  d4: () => s0('blue', o('tap', 104, 88, .86), water(119.5, 48, 100), o('bottle0', 120, 170, .9), P('M103 128H137V166Q137 169 133 169H107Q103 169 103 166z', '#4FC3F7'), bigHand(140, 142), arrow(74, 164, 74, 128, 0, '#1E88E5')),
  d5: () => s0('mint', o('phone', 158, 158, 1.05, 0, R(-22, -90, 44, 76, 3, '#263238') + R(-13, -66, 24, 34, 4, 'none', 'stroke="#fff" stroke-width="3"') + R(-5, -71, 8, 5, 1, '#fff') + R(-9, -48, 16, 13, 1, '#66BB6A') + P('M3 -62L-6 -48H0L-3 -38L7 -52H1z', '#FFD54F')), W('M70 86C70 140 90 160 120 164T158 160', '#546E7A', 5), R(46, 38, 48, 48, 8, '#fff', 'stroke="#90A4AE" stroke-width="2"'), C(62, 62, 4, '#90A4AE'), C(78, 62, 4, '#90A4AE'), R(54, 48, 32, 38, 7, '#ECEFF1', 'stroke="#90A4AE" stroke-width="2"'), P('M74 54L62 70H70L66 82L78 65H71z', '#FFB300')),
  d6: () => s0('pch', R(20, 34, 200, 116, 14, '#FF7043'), R(20, 82, 200, 20, 0, '#5D4037'), Array.from({ length: 17 }, (_, i) => R(24 + i * 9.4, i % 2 ? 84 : 91, 6, 9, 1, '#FFD54F')).join(''), P('M182 82H220V72H190z', '#FF8A65') + P('M182 82L220 70V114L182 102z', '#6D2A12'), R(172, 80, 20, 24, 5, '#FFC107'), R(176, 102, 11, 24, 5, '#FFB300'), bigHand(184, 122, 1), arrow(60, 58, 164, 58, 0)),
  d7: () => { const p = PX('me', { x: 62, y: 172, k: 1.1, f: 'worry', look: [1, .5], R: [118, 132], L: [58, 74] }); return sc('yel', table(120, 128, 112, 44), o('books', 196, 128, .5), pp(p), lens(140, 106, 17, ''), bub(86, 6, 76, 46, 78, 60, at(-15, 0, o('key', 0, 16, .32)) + qm(18, 12, 34))); },
  d8: () => { const p = PX('me', { x: 60, y: 172, k: 1.1, f: 'wow', look: [.8, -.6], R: [98, 70] }); return sc('blue', pp(p), bulb(28, 32, .8), shelf(130, 110, 100, { h: 36, gap: [2, 6] }), GL(180, 92, 24), o('key', 182, 110, .4), R(130, 110, 100, 8, 2, WOOD), arrow(182, 26, 182, 60, 0)); },
  d9: () => { const p = PX('me', { x: 62, y: 168, k: 1.05, look: [1, -.3], R: [128, 88] }); return sc('mint', shelf(142, 106, 90, { h: 38, gap: [0, 3] }), p.b, o('key', 132, 104, .42), p.a, arrow(158, 56, 100, 52, .22)); },
  d10: () => s0('lil', o('gcase', 116, 166, 1.35), P('M56 122Q58 88 116 88T176 122z', '#7986CB') + E(116, 122, 60, 9, '#283593'), o('glasses', 120, 116, .9, -8), bigHand(170, 72), arrow(44, 108, 50, 56, -.15)),
  d11: () => { const p = PX('me', { x: 108, y: 174, k: 1.45, look: [.3, 0], R: [120, 96] }); return s0('sky', strap(p, 108, 174, 1.45), arrow(202, 150, 176, 92, .2)); },
  d12: () => { const p = PX('me', { x: 74, y: 172, k: 1.15, f: 'laugh', R: [126, 106] }); return sc('sky', p.b, o('umbrella', 146, 128, 1.02), p.a, W('M204 28l-5 12M222 60l-5 12M196 70l-5 12M30 26l-5 12M16 62l-5 12', '#29B6F6', 5), ok(212, 128, 14)); },

  q0a: () => duo('blue', { w: 'yusuf', say: ['bag', '?'], point: [104, 118] }, { w: 'ahmad' }, { mid: o('bag', 142, 170, .48) }),
  q0b: () => s0('blue', o('bagopen', 120, 170, 1.15, 0, inBag(['book', -22, .5, -10], ['notebookc', 4, .56, 2], ['redbook', 24, .46, 12], ['notebookc', -6, .4, -4]))),
  q1a: () => { const p = PX('yusuf', { x: 66, y: 172, k: 1.1, f: 'wow', look: [1, .1], L: [34, 116], R: [104, 116] }); return sc('yel', pp(p), bub(110, 12, 96, 58, 90, 68, at(-20, 0, o('key', 0, 21, .42)) + qm(24, 14, 42))); },
  q1b: () => s0('yel', jeans(P('M76 76H164V128L120 152L76 128z', '#5B8AC6', '#FFB74D', 3)), GL(120, 66, 30), o('key', 124, 98, .78), P('M76 76H164V128L120 152L76 128z', '#5B8AC6', '#FFB74D', 3), W('M76 88H164', '#FFB74D', 2.4, 'stroke-dasharray="7 5"'), arrow(196, 26, 150, 48, .15)),
  q2a: () => duo('lil', { w: 'mom', say: ['<g>' + lens(-3, -3, 10, '').replace('stroke-width="8"', 'stroke-width="5"') + '</g>', '?'] }, { w: 'maryam', f: 'worry', look: [-.2, 1], L: [154, 130], R: [206, 130] }, { mid: table(136, 138, 96, 36) }),
  q2b: () => duo('lil', { w: 'mom' }, { w: 'maryam', f: 'worry', say: ['<g>' + lens(-3, -3, 10, '').replace('stroke-width="8"', 'stroke-width="5"') + '</g>', 'glasses:.27'], look: [-.2, 1], L: [154, 130], R: [206, 130] }, { mid: table(136, 138, 96, 36) }),
  q3a: () => duo('pch', { w: 'yusuf', say: ['bag', 'kg', '?'], point: [100, 118] }, { w: 'ahmad', hold: 'bag', hk: .5 }),
  q3b: () => { const p = PX('ahmad', { x: 112, y: 172, k: 1.15, f: 'pain', hot: 1, look: [.3, .6], L: [86, 134], R: [140, 134] }); return sc('pch', p.b, o('bag', 113, 172, .72), p.a, o('kg', 200, 158, .62), W('M66 72l-9 -9M60 92H47M160 70l9 -9M166 92h12', '#E53935', 4), P('M146 52q-6 9 0 12t0 -12z', '#29B6F6')); },
  q4a: () => duo('sky', { w: 'yusuf', say: ['umbrella', '?'], point: [98, 104] }, { w: 'ahmad' }, { mid: o('umbclosed', 122, 158, .7) }),
  q4b: () => duo('sky', { w: 'yusuf' }, { w: 'ahmad', say: ['umbrella', '>', headOf('sister', 0, 42, .52)], L: [146, 110] }, { mid: o('umbclosed', 122, 158, .7) }),
  q5a: () => duo('blue', { w: 'mom', say: ['clock', 'bag', '?'] }, { w: 'yusuf' }, { mid: o('bag', 128, 170, .46) }),
  q5b: () => { const p = PX('yusuf', { x: 62, y: 172, k: 1.05, f: 'talk', look: [1, .4], R: [118, 112], L: [88, 122] }); return wrap('lil', R(0, 0, 240, 150, 0, '#303F9F') + moon(206, 30, 15) + star(160, 26, 6) + star(122, 40, 5) + star(28, 24, 6) + p.b + o('bagopen', 150, 170, .8, 0, inBag(['book', -10, .5, -6], ['notebookc', 12, .5, 6])) + p.a + cal(208, 92, .72, 7)); },
  q6a: () => duo('mint', { w: 'mom', say: ['bag', '<g>' + arrow(0, 14, 0, -13, 0) + '</g>', '?'] }, { w: 'maryam' }, { mid: o('bag', 136, 170, .46) }),
  q6b: () => { const p = PX('maryam', { x: 108, y: 174, k: 1.4, f: 'talk', look: [.3, 0], R: [120, 98] }); return s0('mint', strap(p, 108, 174, 1.4), ok(206, 40, 15), arrow(202, 150, 176, 94, .2)); },
  q7a: () => duo('yel', { w: 'ahmad', say: ['n:mind', 'key', '?'] }, { w: 'yusuf' }),
  q7b: () => duo('yel', { w: 'ahmad' }, { w: 'yusuf', f: 'sad', say: ['y', 'n:key', 'n:key'], R: [212, 84] }),

  c0a: () => { const p = PX('yusuf', { x: 156, y: 168, k: 1.1, R: [165, 110] }); return cm('ok', strap(p, 156, 168, 1.1) + arrow(218, 150, 206, 96, .2)); },
  c0b: () => cm('no', chair(160, 170, 1.35) + o('bag', 170, 126, .62)),
  c1a: () => cm('ok', o('bagopen', 160, 170, .9, 0, inBag(['notebookc', -14, .4, -6])) + o('redbook', 176, 92, .5, 8) + arrow(136, 86, 140, 34, -.1)),
  c1b: () => cm('no', o('bagopen', 164, 170, .84, 0, o('umbclosed', 4, -36, .82, 6)), { by: 104 }),
  c2a: () => cm('ok', o('phone', 184, 164, .92, 0, R(-22, -90, 44, 76, 3, '#263238') + R(-13, -66, 24, 34, 4, 'none', 'stroke="#fff" stroke-width="3"') + R(-9, -48, 16, 13, 1, '#66BB6A') + P('M3 -62L-6 -48H0L-3 -38L7 -52H1z', '#FFD54F')) + W('M124 92C124 150 140 166 184 166', '#546E7A', 5) + R(108, 54, 32, 40, 7, '#ECEFF1', 'stroke="#90A4AE" stroke-width="2"') + P('M128 60L116 76H124L120 88L132 71H125z', '#FFB300')),
  c2b: () => { const p = PX('yusuf', { x: 206, y: 172, k: .9, walk: 1 }); return cm('no', o('charger', 142, 150, .72) + pp(p) + bub(130, 14, 66, 40, 196, 88, at(-13, 0, o('charger', 0, 15, .26)) + W('M6 0h3M15 0h3M24 0h1', '#78909C', 5)), { bx: 146, by: 120, br: 42 }); },
  c3a: () => cm('ok', o('bagopen', 176, 170, .86, 0, inBag(['book', -18, .5, -6], ['notebookc', 4, .52, 0], ['redbook', 22, .46, 8])) + star(124, 70, 10) + star(132, 128, 8) + star(222, 62, 9)),
  c3b: () => { const p = PX('yusuf', { x: 190, y: 168, k: .95, look: [-1, .7], L: [146, 112], R: [170, 122] }); return cm('no', p.b + o('bagopen', 148, 170, .68) + p.a, { bx: 166 }); },
  c4a: () => cm('ok', o('hook', 170, 116, 1.1) + `<g transform="translate(186 40) scale(.95 -.95)">${O.umbclosed()}</g>` + arrow(134, 142, 140, 76, -.15)),
  c4b: () => cm('no', `<g transform="translate(178 66) rotate(-128)">${o('bottle', 0, 34, .72)}</g>` + W('M138 92Q130 104 131 146M146 96Q141 110 142 146', '#4FC3F7', 6) + E(138, 152, 34, 7, '#4FC3F7'), { by: 106 }),

  r0a: () => duo('sky', { w: 'mom', say: ['bag', '<g>' + arrow(0, 14, 0, -13, 0) + '</g>'], point: [100, 124] }, { w: 'yusuf' }, { mid: o('bag', 126, 170, .5) }),
  r0b: () => duo('sky', { w: 'mom', was: ['bag'] }, { w: 'yusuf', f: 'laugh', say: [':)', 'h'], hold: 'bag', hk: .48 }),
  r1a: () => duo('pch', { w: 'ahmad', say: ['charger', '<', '?'], R: [98, 114] }, { w: 'man', hold: 'charger', hk: .4 }),
  r1b: () => duo('pch', { w: 'ahmad', R: [92, 118] }, { w: 'man', say: ['y', ':)'], give: 'charger', hk: .42 }),
  r2a: () => duo('lil', { w: 'ahmad', f: 'sad', say: ['hanky', '<'], R: [98, 114] }, { w: 'mom', hold: 'hanky' }),
  r2b: () => duo('lil', { w: 'ahmad', R: [92, 118] }, { w: 'mom', say: [':)'], give: 'hanky', hk: .42 }),
  r3a: () => duo('yel', { w: 'ahmad', f: 'worry', say: ['clock', '<g>' + W('M-8 9V-7M-3 6V-12M3 6V-12M8 8V-8', SK, 4.6) + R(-11, 0, 22, 14, 6, SK) + '</g>'], R: [92, 76] }, { w: 'yusuf' }),
  r3b: () => duo('yel', { w: 'ahmad', was: ['clock'] }, { w: 'yusuf', say: ['y', 'thumb'] }),
  r4a: () => duo('sky', { w: 'ahmad', say: ['wave'], R: [92, 76] }, { w: 'yusuf', walk: 1 }, { over: arrow(206, 128, 232, 128, 0) }),
  r4b: () => duo('sky', { w: 'ahmad', was: ['wave'], R: [92, 76] }, { w: 'yusuf', say: ['wave'], L: [148, 76], walk: 1 }, { over: arrow(206, 128, 232, 128, 0) }),
};
/* সংলাপ: সকাল, দরজার কাছে; ইউসুফ দরজায় (ডানে), আহমাদ ঘরে (বাঁয়ে) */
const dt = (a, b, x = {}) => duo('yel', Object.assign({ w: 'ahmad' }, a), Object.assign({ w: 'yusuf', pack: '#5E35B1' }, b), Object.assign({ back: door(190, 150).replace('#8D6E63', '#B0866B') + win(100, 66), }, x));
const TB = (n, k) => table(86, 134, 72, 38) + (n ? o(n, 120, 134, k || .36) : '');
const LK = '<g>' + lens(-3, -3, 10, '').replace('stroke-width="8"', 'stroke-width="5"') + '</g>';
Object.assign(S, {
  g0: () => dt({}, { say: ['wave', 'go'], L: [146, 80], walk: 1 }, { over: arrow(200, 134, 232, 134, 0) }),
  g1: () => dt({ f: 'worry', say: ['clock', LK, 'key'], look: [.3, 1], R: [96, 128] }, {}, { mid: TB() }),
  g2: () => dt({ f: 'worry' }, { say: ['key', '<g>' + W('M0 -15V-3', '#E53935', 4) + P('M-5 -5H5L0 2z', '#E53935') + W('M-13 6H13M-9 6V15M9 6V15', WOOD2, 4) + '</g>'], point: [140, 112] }, { mid: TB('key', .4) + arrow(120, 74, 120, 94, 0) }),
  g3: () => dt({ say: ['h', 'phone', '?'], hold: 'key', hk: .3 }, {}),
  g4: () => dt({ f: 'wow', look: [0, 1] }, { f: 'laugh', say: ['phone', '<g>' + P('M-12 -10H12V6L0 14L-12 6z', '#5B8AC6', '#FFB74D', 2) + '</g>'], L: [146, 112] }, { mid: arrow(120, 100, 92, 134, .2) + o('phone', 78, 150, .26) }),
  g5: () => dt({ f: 'laugh', L: [22, 74], R: [88, 74], say: [':)', '<g>' + W('M0 12V-10M-7 -4L0 -12L7 -4', GRN, 5) + '</g>'] }, {}, { over: star(24, 48, 7) }),
  g6: () => dt({}, { say: ['bottle', '<g>' + arrow(0, -13, 0, 13, 0) + '</g>', 'bag', '?'] }, { mid: o('bag', 108, 170, .44) }),
  g7: () => dt({ say: ['y', 'bottle', '+', 'books'], R: [92, 122] }, {}, { mid: o('bagopen', 114, 170, .5, 0, inBag(['bottle', -22, .5, -6], ['book', 0, .5, 0], ['redbook', 20, .5, 8])) }),
  g8: () => dt({}, { f: 'pain', hot: 1, say: ['bag', 'kg', '!'], L: [128, 128], R: [152, 132] }, { mid: o('bag', 138, 168, .5) }),
  g9: () => dt({ wear: 1, say: [':)', 'thumb'], R: [62, 116] }, {}),
  g10: () => dt({}, { say: ['n:mind', 'umbrella', '!'], L: [148, 88] }),
  g11: () => dt({ f: 'wow', say: ['clock', 'umbrella', '?'], hold: 'umbclosed', hk: .5 }, {}),
  g12: () => dt({ f: 'wow', look: [0, 1], hold: 'umbclosed', hk: .5 }, { f: 'laugh', say: ['umbrella', '<g>' + `<g transform="scale(.42) translate(-30 0)">${bigHand(0, 0)}</g>` + '</g>'], L: [146, 112] }),
  g13: () => dt({ f: 'laugh', say: ['y', '!'], walk: 1, hold: 'umbclosed', hk: .5 }, { walk: 1 }, { over: arrow(200, 134, 232, 134, 0) }),
});
/* গল্প */
const M = d => PX('me', Object.assign({ x: 56, y: 172, k: 1.05 }, d));
Object.assign(S, {
  p0: () => S.k6(),
  p1: () => s0('yel', o('bagopen', 78, 172, 1.02, 0, inBag(['book', -20, .5, -8], ['notebookc', 2, .54, 0], ['story', 22, .48, 8])), R(142, 88, 88, 80, 10, '#FF7043'), o('pen', 162, 140, .6, -6), o('ruler', 190, 116, .42, -62), o('eraser', 212, 116, .3), R(148, 112, 76, 50, 8, '#FFAB91', 'stroke="#F4511E" stroke-width="3"')),
  p2: () => wrap('lil', R(0, 0, 240, 150, 0, '#303F9F') + moon(214, 26, 13) + star(20, 20, 5) + star(116, 18, 5) + at(120, 0, o('bagopen', 0, 172, .82)) + o('papers', 40, 122, .5) + arrow(92, 92, 62, 66, .2) + n1(40, 28, '١') + o('notebook', 200, 122, .5) + arrow(176, 66, 146, 92, .2, GRN) + n1(176, 28, '٢')),
  p3: () => s0('blue', [0, 1, 2].map(i => R(8 + i * 77, 34, 70, 124, 10, '#fff', 'opacity=".75"') + n1(43 + i * 77, 28, '١٢٣'[i])).join(''), o('tap', 32, 90, .5), W('M41 66V96', '#4FC3F7', 5), o('bottle', 42, 150, .52), o('phone', 122, 148, .72, 0, R(-22, -90, 44, 76, 3, '#263238') + P('M4 -78L-10 -50H-1L-6 -28L11 -58H2z', '#FFD54F')), o('bag', 196, 148, .66), arrow(174, 66, 218, 66, 0)),
  p4: () => { const p = M({ x: 120, k: 1.25, f: 'worry', look: [.3, -.5], R: [146, 66] }); return sc('pch', pp(p), at(46, 50, C(0, 0, 25, '#fff', 'stroke="#90A4AE" stroke-width="2"') + o('key', 0, 17, .34)), at(200, 46, C(0, 0, 25, '#fff', 'stroke="#90A4AE" stroke-width="2"') + o('umbrella', 0, 17, .34)), at(206, 112, C(0, 0, 22, '#fff', 'stroke="#90A4AE" stroke-width="2"') + o('phone', 0, 15, .3)), C(76, 66, 5, '#fff', 'stroke="#90A4AE" stroke-width="2"'), C(166, 62, 5, '#fff', 'stroke="#90A4AE" stroke-width="2"'), qm(40, 124, 40)); },
  p5: () => { const p = M({ x: 62, f: 'worry', look: [1, .5], R: [116, 128], k: 1.1 }); return sc('mint', pp(p), lens(140, 104, 17, ''), bub(86, 6, 82, 46, 78, 60, at(-15, 0, o('glasses', 0, 13, .3)) + qm(24, 12, 34)), o('books', 200, 168, .6)); },
  p6: () => { const p = M({ look: [1, .4] }); return sc('yel', pp(p), table(92, 126, 142, 44), o('mag', 120, 126, .5), o('dict', 166, 126, .52), o('sharpener', 210, 126, .46), eye(96, 44), gaze(82, 86, 116, 92)); },
  p7: () => s0('blue', o('bagopen', 120, 172, 1.05, 0, ''), o('hanky', 50, 84, .62), o('wallet', 122, 76, .62), o('card', 196, 84, .58), arrow(98, 104, 62, 92, .15), arrow(120, 98, 120, 82, 0), arrow(144, 104, 180, 92, -.15), lens(206, 134, 15, '')),
  p8: () => { const p = M({ x: 70, k: 1.15, f: 'wow', look: [1, 0], L: [36, 112], R: [108, 112] }); return sc('pch', pp(p), bub(112, 14, 112, 62, 92, 66, at(-20, 0, o('glasses', 0, 20, .48)) + qm(34, 14, 44))); },
  p9: () => { const p = M({ x: 50, f: 'wow', look: [.8, -.6], R: [88, 72] }); return sc('blue', pp(p), bulb(26, 30, .8), shelf(108, 118, 124, { h: 36, gap: [2, 8] }), GL(170, 98, 32), o('gcase', 170, 118, .62), P('M142 98Q144 82 170 82T198 98z', '#7986CB'), o('glasses', 171, 106, .44), R(142, 98, 57, 20, 6, '#5C6BC0'), R(108, 118, 124, 8, 2, WOOD), arrow(170, 24, 170, 62, 0)); },
  p10: () => { const p = M({ x: 120, y: 200, k: 1.4, f: 'laugh', look: [0, -1], L: [70, 92], R: [170, 92] }); return s0('yel', pp(p), [30, 70, 110, 150, 190].map(a => `<g transform="translate(120 92) rotate(${a - 200})">${W('M78 0H96', '#FFB300', 5)}</g>`).join(''), star(34, 130, 9), star(208, 130, 9)); },
  p11: () => { const p = M({ x: 100, y: 174, k: 1.35, glasses: 1, L: [52, 122], R: [112, 100] }); return s0('mint', strap(p, 100, 174, 1.35), o('umbclosed', 48, 158, .7), PX('me', { x: 100, y: 174, k: 1.35, glasses: 1, L: [52, 122], R: [112, 100] }).a); },
  p12: () => { const p = M({ x: 112, k: 1.15, f: 'pain', hot: 1, look: [.3, .6], L: [86, 134], R: [140, 134] }); return sc('pch', p.b, o('bag', 113, 172, .72), p.a, o('kg', 200, 158, .62), W('M66 72l-9 -9M60 92H47M160 70l9 -9M166 92h12', '#E53935', 4), W('M206 28V56', '#E53935', 9), C(206, 72, 5.6, '#E53935')); },
  p13: () => { const p = M({ x: 74, y: 200, k: 1.35, f: 'talk', R: [118, 128] }); return s0('sky', pp(p), bub(108, 10, 122, 68, 104, 88, at(-26, 0, o('bag', 0, 27, .56)) + qm(30, 17, 50))); },
  p14: () => { const p = M({ x: 62, y: 200, k: 1.25, f: 'talk', R: [104, 128] }); return s0('lil', pp(p), bub(76, 8, 156, 64, 92, 88, at(-54, 0, o('moon', 0, 23, .46)) + at(-4, 0, o('bagopen', 0, 24, .5, 0, inBag(['book', -10, .5, -6], ['notebookc', 12, .5, 6]))) + qm(50, 15, 46))); },
  p15: () => { const p = M({ x: 66, y: 200, k: 1.3, f: 'talk', look: [.8, 0], R: [104, 96] }); return s0('yel', pp(p), GL(178, 92, 48), o('key', 182, 138, .95), W('M224 24V56', '#E53935', 9), C(224, 71, 5.6, '#E53935')); },
  x0: () => { const p = PX('me', { x: 60, y: 172, k: 1.1, f: 'laugh', look: [.7, .1], R: [132, 108], L: [58, 118] }); return sc('mint', p.b, o('key', 170, 150, 1), p.a, heart(212, 44, 11)); },
  x1: () => { const p = PX('me', { x: 60, y: 172, k: 1.1, f: 'laugh', look: [.7, .1], R: [150, 130], L: [58, 118] }); return sc('mint', p.b, o('umbrella', 164, 148, 1.05), p.a, heart(218, 24, 9)); },
  x2: () => s0('blue', o('bagopen', 120, 172, 1.2, 0, GL(0, -92, 24) + o('phone', 0, -62, .62)), arrow(196, 24, 152, 44, .15)),
  x3: () => s0('lil', GL(120, 88, 44), P('M58 118Q60 78 120 78T182 118z', '#7986CB') + E(120, 118, 62, 9, '#283593'), o('glasses', 121, 130, .86), P('M58 118H182V146a18 18 0 0 1 -18 18H76a18 18 0 0 1 -18 -18z', '#5C6BC0'), R(110, 126, 20, 14, 4, '#FFD54F'), arrow(196, 26, 160, 70, .15)),
  x4: () => { const p = PX('me', { x: 62, y: 172, k: 1.1, f: 'worry', look: [1, .5], R: [118, 132], L: [58, 74] }); return sc('yel', table(120, 128, 112, 44), o('books', 196, 128, .5), pp(p), lens(140, 106, 17, ''), bub(86, 6, 76, 46, 78, 60, at(-15, 0, o('umbrella', 0, 16, .34)) + qm(18, 12, 34))); },
  x5: () => { const p = PX('me', { x: 62, y: 172, k: 1.1, f: 'worry', look: [1, .5], R: [118, 132], L: [58, 74] }); return sc('yel', table(120, 128, 112, 44), o('books', 196, 128, .5), pp(p), lens(140, 106, 17, ''), bub(86, 6, 76, 46, 78, 60, at(-15, 0, o('pen', 0, 16, .34)) + qm(18, 12, 34))); },
  x6: () => dt({}, { say: ['n:mind', 'phone', '!'], L: [148, 88] }),
  x7: () => dt({}, { say: ['n:mind', 'glasses:.27', '!'], L: [148, 88] })
});
return S;

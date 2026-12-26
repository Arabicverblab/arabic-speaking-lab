/* পাঠ ৬ : আমার পোশাক */
const M = d => PX('me', Object.assign({ x: 62, y: 172, k: 1.06 }, d));
const BOY = () => G_me() ? 'ahmad' : 'me';
const WH = '#F5F5F5';
const Th = d => PX(BOY(), Object.assign({ x: 62, y: 172, k: 1.06, thobe: WH, sleeve: '#ECEFF1' }, d));
const board = (x, y, k, cl) => at(x, y, W('M-40 -44L20 0M40 -44L-20 0', '#78909C', 5) + P('M-74 -56H60Q74 -56 78 -50Q74 -44 60 -44H-74z', '#80CBC4', '#00897B', 2) + (cl || ''), k);
/* নিজের পা, ওপর থেকে: ডান দিকে ডান পা */
const feet = (r, l) => { const ft = (x, on, dy) => R(x - 17, 118, 34, 80, 6, '#5C6BC0') + (on ? P(`M${x - 20} 128Q${x - 26} 70 ${x} 62Q${x + 26} 70 ${x + 20} 128z`, '#263238', '#111', 2) + W(`M${x - 8} 92H${x + 8}M${x - 9} 102H${x + 9}M${x - 10} 112H${x + 10}`, '#fff', 3.4) : P(`M${x - 16} 124Q${x - 21} 78 ${x} 70Q${x + 21} 78 ${x + 16} 124z`, '#7E57C2', '#512DA8', 2)); return ft(86, l) + ft(154, r); };
const shoeTop = (x, y) => P(`M${x - 20} ${y + 33}Q${x - 26} ${y - 25} ${x} ${y - 33}Q${x + 26} ${y - 25} ${x + 20} ${y + 33}z`, '#263238', '#111', 2) + W(`M${x - 8} ${y - 3}H${x + 8}M${x - 9} ${y + 7}H${x + 9}`, '#fff', 3.4) + E(x, y + 24, 13, 7, '#546E7A');
/* বুকের কাছ থেকে শার্ট: st = 0 খোলা, 1 লাগানো */
const chest = (st, c = '#42A5F5') => R(100, -10, 40, 40, 8, SK) + P('M100 14L44 34Q30 90 34 190H206Q210 90 196 34L140 14L120 40z', st ? c : '#FFF8E1', sh, 2) + (st ? W('M120 40V190', sh, 3) + [62, 92, 122, 152].map(y => C(120, y, 6, '#fff', 'stroke="#90A4AE" stroke-width="2"')).join('') + P('M100 14L120 40L108 54L84 24zM140 14L120 40L132 54L156 24z', 'rgba(255,255,255,.55)', sh, 2) : P('M100 14L44 34Q30 90 34 190H92Q88 90 104 44z', c, sh, 2) + P('M140 14L196 34Q210 90 206 190H148Q152 90 136 44z', c, sh, 2) + [70, 102, 134, 164].map(y => C(140 + 14, y, 6, '#fff', 'stroke="#90A4AE" stroke-width="2"')).join(''));
const coatOn = (who, d) => { const p = PX(who, Object.assign({ shirt: '#A1662F', sleeve: '#8D5524' }, d)), k = d.k; return p.b + at(d.x, d.y, P('M-20 -44L-23 -10H23L20 -44z', '#A1662F', '#6D4C41', 1.4) + W('M0 -58V-10', '#6D4C41', 2) + P('M-8 -64L0 -44L-10 -46zM8 -64L0 -44L10 -46z', '#8D5524') + C(4, -36, 2, '#3E2723') + C(4, -24, 2, '#3E2723'), k) + p.a; };
const dirtyOn = (who, d) => { const p = PX(who, d); return p.b + at(d.x, d.y, at(0, -14, dirt(), .5), d.k) + p.a; };
const S = {
  k0: () => big('yel', 'shirt', 1.42), k1: () => big('mint', 'trousers', 1.4), k2: () => big('blue', 'thawb', 1.48), k3: () => big('pink', 'abaya', 1.48),
  k4: () => big('mint', 'hijab', 1.42), k5: () => big('blue', 'capw', 1.7, '', 150), k6: () => big('blue', 'coat', 1.42), k7: () => big('yel', 'sock', 1.4), k8: () => big('mint', 'brownshoes', 1.36, '', 152),
  k9: () => s0('pch', n1(64, 24, '١'), n1(180, 24, '٢'), W('M120 20V160', '#fff', 4), o('belt', 62, 138, .92), o('button', 180, 138, 1)),
  k10: () => big('blue', 'thawb', 1.3, o('white', 210, 52, .36)), k10f: () => big('yel', 'capw', 1.5, o('white', 210, 52, .36), 146),
  k11: () => big('mint', 'shoes', 1.24, o('black', 210, 52, .36), 152), k11f: () => big('pch', 'abaya', 1.3, o('black', 210, 52, .36)),
  k12: () => big('blue', 'redshirt', 1.3, o('red', 210, 52, .36)), k12f: () => big('mint', 'redpaper', 1.3, o('red', 210, 52, .36)),
  k13: () => big('yel', 'bluetr', 1.3, o('blue', 210, 52, .36)), k13f: () => big('pch', 'bluebag', 1.3, o('blue', 210, 52, .36)),
  k14: () => big('pink', 'greenbelt', 1.4, o('green', 210, 52, .36), 142), k14f: () => big('yel', 'towelgr', 1.3, o('green', 210, 52, .36)),
  k15: () => sc('blue', o('coat', 96, 170, 1.56), pp(PX('brother', { x: 200, y: 172, k: .68, f: 'wow', look: [-1, -.4] }))),
  k15f: () => s0('lil', o('mirror', 96, 118, .62), bigHand(132, 84), at(96, 138, W('M-22 0H22M-22 -6V6M22 -6V6', '#7E57C2', 4))),
  k16: () => s0('mint', o('thawb', 108, 168, 1.6), W('M196 14V166', '#E53935', 5) + P('M196 8l-8 13h16zM196 172l-8 -13h16z', '#E53935')),
  k16f: () => s0('pch', at(108, 118, O.abaya(), .92), W('M176 32V114', '#E53935', 5) + P('M176 26l-8 13h16zM176 120l-8 -13h16z', '#E53935'), W('M50 168H166', '#BCAAA4', 4, 'stroke-dasharray="6 8"')),
  k17: () => sc('yel', (() => { const p = PX('yusuf', { x: 120, y: 172, k: 1.1, f: 'wow', shirt: '#FB8C00' }); return p.b + at(120, 172, P('M-9 -64Q-40 -58 -42 -14Q0 -4 42 -14Q40 -58 9 -64z', '#FB8C00', sh, 2) + W('M0 -62V-8M-22 -40Q-26 -24 -26 -12M22 -40Q26 -24 26 -12', sh, 2), 1.1) + at(74, 128, E(0, 0, 8, 7, SK)) + at(166, 128, E(0, 0, 8, 7, SK)); })(), outA(66, 174, 104)),
  k17f: () => sc('mint', (() => { const p = PX('maryam', { x: 120, y: 172, k: 1.2, f: 'pain', dress: '#263238', girl: '#F06292' }); return p.b + p.a + W('M108 122q12 6 24 0M107 134q13 6 26 0M106 146q14 6 28 0', '#90A4AE', 2.4); })(), inA(88, 152, 128)),
  d0: () => { const p = M({ x: 52, look: [1, .6], R: [96, 108] }); return sc('yel', at(176, 172, O.suitopen(at(-30, -46, O.dirtyshirt(), .5) + at(26, -46, O.redshirt(), .5) + at(-2, -50, O.thawb(), .58)), 1), pp(p), lens(108, 92, 15, star(108, 92, 9))); },
  d1: () => sc('pink', line(94, 236, 40, ['greenshirt', 118, .56], ['thawb', 164, .72], ['redshirt', 210, .56]), pp(M({ x: 50, k: .98, look: [1, -.3], R: [140, 88] })), `<ellipse cx="164" cy="84" rx="33" ry="48" fill="none" stroke="#43A047" stroke-width="5"/>`, ok(196, 130, 12)),
  d2: () => sc('mint', board(150, 172, 1.06, at(-6, -56, P('M-50 0V-10Q0 -16 46 -10V0z', '#FAFAFA', '#90A4AE', 1.6))), pp(M({ x: 58, k: 1.1, look: [1, .5], R: [120, 74] })), o('iron', 146, 102, .58), steam(178, 86)),
  d3: () => wrap('blue', pan(2) + (() => { const p = PX(BOY(), { x: 62, y: 168, k: 1.16, shirt: '#ECEFF1', pants: '#8D6E63', look: [0, .8], L: [48, 118], R: [76, 118] }); return pp(p) + arrow(100, 152, 100, 116, 0); })() + pp(Th({ x: 180, y: 168, k: 1.16 }))),
  d4: () => s0('yel', chest(1), bigHand(130, 92), W('M96 78l-8 -5M94 92H84M96 106l-8 5', '#43A047', 4)),
  d5: () => { if (isF()) { const p = PX('ahmad', { x: 104, y: 232, k: 1.8, girl: '#FAFAFA', L: [72, 74], R: [136, 74] }); return s0('pch', pp(p).replace('fill="#FAFAFA"/>', 'fill="#fff" stroke="#78909C" stroke-width="1.6"/>'), arrow(196, 40, 160, 60, .3), at(208, 84, O.hijab().replace(/#1E88E5/g, '#FAFAFA').replace(/#1565C0/g, '#B0BEC5'), .42)); } const p = PX(BOY(), { x: 120, y: 226, k: 1.75, thobe: WH, sleeve: '#ECEFF1', cap: 1, L: [84, 62], R: [156, 62] }); return s0('mint', pp(p), arrow(196, 22, 160, 40, .3), o('white', 212, 60, .26)); },
  d6: () => { const p = M({ x: 74, y: 170, k: 1.06, sit: 1, look: [1, .8], L: [100, 142], R: [118, 142] }); return sc('pch', chair(74, 172, 1.1), pp(p), at(104, 174, R(-9, -40, 15, 34, 4, '#7E57C2') + R(-10, -42, 17, 8, 2, '#FFCA28') + E(2, -4, 14, 7, '#7E57C2'), 1), arrow(132, 160, 132, 118, 0), o('socks', 196, 160, .9)); },
  d7: () => s0('pch', feet(1, 0), n1(154, 42, '١'), arrow(200, 60, 178, 86, .3), shoeTop(36, 90).replace('<path', '<path opacity=".5"'), n1(36, 42, '٢'), arrow(48, 134, 66, 134, .2)),
  d8: () => s0('blue', feet(1, 0), n1(36, 42, '١'), shoeTop(34, 96), arrow(80, 66, 50, 58, .3), n1(154, 42, '٢')),
  d9: () => s0('lil', chest(0), arrow(108, 100, 72, 100, 0), arrow(132, 100, 170, 100, 0)),
  d10: () => { const p = M({ x: 120, k: 1.1, look: [0, 0] }); return sc('yel', o('dirtyshirt', 36, 140, .62), o('greenshirt', 204, 140, .62), pp(p), arrow(84, 62, 48, 74, -.3), arrow(194, 68, 158, 64, -.3)); },
  d11: () => { const p = M({ x: 58, look: [1, -.3], R: [128, 66] }); return sc('blue', W('M112 26H236', '#8D6E63', 6), at(172, 126, O.hanger(), .9) + o('thawb', 172, 158, 1.0), pp(p), star(214, 70, 11), star(132, 112, 8), star(214, 132, 8)); },
  d12: () => { const p = M({ x: 62, y: 172, look: [1, .7], L: [120, 118], R: [142, 116] }); return sc('mint', at(148, 118, O.dirtyshirt(), .66), p.b, o('wash', 152, 172, 1.02), p.a, o('soap', 216, 172, .36)); },
  d13: () => s0('sky', R(0, 146, 240, 40, 0, '#9CCC65'), sun(204, 34, 17), line(84, 238, 66, ['shirt', 160, .74]), pp(M({ x: 54, look: [1, -.3], R: [122, 82] }))),
  d14: () => { const p = M({ x: 58, look: [1, .5], R: [112, 112] }); return sc('pink', table(98, 128, 134, 44), o('foldtr', 164, 128, .98), pp(p), at(164, 74, O.trousers(), .44), arrow(196, 60, 190, 84, .3), star(118, 86, 8)); },

  q0a: () => duo('blue', { w: 'yusuf', say: ['thawb:.34', 'palette:.34', '?'], R: [98, 116] }, { w: 'ahmad', thobe: WH, sleeve: '#ECEFF1' }),
  q0b: () => duo('blue', { w: 'yusuf' }, { w: 'ahmad', thobe: WH, sleeve: '#ECEFF1', say: ['thawb:.34', '<g>=</g>'.replace('=', W('M-8 -4H8M-8 5H8', '#546E7A', 4)), 'white:.34'], L: [172, 118] }),
  q1a: () => duo('pch', { w: 'mom', say: ['abaya:.36', 's', '?'], R: [98, 110] }, { w: 'maryam', dress: '#263238' }),
  q1aB: () => duo('pch', { w: 'mom', say: ['thawb:.34', 's', '?'], R: [98, 110] }, { w: 'ahmad', thobe: WH, sleeve: '#ECEFF1' }),
  q1bB: () => duo('pch', { w: 'mom' }, { w: 'ahmad', thobe: WH, sleeve: '#ECEFF1', f: 'laugh', say: ['y', 'thawb:.34', 's'], L: [150, 104], R: [222, 104] }),
  q1b: () => duo('pch', { w: 'mom' }, { w: 'maryam', dress: '#263238', f: 'laugh', say: ['y', 'abaya:.36', 's'], L: [150, 104], R: [222, 104] }),
  q2a: () => duo('mint', { w: 'yusuf', say: ['palette:.36', 'h', '?'], R: [98, 116] }, { w: 'ahmad' }),
  q2b: () => duo('mint', { w: 'yusuf' }, { w: 'ahmad', f: 'laugh', say: ['blue:.36', 'h'], hold: 'blue', hk: .44 }),
  q3a: () => duo('yel', { w: 'ahmad', say: ['trousers:.34', wideI, '?'], R: [98, 116] }, { w: 'yusuf' }),
  q3b: () => sc('yel', (() => { const p = PX('yusuf', { x: 120, y: 174, k: 1.08, f: 'pain', pants: '#8D6E63', look: [0, .8], L: [100, 130], R: [140, 130] }); return p.b + p.a + W('M108 146h9M123 146h9M108 156h9M123 156h9', '#D7CCC8', 2.4); })(), inA(92, 148, 152), bubI(150, 60, ['n', 'trousers:.34', tightI], -1)),
  q4a: () => duo('lil', { w: 'yusuf', say: ['clock', 'iron:.36', 'shirt:.32', '?'], R: [98, 116] }, { w: 'ahmad' }),
  q4b: () => sc('lil', winS('eve', 22, 20, 58, 50), board(158, 172, 1.0, at(-6, -56, P('M-50 0V-10Q0 -16 46 -10V0z', '#42A5F5', sh, 1.6))), pp(PX('ahmad', { x: 70, y: 172, k: 1.04, look: [1, .5], R: [126, 80] })), o('iron', 152, 106, .56), steam(182, 88)),

  c0a: () => cm('ok', coatOn('yusuf', { x: 168, y: 174, k: 1.12 })),
  c0b: () => cm('no', dirtyOn('yusuf', { x: 168, y: 166, k: 1 })),
  c1a: () => cm('ok', o('red', 132, 96, .4) + o('green', 196, 96, .4) + o('blue', 164, 148, .56) + bigHand(172, 118) + star(136, 128, 9)),
  c1b: () => cm('no', o('red', 164, 140, .8) + bigHand(176, 104)),
  c2a: () => cm('ok', (() => { const p = PX('yusuf', { x: 168, y: 190, k: 1.3, look: [0, .8], L: [156, 124], R: [180, 118] }); return p.b + at(168, 190, W('M0 -62V-28', sh, 1.6) + [-56, -48, -40, -32].map(y => C(0, y, 2.2, '#fff')).join(''), 1.3) + p.a; })()),
  c2b: () => cm('no', at(168, 156, P('M-18 -96L-48 -82L-56 -48L-38 -42L-34 -56V0H-8L-2 -78zM18 -96L48 -82L56 -48L38 -42L34 -56V0H12L4 -78z', '#42A5F5', sh, 2.6) + [-60, -42, -24, -8].map(y => C(17, y, 3, '#fff')).join(''), .9) + arrow(162, 112, 142, 112, 0) + arrow(174, 112, 194, 112, 0)),
  c3a: () => cm('ok', o('shoe', 166, 160, 1.16) + W('M146 116q-20 -20 -4 -22t12 18q4 -24 18 -20t-14 22M154 114l-10 14M158 114l12 10', '#E53935', 4) + bigHand(182, 100)),
  c3b: () => cm('no', at(160, 142, R(-12, -70, 22, 46, 4, '#37474F') + E(6, -22, 22, 9, '#7E57C2'), 1) + o('shoe', 170, 158, .72) + arrow(196, 108, 204, 134, .3)),
  c4a: () => cm('ok', sun(118, 32, 13) + line(104, 238, 70, ['shirt', 132, .5], ['trousers', 172, .54], ['redshirt', 212, .5])),
  c4b: () => cm('no', o('hijab', 158, 154, .8) + o('iron', 176, 124, .6) + steam(196, 82)),

  r0a: () => duo('yel', { w: 'ahmad', say: ['shirt:.34', '>', 'iron:.36'], hold: 'shirt', hk: .4 }, { w: 'mom' }),
  r0b: () => duo('yel', { w: 'ahmad', was: ['iron:.36'] }, { w: 'mom', f: 'laugh', say: [':)', 'h'], hold: 'shirt', hk: .4 }),
  r1a: () => duo('blue', { w: 'ahmad', say: ['blackbelt:.4', 'palm'], R: [98, 100] }, { w: 'yusuf' }),
  r1b: () => duo('blue', { w: 'ahmad', was: ['blackbelt:.4'] }, { w: 'yusuf', f: 'laugh', say: ['y', 'thumb'], give: 'blackbelt', hk: .46 }),
  r2a: () => duo('mint', { w: 'yusuf', say: ['coat:.36', headOf('yusuf', 0, 42, .52), '?'], R: [98, 100] }, { w: 'ahmad', hold: 'coat', hk: .44 }),
  r2b: () => duo('mint', { w: 'yusuf', was: ['coat:.36', '?'] }, { w: 'ahmad', f: 'laugh', say: ['y', 'coat:.36'], give: 'coat', hk: .5 }),
  r3a: () => duo('pch', { w: 'ahmad', say: ['palette:.36', '>', headOf('ahmad', 0, 42, .52)], R: [98, 100] }, { w: 'maryam' }),
  r3b: () => duo('pch', { w: 'ahmad', was: ['palette:.36'] }, { w: 'maryam', say: ['blue:.36', headOf('ahmad', 0, 42, .52), 'thumb'], L: [150, 104] }),
};
const A = d => Object.assign({ w: 'ahmad', thobe: WH, sleeve: '#ECEFF1' }, d), Y = d => Object.assign({ w: 'maryam', dress: '#BA68C8' }, d), Z = d => Object.assign({ w: 'maryam', dress: '#263238' }, d);
const twoL = line(88, 170, 66, ['abaya', 110, .5], ['blueabaya', 148, .5]);
Object.assign(S, {
  g0: () => duo('lil', A({}), Y({ say: ['s', 'thawb:.36', 's'], f: 'laugh', L: [150, 84] })),
  g1: () => duo('lil', A({ say: ['s', 'thawb:.36', 'mosque:.38'], L: [44, 116] }), Y({})),
  g2: () => duo('lil', A({}), Y({ say: ['capw:.4', '?'], L: [172, 66] })),
  g3: () => duo('lil', A({ cap: 1, say: ['capw:.4', 'y'], R: [78, 72] }), Y({})),
  g4: () => duo('lil', A({ cap: 1 }), Y({ say: [headOf('maryam', 0, 42, .52), 'abaya:.36', 'blueabaya:.36', '?'], L: [150, 116], R: [224, 116] })),
  g5: () => duo('lil', A({ cap: 1, say: ['abaya:.36', '+', 'blueabaya:.36'], R: [88, 92] }), Y({}), { mid: twoL }),
  g6: () => duo('lil', A({ cap: 1 }), Y({ say: ['blueabaya:.36', tightI], f: 'flat', L: [146, 112] }), { mid: at(128, 166, O.blueabaya(), .56) }),
  g7: () => duo('lil', A({ cap: 1, say: ['abaya:.36', wideI, 'thumb'], R: [92, 108] }), Y({}), { mid: at(122, 166, O.abaya(), .56) }),
  g8: () => duo('lil', A({ cap: 1 }), Z({ say: ['y', 'blackhijab:.36', 'bluehijab:.36', '?'], L: [160, 66] })),
  g9: () => duo('lil', A({ cap: 1, say: ['bluehijab:.36', 'thumb'], R: [92, 108] }), Z({}), { mid: at(120, 166, O.bluehijab(), .56) }),
  g10: () => duo('lil', A({ cap: 1 }), Z({ girl: '#1E88E5', say: ['shoes:.4', 'eye', '?'], look: [0, .8] })),
  g11: () => duo('lil', A({ cap: 1, say: ['shoes:.4', 'down'], R: [90, 128], look: [1, .7] }), Z({ girl: '#1E88E5', look: [-1, .7] }), { mid: at(122, 172, O.shoes(), .5) }),
  g12: () => duo('lil', A({ cap: 1 }), Z({ girl: '#1E88E5', f: 'laugh', say: ['y', 's', 's'], L: [150, 76], R: [224, 76] })),
  g13: () => { const a = PX('ahmad', { x: 74, y: 172, k: .98, thobe: WH, sleeve: '#ECEFF1', cap: 1, f: 'talk', look: [1, 0], R: [112, 104] }), b = PX('maryam', { x: 144, y: 172, k: .98, dress: '#263238', girl: '#1E88E5', f: 'laugh', look: [1, 0] }); return sc('lil', R(184, 44, 50, 128, 3, '#5D4037') + sky('day', 190, 50, 38, 122, 1), pp(a), pp(b), bubI(80, 60, ['go', '<g>' + W('M7 14V-2', '#5C6BC0', 11) + P('M0 4Q-3 -14 7 -16Q17 -14 14 4z', '#263238') + W('M-10 14V4', '#B0BEC5', 9) + '</g>', '<g>' + T('١', 0, 9, 24, '#E53935') + '</g>'], 1)); },
  p0: () => s0('blue', at(66, 156, R(-46, -104, 92, 100, 8, '#fff', 'stroke="#546E7A" stroke-width="3"') + P('M-46 -80V-96a8 8 0 0 1 8 -8H38a8 8 0 0 1 8 8V-80z', '#43A047') + T('الْجُمُعَة', 0, -30, 27, '#2E7D32'), 1), o('mosque', 176, 156, 1.1), star(120, 34, 9)),
  p1: () => wrap('mint', pan(3) + o('shower', 42, 152, .9) + foam(42, 158, .7) + o('nail', 108, 164, .82) + `<g transform="translate(140 100) rotate(-70) scale(.5)">${O.scissors()}</g>` + at(198, 160, O.suitopen(at(-24, -46, O.greenshirt(), .4) + at(14, -48, O.thawb(), .46)), .62)),
  p2: () => sc('pink', line(6, 234, 50, ['thawb', 44, .84], ['shirt', 122, .8], ['greenshirt', 198, .8])),
  p3: () => s0('yel', o('dirtyshirt', 104, 164, 1.38), star(38, 44, 13), star(176, 36, 13), W('M190 132q8 -8 0 -16M204 136q8 -8 0 -16', '#795548', 4), `<ellipse cx="116" cy="124" rx="44" ry="42" fill="none" stroke="#E53935" stroke-width="4" stroke-dasharray="9 7"/>`),
  p4: () => sc('mint', (() => { const p = M({ x: 120, y: 172, k: 1.22, f: 'pain', shirt: '#43A047', sleeve: '#43A047' }); return p.b + p.a + W('M110 122q10 5 20 0M109 132q11 5 22 0', '#1B5E20', 2.6); })(), inA(82, 158, 122)),
  p6: () => wrap('blue', pan(3) + at(42, 156, R(-34, -18, 68, 12, 3, '#80CBC4') + P('M-30 -18V-26Q0 -32 30 -26V-18z', '#FAFAFA', '#90A4AE', 1.4) + at(2, -28, O.iron(), .5), 1) + steam(52, 90) + at(120, 150, O.thawb(), .8) + bigHand(126, 96) + mir(172, 52, 52, 100, BOY(), { k: .82, thobe: WH, sleeve: '#ECEFF1' })),
  p7: () => sc('yel', (() => { const p = Th({ x: 120, y: 172, k: 1.2, f: 'laugh', L: [74, 96], R: [166, 96] }); return p.b + at(120, 172, P('M-17 -44L-32 -4Q0 2 32 -4L17 -44z', WH, '#B0BEC5', 1.4), 1.2) + p.a; })(), star(44, 56, 12), star(198, 50, 12), outA(76, 164, 146), ok(214, 92, 12)),
  p8: () => wrap('lil', pan(3) + (() => { const p = PX(BOY(), { x: 42, y: 176, k: .92, R: [68, 78] }); return p.b + `<g transform="translate(50 80) rotate(24) scale(.33)">${O.comb()}</g>` + p.a; })() + pp(PX(BOY(), { x: 120, y: 176, k: .92, cap: 1, L: [102, 84], R: [138, 84] })) + o('blacksock', 194, 152, .82)),
  p9: () => wrap('pch', pan(2) + (() => { const p = M({ x: 40, y: 168, k: .92, look: [1, .7], R: [68, 118] }); return pp(p) + at(98, 166, O.shoes(), .4) + lens(76, 106, 11, ''); })() + at(180, 104, `<g transform="translate(-120 -110)">${feet(1, 0)}</g>`, .7) + n1(204, 54, '١').replace('<circle', '<circle opacity=".95"') + arrow(226, 66, 214, 84, .3)),
  p10: () => wrap('mint', pan(3) + o('mosque', 24, 74, .3) + (() => { const p = PX(BOY(), { x: 42, y: 170, k: .82, f: '', thobe: 0, L: [22, 74], R: [62, 74] }); return p.b + at(42, 96, P('M-22 -20Q0 -34 22 -20L26 6H-26z', WH, '#90A4AE', 1.6)) + p.a; })() + W('M92 62H148', '#8D6E63', 5) + at(120, 122, O.hanger(), .6) + o('thawb', 120, 146, .72) + o('greenshirt', 198, 108, .5) + o('trousers', 198, 166, .48)),
  p11: () => wrap('sky', pan(3) + at(42, 158, O.trousers() + R(-26, -46, 14, 14, 2, '#5C6BC0') + W('M-28 -48h18v18h-18z', '#fff', 1.6, 'stroke-dasharray="3 3"') + R(12, -30, 12, 12, 2, '#FFB74D'), .84) + at(120, 136, O.shirt(), .56) + o('wash', 120, 158, .62) + sun(212, 58, 9) + line(168, 230, 82, ['shirt', 198, .56])),
  p12: () => wrap('lil', pan(2) + sky('eve', 14, 44, 32, 28) + at(66, 150, R(-38, -14, 76, 14, 4, '#42A5F5', `stroke="${sh}"`) + R(-38, -28, 76, 14, 4, '#43A047', `stroke="${sh}"`) + R(-38, -42, 76, 14, 4, '#FAFAFA', `stroke="${sh}"`)) + star(98, 84, 8) + at(180, 160, O.suitopen(R(-34, -62, 68, 9, 3, '#42A5F5') + R(-34, -71, 68, 9, 3, '#43A047') + R(-34, -80, 68, 9, 3, '#FAFAFA')), .88) + arrow(110, 116, 136, 104, -.3)),
  p13: () => sc('yel', shelf(8, 118, 88, { h: 26, gap: [0, 9] }), shelf(140, 118, 92, { h: 26, gap: [0, 9] }), at(52, 118, R(-34, -12, 68, 12, 4, '#FAFAFA', 'stroke="#90A4AE"') + R(-34, -25, 68, 12, 4, '#fff', 'stroke="#90A4AE"') + R(-34, -38, 68, 12, 4, '#FAFAFA', 'stroke="#90A4AE"')), at(186, 118, R(-34, -12, 68, 12, 4, '#263238') + R(-34, -25, 68, 12, 4, '#1E88E5') + R(-34, -38, 68, 12, 4, '#263238')), o('white', 52, 66, .3), o('black', 170, 66, .3), o('blue', 202, 66, .3), pp(M({ x: 118, y: 176, k: .84, L: [94, 112], R: [142, 112] }))),
  p14: () => wrap('blue', R(6, 10, 111, 160, 10, '#fff', 'opacity=".8"') + R(123, 10, 111, 160, 10, '#fff', 'opacity=".8"') + sky('rain', 40, 18, 44, 36, 6) + o('coat', 62, 162, 1.0) + o('mosque', 178, 58, .44) + o('thawb', 178, 162, 1.0)),
  p15: () => { const p = M({ x: 68, y: 202, k: 1.3, f: 'talk', R: [110, 130] }); return s0('mint', pp(p), bub(100, 10, 130, 64, 98, 90, at(-22, 25, O.palette(), .5) + heart(14, 0, 9) + qm(44, 16, 48))); },
  x0: () => duo('blue', { w: 'yusuf' }, { w: 'ahmad', shirt: '#42A5F5', say: ['shirt:.34', '<g>=</g>'.replace('=', W('M-8 -4H8M-8 5H8', '#546E7A', 4)), 'blue:.34'], L: [172, 118] }),
  x1: () => sc('pink', line(94, 236, 40, ['greenshirt', 118, .56], ['shirt', 164, .68], ['redshirt', 210, .56]), pp(M({ x: 50, k: .98, look: [1, -.3], R: [140, 88] })), `<ellipse cx="164" cy="80" rx="42" ry="44" fill="none" stroke="#43A047" stroke-width="5"/>`, ok(200, 130, 12)),
  x2: () => sc('mint', board(150, 172, 1.06, at(-6, -56, P('M-50 0V-10Q0 -16 46 -10V0z', '#8D6E63', sh, 1.6) + W('M-50 -5H46', sh, 2))), pp(M({ x: 58, k: 1.1, look: [1, .5], R: [120, 74] })), o('iron', 146, 102, .58), steam(178, 86), o('trousers', 214, 70, .4)),
  x3: () => { const p = PX(BOY(), { x: 120, y: 172, k: 1.2 }); return sc('blue', coatOn(BOY(), { x: 120, y: 172, k: 1.2, look: [0, .3], L: [104, 122], R: [136, 122] }), o('coat', 206, 150, .5), arrow(180, 118, 154, 112, .3)); },
  x4: () => { const p = M({ x: 58, look: [1, -.3], R: [128, 66] }); return sc('pch', W('M112 26H236', '#8D6E63', 6), at(172, 126, O.hanger(), .9) + o('coat', 172, 156, .98), pp(p), star(214, 70, 11), star(222, 132, 8)); },
  x5: () => { const p = M({ x: 62, y: 172, look: [1, .7], L: [120, 118], R: [142, 116] }); return sc('mint', at(148, 118, O.dirtythawb(), .7), p.b, o('wash', 152, 172, 1.02), p.a, o('soap', 216, 172, .36)); },
  x6: () => duo('mint', { w: 'yusuf' }, { w: 'ahmad', f: 'laugh', say: ['green:.36', 'h'], hold: 'green', hk: .44 }),
  x7: () => duo('blue', { w: 'ahmad', say: ['coat:.36', 'palm'], R: [98, 100] }, { w: 'yusuf' }),
});
return S;

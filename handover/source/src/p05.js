/* পাঠ ৫ : ব্যক্তিগত পরিচ্ছন্নতা */
const M = d => PX('me', Object.assign({ x: 62, y: 172, k: 1.06 }, d));
const big1 = d => M(Object.assign({ x: 120, y: 236, k: 1.9 }, d));
const br = (x, y, rot, k = .5) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${R(-62, -6, 124, 11, 5, '#29B6F6')}${[0, 1, 2, 3, 4, 5].map(i => R(26 + i * 6, -20, 4.6, 15, 1, i % 2 ? '#fff' : '#B3E5FC')).join('')}</g>`;
/* দাঁত মাজা: মুখের সামনে ব্রাশ */
const brush = (who, d) => { const p = PX(who, Object.assign({}, d, { R: [d.x + 34 * d.k, d.y - 62 * d.k] })), my = d.y - 68 * d.k; return p.b + E(d.x, my, 9 * d.k, 6 * d.k, '#fff', 'stroke="#90CAF9" stroke-width="1"') + br(d.x + 22 * d.k, my + 1, 180, .36 * d.k) + p.a + C(d.x - 10 * d.k, my + 6 * d.k, 3 * d.k, '#fff') + C(d.x + 6 * d.k, my + 9 * d.k, 3.4 * d.k, '#fff'); };
const comb1 = (who, d, c = '#FB8C00') => { if (isGl(who)) return hbk(who, d.x, d.y, d.k) + `<g transform="translate(${d.x + 10 * d.k} ${d.y - 96 * d.k}) rotate(24) scale(${.36 * d.k})">${O.comb().replace(/#FB8C00/g, c)}</g>` + at(d.x, d.y, W('M13 -54L36 -66L30 -100', shOf(who), 10) + C(29, -102, 6, SK, `stroke="${SKO}" stroke-width="1.2"`), d.k); const p = PX(who, Object.assign({}, d, { R: [d.x + 30 * d.k, d.y - 106 * d.k] })); return p.b + `<g transform="translate(${d.x + 10 * d.k} ${d.y - 104 * d.k}) rotate(24) scale(${.36 * d.k})">${O.comb().replace(/#FB8C00/g, c)}</g>` + p.a; };
const dry = (who, d) => { const p = PX(who, Object.assign({ L: [d.x - 27 * d.k, d.y - 70 * d.k], R: [d.x + 27 * d.k, d.y - 70 * d.k] }, d)); return p.b + `<g transform="translate(${d.x} ${d.y - 46 * d.k}) scale(${.62 * d.k} ${.36 * d.k})">${O[d.t || 'towel']()}</g>` + p.a; };
/* ঝরনার নিচে: পর্দার আড়ালে শুধু মাথা */
const show = (who, x, y, k, d = {}) => `<g>` + W(`M${x + 44 * k} ${y}V${y - 150 * k}Q${x + 44 * k} ${y - 160 * k} ${x + 30 * k} ${y - 160 * k}T${x} ${y - 150 * k}`, '#78909C', 6 * k) + P(`M${x - 22 * k} ${y - 144 * k}Q${x - 20 * k} ${y - 154 * k} ${x} ${y - 154 * k}T${x + 22 * k} ${y - 144 * k}z`, '#78909C') + [-16, -5, 6, 17].map((a, i) => W(`M${x + a * k} ${y - (136 - i % 2 * 5) * k}v${10 * k}`, d.c || '#29B6F6', 3.6 * k)).join('') + hd(who, { f: d.f || 'laugh' }, x, y - 86 * k, .95 * k) + foam(x, y - 112 * k, .8 * k) + P(`M${x - 38 * k} ${y - 70 * k}h${76 * k}v${70 * k}h-${76 * k}z`, d.cu || '#80DEEA') + [0, 1, 2, 3].map(i => W(`M${x + (-26 + i * 18) * k} ${y - 66 * k}v${64 * k}`, '#4DD0E1', 3 * k)).join('') + W(`M${x - 42 * k} ${y - 71 * k}h${84 * k}`, '#78909C', 4 * k) + '</g>';
const roomB = (s = '') => tiles(28, 18, 184, 116) + R(28, 134, 184, 24, 0, '#90A4AE') + R(28, 18, 184, 140, 4, 'none', 'stroke="#00897B" stroke-width="5"') + s;
const opD = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">` + R(-36, -112, 72, 112, 3, '#5D4037') + tiles(-30, -106, 60, 90) + R(-30, -18, 60, 18, 0, '#90A4AE') + at(4, -14, O.shower(), .66) + P('M-30 -106L-54 -96V8L-30 0z', '#A1887F', '#5D4037', 2) + C(-48, -44, 3.4, '#FFD54F') + '</g>';
const S = {
  k0: () => s0('mint', roomB(o('mirror', 74, 86, .52) + o('sink', 74, 152, .62) + o('tub', 156, 152, .92))),
  k1: () => big('blue', 'sinkw', 1.45),
  k2: () => big('yel', 'faucet', 1.5, o('drop', 122, 156, .24)),
  k3: () => big('pch', 'mirror', 1.55, '', 166),
  k4: () => big('mint', 'soap', 1.5, '', 150),
  k5: () => big('lil', 'toothb', 1.6, '', 160),
  k6: () => big('yel', 'paste', 1.6, '', 156),
  k7: () => big('pink', 'towel', 1.4, '', 158),
  k8: () => s0('blue', n1(64, 24, '١'), n1(180, 24, '٢'), W('M120 20V160', '#fff', 4), o('comb', 62, 150, 1.02), o('scissors', 180, 154, 1.08)),
  k9: () => { const p = big1({ y: 244, k: 2 }); return s0('pch', pp(p), `<circle cx="120" cy="104" r="54" fill="none" stroke="#E53935" stroke-width="5" stroke-dasharray="11 8"/>`); },
  k10: () => s0('blue', P('M34 92Q120 14 206 92Q120 164 34 92z', '#fff', '#5D4037', 5), C(120, 90, 34, '#6D4C41'), C(120, 90, 17, '#1B1B1B'), C(131, 79, 8, '#fff'), W('M50 62L38 48M84 40L76 24M120 32V14M156 40L164 24M190 62L202 48', '#3E2723', 6)),
  k11: () => { const p = big1({ y: 250, k: 2 }); return s0('mint', isGl('me') ? hbk('me', 120, 250, 2) : pp(p), arrow(40, 40, 84, 52, .2), arrow(200, 40, 156, 52, -.2)); },
  k12: () => s0('yel', n1(64, 24, '١'), n1(180, 24, '٢'), W('M120 20V160', '#fff', 4), o('nail', 62, 164, 1.3), o('tooth', 180, 154, 1.22)),
  d0: () => sc('blue', opD(170, 166, 1.16), pp(M({ x: 62, walk: 1, look: [1, 0] })), arrow(92, 84, 138, 84, -.25)),
  d1: () => bath(at(112, 150, W('M8 -26V26', '#29B6F6', 17) + O.faucet(), 1.2), bigHand(98, 32), W('M46 36a22 14 0 0 1 32 -14', '#E53935', 5) + P('M84 16l-1 14 -12 -6z', '#E53935')),
  d2: () => { const p = M({ x: 82, y: 172, k: 1.1, f: 'sleep', rot: 0, look: [.5, .4], L: [66, 94], R: [100, 94] }); return bath(p.b, foam(83, 104, .7).replace(/#fff/g, '#B3E5FC'), p.a, o('drop', 52, 76, .2), o('drop', 118, 84, .2), o('sinkw', 170, 172, 1.0), o('cold', 208, 74, .5)); },
  d3: () => { const p = big1({ x: 84, y: 200, k: 1.3, look: [.7, .6], L: [112, 126], R: [124, 122] }); return bath(p.b, p.a, foam(120, 116, 1.25), o('soap', 196, 160, .72), arrow(150, 88, 172, 104, .4)); },
  d4: () => s0('yel', `<g transform="translate(130 60) rotate(152) scale(1.2)">${P('M-54 -20V20H-50L34 13V-13L-50 -20z', '#fff', '#90A4AE', 2) + P('M-44 -19L20 -14V14L-44 19z', '#26A69A') + R(34, -9, 12, 18, 3, '#CFD8DC') + R(-60, -22, 9, 44, 2, '#78909C')}</g>`, W('M80 84Q76 96 66 104', '#4DD0E1', 10), at(100, 128, R(-62, -6, 170, 12, 6, '#29B6F6') + [0, 1, 2, 3, 4, 5].map(i => R(-60 + i * 9, -24, 7, 19, 1, i % 2 ? '#fff' : '#B3E5FC', 'stroke="#90CAF9" stroke-width="1"')).join('')), W('M42 101q14 -7 26 0t26 -1', '#4DD0E1', 11), bigHand(152, 44)),
  d5: () => s0('mint', tiles(0, 0, 240, 180), brush('me', { x: 116, y: 236, k: 1.8, f: 'wow' }), star(190, 40, 10), star(40, 56, 9)),
  d6: () => bath(at(92, 112, W('M8 -26V60', '#29B6F6', 15) + O.faucet(), 1.05), br(136, 142, 180, 1), bigHand(196, 144), W('M70 154l-10 8M88 164v10M112 162l8 8', '#29B6F6', 4)),
  d7: () => bath(o('faucet', 112, 150, 1.2), bigHand(98, 32), o('drop', 122, 158, .16), no(196, 132, 16), W('M80 14a22 14 0 0 1 -32 14', '#E53935', 5) + P('M42 32l3 -14 11 8z', '#E53935')),
  d8: () => bath(dry('me', { x: 110, y: 206, k: 1.45, f: 'sleep' }), o('drop', 190, 70, .24), o('drop', 206, 100, .18)),
  d9: () => bath(R(140, 40, 76, 9, 4, '#8D6E63'), W('M160 49v10q0 8 6 8M196 49v10q0 8 6 8', '#546E7A', 4), pp(M({ x: 64, look: [1, -.2], R: [140, 74] })), o('towel', 172, 142, .82), arrow(120, 50, 142, 34, -.3)),
  d10: () => bath(mir(142, 24, 72, 84, 'me', { k: .85 }), pp(M({ x: 62, y: 172, look: [1, -.2] })), gaze(92, 80, 138, 70), eye(110, 48)),
  d11: () => s0('lil', comb1('me', { x: 116, y: 222, k: 1.65 }), arrow(178, 48, 168, 90, .35)),
  d12: () => { const p = big1({ y: 240, k: 1.95, f: 'laugh' }); return s0('yel', pp(p), heart(196, 60, 13), W('M66 126l-12 5M174 126l12 5', '#FFB300', 5)); },
  d13: () => bath(shelf(140, 96, 92, { h: 30, gap: [0, 6] }), pp(M({ x: 66, look: [1, -.2], R: [148, 84] })), at(170, 98, O.comb(), .5), arrow(122, 52, 158, 62, -.3)),
  d14: () => wrap('lil', R(0, 0, 118, 180, 0, '#90A4D8') + n1(24, 22, '١') + n1(144, 22, '٢') + o('lampoff', 58, 160, .95) + bigHand(66, 116) + W('M120 0V180', '#fff', 5) + opD(206, 168, .92) + pp(M({ x: 158, y: 172, k: .82, look: [-1, 0], walk: -1 })) + arrow(148, 76, 126, 80, .1)),

  q0a: () => duo('blue', { w: 'yusuf', say: ['tub:.36', 'dots', '?'], R: [98, 116] }, { w: 'ahmad' }),
  q0b: () => wrap('mint', tiles(0, 0, 240, 180) + n1(28, 22, '١') + n1(150, 22, '٢') + W('M122 0V180', '#fff', 6) + (() => { const p = PX('ahmad', { x: 62, y: 196, k: 1.18, f: 'sleep', L: [44, 110], R: [80, 110] }); return p.b + foam(62, 116, .7).replace(/#fff/g, '#B3E5FC') + p.a + o('drop', 26, 90, .22) + o('drop', 98, 90, .22); })() + brush('ahmad', { x: 178, y: 196, k: 1.18, f: 'wow' })),
  q1a: () => duo('blue', { w: 'yusuf', say: [headOf('ahmad', 0, 42, .52), 'drop:.24', '?'], R: [98, 116] }, { w: 'ahmad' }),
  q1b: () => { const p = PX('ahmad', { x: 60, y: 172, k: 1.02, f: 'talk', look: [1, 0], R: [112, 92] }); return sc('mint', p.b, o('towel', 146, 142, .98), p.a); },
  q2a: () => duo('pch', { w: 'mom', say: ['h', 'cold:.34', '?'], R: [98, 100] }, { w: 'maryam' }),
  q2b: () => duo('pch', { w: 'mom' }, { w: 'maryam', f: 'laugh', say: ['n', 'n:cold:.34', 'h', 'hotw:.34'] }),
  q3a: () => duo('blue', { w: 'yusuf', say: ['clock', 'scissors:.3', 'longnail:.32', '?'], R: [98, 116] }, { w: 'ahmad' }),
  q3b: () => { const p = PX('ahmad', { x: 52, y: 172, k: 1, f: 'talk', look: [1, 0], R: [92, 92] }); return sc('yel', o('calw', 162, 148, 1.3), pp(p)); },
  q4a: () => duo('lil', { w: 'maryam', say: ['comb:.3', 'eye', '?'], L: [30, 76], R: [80, 76] }, { w: 'ahmad' }),
  q4b: () => { const p = PX('ahmad', { x: 196, y: 172, k: .94, f: 'talk', look: [-1, -.2], L: [140, 84] }); return sc('lil', shelf(26, 100, 108, { h: 30, gap: [0, 8] }), at(80, 102, O.comb().replace(/#FB8C00/g, '#EC407A').replace(/#FFCC80/g, '#F8BBD0'), .72), pp(p), pp(PX('maryam', { x: 146, y: 172, k: .94, look: [-1, -.4] }))); },

  c0a: () => cm('ok', brush('yusuf', { x: 168, y: 176, k: 1.12, f: 'wow' })),
  c0b: () => cm('no', table(126, 142, 84, 30) + o('toothb', 164, 140, .56) + pp(PX('yusuf', { x: 206, y: 150, k: .62, walk: 1, look: [1, 0] })), {}),
  c1a: () => cm('ok', comb1('yusuf', { x: 168, y: 176, k: 1.12 })),
  c1b: () => cm('no', comb1('yusuf', { x: 168, y: 172, k: .98 }, '#26A69A') + at(204, 130, headOf('ahmad', 0, 42, .5)), { by: 100 }) ,
  c2a: () => cm('ok', dry('yusuf', { x: 168, y: 176, k: 1.12, f: 'sleep' })),
  c2b: () => cm('no', show('yusuf', 176, 158, .72) + clk(136, 94, 18, 9, 0) + W('M122 122a18 18 0 0 0 28 0', '#FB8C00', 4), { by: 102, br: 56 }),
  c3a: () => cm('ok', show('yusuf', 176, 172, .92, { c: '#FF7043' }) + speed(104, 96)),
  c3b: () => cm('no', show('yusuf', 176, 158, .72, { f: 'worry' }) + o('cold', 136, 118, .5), { by: 102, br: 56 }),
  c4a: () => cm('ok', o('longnail', 150, 160, .98) + `<g transform="translate(196 92) rotate(-78) scale(.72)">${O.scissors()}</g>`),
  c4b: () => cm('no', (() => { const p = PX('yusuf', { x: 168, y: 186, k: 1.05, f: 'pain', L: [152, 104], R: [182, 104] }); return p.b + p.a + W('M144 92q-8 6 0 14M192 92q8 6 0 14', '#E53935', 4); })(), { by: 108 }),

  r0a: () => duo('mint', { w: 'ahmad', say: ['towel:.34', 'palm'], R: [98, 100] }, { w: 'yusuf' }),
  r0b: () => duo('mint', { w: 'ahmad', was: ['towel:.34'] }, { w: 'yusuf', f: 'laugh', say: ['y', 'thumb'], give: 'towel', hk: .44 }),
  r1a: () => duo('blue', { w: 'yusuf', say: ['soap:.4', headOf('yusuf', 0, 42, .52), '?'], R: [98, 100] }, { w: 'ahmad', hold: 'soap', hk: .4 }),
  r1b: () => duo('blue', { w: 'yusuf', was: ['soap:.4', '?'] }, { w: 'ahmad', f: 'laugh', say: ['y', 'soap:.4'], hold: 'soap', hk: .4 }),
  r2a: () => duo('mint', { w: 'ahmad', say: ['clock', '!', headOf('ahmad', 0, 42, .52), 'tub:.34'], R: [92, 86] }, { w: 'maryam' }, { back: tiles(126, 0, 114, 152) + W('M126 0V152', '#5D4037', 6) }),
  r2b: () => duo('mint', { w: 'ahmad', was: ['clock', '!'] }, { w: 'maryam', say: ['palm', 'clock'], L: [152, 84] }, { back: tiles(126, 0, 114, 152) + W('M126 0V152', '#5D4037', 6) }),
  r3a: () => duo('lil', { w: 'ahmad', say: ['comb:.3', '>', '<g>' + W('M-18 8H18', '#8D6E63', 6) + W('M0 -14V0M-6 -6L0 1L6 -6', '#E53935', 4) + '</g>'], R: [98, 100] }, { w: 'maryam', hold: 'comb', hk: .4 }),
  r3b: () => duo('lil', { w: 'ahmad', was: ['comb:.3'] }, { w: 'maryam', say: ['y', 'thumb'], hold: 'comb', hk: .4 }),
};
/* সংলাপ */
const hI = (n, x, y) => headOf(n, x, y, .52);
const g1 = (A, B) => { const a = PX('ahmad', Object.assign({ x: 46, y: 172, k: .96, look: [1, 0] }, A.say ? { f: 'talk' } : {}, A.d)), b = PX('maryam', Object.assign({ x: 196, y: 172, k: .96, look: [-1, 0] }, B.say ? { f: 'talk' } : {}, B.d)); return wrap('yel', tiles(112, 0, 128, 152) + R(112, 150, 128, 34, 0, '#90A4AE') + o('mirror', 162, 124, .42) + o('sink', 156, 172, .62) + R(104, 0, 12, 184, 0, '#5D4037') + R(82, 40, 24, 136, 2, '#8D6E63', 'stroke="#5D4037" stroke-width="3"') + C(88, 110, 3.4, '#FFD54F') + pp(a) + (B.br ? brush('maryam', { x: 196, y: 172, k: .96 }) : pp(b)) + (A.say ? bubI(52, 62, A.say, 1) : '') + (B.say ? bubI(190, 62, B.say, -1) : '')); };
const g2 = (A, B, sh = '') => { const a = PX('ahmad', Object.assign({ x: 58, y: 172, k: .98, look: [1, 0] }, A.say ? { f: 'talk' } : {}, A.d)), b = PX('maryam', Object.assign({ x: 188, y: 172, k: .98, look: [-1, 0] }, B.say ? { f: 'talk' } : {}, B.d)); return wrap('mint', tiles(0, 0, 240, 148) + R(0, 146, 240, 40, 0, '#90A4AE') + shelf(94, 92, 58, { h: 22, gap: [0, 6] }) + sh + o('sink', 122, 172, .56) + a.b + (A.mid || '') + a.a + b.b + (B.mid || '') + b.a + (A.say ? bubI(62, 62, A.say, 1) : '') + (B.say ? bubI(184, 62, B.say, -1) : '')); };
Object.assign(S, {
  g0: () => g1({ say: ['tub:.36', '?'], d: { R: [82, 92] } }, { d: { look: [0, 0] } }),
  g1: () => g1({}, { say: ['n', hI('maryam', 0, 42), 'tub:.36'], d: { L: [160, 84] } }),
  g2: () => g1({ say: ['clock', '!', hI('ahmad', 0, 42)], d: { R: [80, 80] } }, {}),
  g3: () => g1({}, { br: 1, say: ['palm', 'toothb:.3', 'tooth:.28'] }),
  g4: () => g1({ say: ['n', 'clock', '!'], d: { f: 'angry', L: [18, 78], R: [78, 84] } }, {}),
  g5: () => { const a = PX('ahmad', { x: 44, y: 172, k: .96, look: [1, 0], f: 'laugh' }), b = PX('maryam', { x: 100, y: 172, k: .96, f: 'talk', look: [-1, 0], R: [140, 104] }); return wrap('yel', opD(190, 168, 1.12) + pp(a) + pp(b) + ok(212, 36, 14) + bubI(98, 62, ['y', 'tub:.36'], 1)); },
  g6: () => g2({ say: [':)', 'towelg:.3', 'eye', '?'] }, {}),
  g7: () => g2({}, { say: ['towelp:.3', '>', '<g>' + W('M-18 10H18', '#8D6E63', 6) + '</g>'], d: { L: [146, 82] } }, at(122, 92, O.towelp(), .26)),
  g8: () => g2({ say: ['n', 'towelp:.3', hI('maryam', 0, 42)], d: { R: [98, 104] }, mid: o('towelp', 98, 140, .44) }, {}),
  g9: () => g2({}, { say: ['sorry', 'towelg:.3', hI('ahmad', 0, 42)], d: { L: [146, 104] }, mid: o('towelg', 146, 140, .44) }),
  g10: () => g2({ say: ['comb:.3', 'eye', '?'], d: { R: [92, 78] }, mid: '' }, {}),
  g11: () => g2({}, { say: ['comb:.3', '>', 'box:.4'], d: { L: [148, 84] } }, at(122, 92, O.box(at(0, -44, O.comb().replace(/#FB8C00/g, '#26A69A'), .5)), .52)),
  g12: () => g2({ say: [hI('ahmad', 0, 42), 'y', 's'], d: { f: 'laugh', L: [26, 78], R: [92, 78] } }, {}),
  g13: () => g2({ d: { f: 'laugh' } }, { say: ['s', 'clock', 'thumb'], d: { f: 'laugh', L: [150, 84] } }, '') ,
  p0: () => wrap('lil', [0, 1, 2].map(i => R(5 + i * 78, 36, 74, 136, 10, i < 2 ? '#C5CAE9' : '#E0F2F1') + n1(42 + i * 78, 22, '١٢٣'[i])).join('') + o('dawn', 42, 86, .46) + bed(44, 160, .4, { w: 'me', f: 'wow' }) + o('alarm', 120, 156, .74) + bigHand(126, 92) + opD(208, 162, .84) + pp(M({ x: 178, y: 164, k: .62, walk: 1, look: [1, 0] }))),
  p1: () => { const p = M({ x: 60, y: 172, k: 1.04, f: 'yawn', look: [1, 0] }); return bath(mir(140, 16, 76, 80, 'me', { f: 'yawn', k: .9 }), o('sink', 176, 172, .74), pp(p), G_me() ? '' : W('M42 84Q38 96 42 110M47 78Q44 84 46 90M80 84Q84 96 80 110M75 78Q78 84 76 90M54 66L50 76M61 64V75M68 66L72 76', '#3E2723', 5), zz(98, 60, .7)); },
  p2: () => wrap('blue', [0, 1, 2].map(i => tiles(5 + i * 78, 36, 74, 136) + n1(42 + i * 78, 22, '١٢٣'[i])).join('') + at(42, 118, W('M8 -26V34', '#29B6F6', 15) + O.faucet(), .66) + bigHand(38, 52) + o('soap', 120, 104, .52) + foam(120, 142, 1.3) + (() => { const p = M({ x: 200, y: 190, k: .92, f: 'sleep', L: [186, 122], R: [214, 122] }); return p.b + foam(200, 128, .6).replace(/#fff/g, '#B3E5FC') + p.a + o('cold', 200, 88, .3); })()),
  p3: () => { const p = M({ x: 70, y: 202, k: 1.3, f: 'worry', L: [34, 120], R: [112, 120] }); return bath(pp(p), bub(120, 14, 108, 64, 100, 90, at(-20, 24, O.toothb(), .5) + qm(36, 15, 50))); },
  p4: () => { const p = M({ x: 54, look: [1, .6], R: [112, 92] }); return bath(table(98, 134, 134, 40), o('box', 164, 134, 1.2, 0, at(-16, -38, O.scissors(), .52) + at(20, -52, `<g transform="rotate(80)">${O.comb()}</g>`, .5)), pp(p), lens(118, 92, 14, '')); },
  p5: () => { const p = M({ x: 54, look: [1, -.4], R: [106, 78] }); return bath(shelf(116, 104, 112, { h: 34, gap: [0, 9] }), at(146, 104, O.toothb(), .5), at(200, 104, O.paste(), .52), pp(p), star(172, 44, 10), star(134, 38, 7)); },
  p6: () => wrap('mint', [0, 1, 2].map(i => tiles(5 + i * 78, 36, 74, 136) + n1(42 + i * 78, 22, '١٢٣'[i])).join('') + at(44, 108, `<g transform="rotate(130)">${O.paste()}</g>`, .5) + br(44, 142, 180, .5) + W('M18 128h22', '#4DD0E1', 7) + `<g clip-path="none">${brush('me', { x: 118, y: 196, k: .96, f: 'wow' })}</g>` + at(192, 110, W('M8 -26V62', '#29B6F6', 15) + O.faucet(), .6) + br(206, 140, 180, .46)),
  p7: () => wrap('pch', [0, 1, 2].map(i => R(5 + i * 78, 36, 74, 136, 10, '#fff', 'opacity=".8"') + n1(42 + i * 78, 22, '١٢٣'[i])).join('') + o('longnail', 42, 162, 1.05) + o('nail', 110, 162, .78) + `<g transform="translate(140 96) rotate(-70) scale(.5)">${O.scissors()}</g>` + o('sheet', 198, 164, .8) + W('M184 122q6 -6 10 0M200 134q6 -6 10 0M188 146q6 -6 10 0', '#EC407A', 4) + arrow(212, 72, 200, 100, .2)),
  p8: () => wrap('blue', [0, 1, 2].map(i => tiles(5 + i * 78, 36, 74, 136) + n1(42 + i * 78, 22, '١٢٣'[i])).join('') + show('me', 40, 170, .78) + (() => { const p = M({ x: 120, y: 184, k: .92, L: [100, 92], R: [140, 92] }); return p.b + `<g transform="translate(120 118) scale(.5 .34)">${O.towel()}</g>` + p.a; })() + comb1('me', { x: 196, y: 184, k: .92 })),
  p9: () => sc('mint', opD(182, 168, 1.1), ok(214, 34, 13), pp(PX('brother', { x: 124, y: 172, k: .74, look: [-1, 0] })), pp(M({ x: 52, f: 'talk', look: [1, 0], R: [92, 96] })), bubI(62, 60, [headOf('brother', 0, 42, .52), 'tub:.36', 'y'], 1)),
  p10: () => sc('mint', pp(PX('brother', { x: 178, y: 172, k: .8, look: [-1, 0] })), pp(M({ x: 56, f: 'talk', look: [1, 0], L: [40, 116], R: [96, 78] })), o('towel', 118, 168, .5), bubI(66, 60, ['n', 'towel:.34', headOf('me', 0, 42, .52)], 1)),
  p11: () => bath(mir(92, 34, 58, 74), W('M166 44H222', '#8D6E63', 6), o('towelg', 194, 128, .78), pp(M({ x: 44, y: 172, k: .96, f: 'talk', look: [1, 0], R: [84, 100] })), arrow(158, 24, 182, 34, -.3)),
  p12: () => wrap('mint', [0, 1, 2].map(i => R(5 + i * 78, 36, 74, 136, 10, '#fff', 'opacity=".8"') + n1(42 + i * 78, 22, '١٢٣'[i])).join('') + o('blanket', 42, 146, .62) + arrow(64, 70, 38, 88, .3) + sky('day', 90, 76, 60, 60) + curt(88, 72, 64, 66, 1) + arrow(118, 60, 94, 60, 0) + o('cup', 198, 146, .86)),
  p13: () => wrap('yel', [0, 1, 2].map(i => R(5 + i * 78, 36, 74, 136, 10, '#fff', 'opacity=".8"') + n1(42 + i * 78, 22, '١٢٣'[i])).join('') + o('lampoff', 42, 158, .66) + bigHand(48, 122) + (() => { const p = M({ x: 120, y: 168, k: .88, L: [104, 104] }); return strap(p, 120, 168, .88); })() + at(198, 172, clp(-36, -130, 72, 130, pp(M({ x: 0, y: 26, k: 1.1, f: 'laugh' }))))),
  p14: () => { const p = M({ x: 120, y: 214, k: 1.55, f: 'laugh', L: [70, 78], R: [170, 78] }); return s0('yel', pp(p), star(36, 60, 11), star(206, 56, 12), star(200, 130, 9), ok(40, 132, 16)); },
  x0: () => { const p = M({ x: 70, y: 172, look: [.6, .5], L: [104, 104], R: [116, 100] }); return bath(pp(p), foam(112, 96, .85), o('sinkw', 180, 172, .95)); },
  x1: () => { const p = M({ x: 62, look: [1, .6], R: [120, 112] }); return bath(o('sinkw', 172, 172, 1), p.b, `<g transform="translate(136 122) rotate(20)">${o('cup', 0, 20, .42)}</g>`, p.a, star(132, 74, 8), star(202, 84, 9)); },
  x2: () => { const p = M({ x: 110, y: 206, k: 1.45, look: [.4, .7], L: [92, 128], R: [130, 128] }); return bath(p.b, `<g transform="translate(112 152) scale(.62 .34)">${O.towel()}</g>`, p.a, o('drop', 186, 90, .24), arrow(154, 100, 140, 122, .3)); },
  x3: () => bath(R(140, 40, 76, 9, 4, '#8D6E63'), W('M160 49v10q0 8 6 8M196 49v10q0 8 6 8', '#546E7A', 4), pp(M({ x: 64, look: [1, -.2], R: [148, 74] })), o('bag', 178, 140, .74), arrow(120, 50, 142, 34, -.3)),
  x4: () => bath(shelf(140, 96, 92, { h: 30, gap: [0, 6] }), pp(M({ x: 66, look: [1, -.2], R: [148, 78] })), at(172, 98, O.soap(), .5), arrow(122, 52, 158, 62, -.3)),
  x5: () => { const p = PX('ahmad', { x: 196, y: 172, k: .94, f: 'talk', look: [-1, -.2], L: [140, 84] }); return sc('lil', shelf(26, 100, 108, { h: 30, gap: [0, 8] }), at(78, 101, O.soap(), .66), pp(p)); },
  x6: () => duo('mint', { w: 'ahmad', say: ['soap:.4', 'palm'], R: [98, 100] }, { w: 'yusuf' }),
  x7: () => duo('mint', { w: 'ahmad', say: ['toothb:.3', 'palm'], R: [98, 100] }, { w: 'yusuf' }),
});
return S;

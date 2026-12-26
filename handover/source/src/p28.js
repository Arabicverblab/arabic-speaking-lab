/* পাঠ ২৮ : ডাক্তারের কাছে */
const M = d => PX('me', Object.assign({ x: 70, y: 174, k: 1.04 }, d));
const h8 = (w, d) => [headOf(w, 0, 42, .52), 34];
const pnT = [pnB(0, 0, .85), 32], hdP = () => [headOf('ahmad', 0, 44, .54) + pnB(-8, -14, .5) + pnB(9, -14, .5), 36];
const coT = [dCo(-22, 0, .8), 44], snT = [dSn(-20, -2, .8), 42], thT = [mouD(0, 0, .34), 36], bkT = [bckP(0, 16, .32) + pnB(0, 0, .55), 28], tnI = [cal(0, 0, .42, '٢'), 38], hmT = [O.home ? at(0, 15, O.home(), .3) : '', 38], bdT = () => [bed(0, 14, .22, { w: 'ahmad', c: '#80CBC4' }), 44];
const calN = t => [dayN(0, 0, .46, t), 38];
const rnT = [cloud(0, -4, .32, '#90A4AE') + W('M-8 6L-11 14M0 6L-3 14M8 6L5 14', '#29B6F6', 3), 38];
const chsP = (w, x, y, k, d = {}) => { const p = PX(w, Object.assign({ x, y, k }, d)); return chrS(x, y, k) + p.b + p.a; };
/* ডাক্তারের ঘর: ডাক্তার বাঁয়ে, আহমাদ মাঝে, বাবা ডানে */
const D = (say, who, x = {}) => clnC(x.bk || dCr(120, 24, .01), pp(PX('doctor', { x: 42, y: 172, k: .88, look: [1, 0], f: who === 'd' ? x.f || 'talk' : '', R: who === 'd' ? [80, 100] : undefined })), dSp(42, 118, .34), pp(PX('ahmad', { x: 136, y: 172, k: .92, look: [-1, 0], hot: 1, f: who === 'a' ? x.f || 'talk' : x.af || 'worry', L: who === 'a' ? x.L || [106, 104] : undefined })), pp(PX('dad', { x: 204, y: 172, k: .88, look: [-1, 0], f: who === 'b' ? x.f || 'talk' : '', L: who === 'b' ? [176, 102] : undefined })), x.over || '', bubI(...(who === 'd' ? [54, 66, say, 1] : who === 'a' ? [128, 68, say, -1] : [196, 66, say, -1])));
const S = {
  k0: () => s0('blue', clnB(104, 172, 1.24), pp(PX('doctor', { x: 212, y: 174, k: .8, f: 'laugh' }))),
  k1: () => wrap('mint', pan(2) + pp(PX('doctor', { x: 62, y: 170, k: 1.02, f: 'laugh' })) + dSp(62, 108, .44) + pp(PX('nurse', { x: 180, y: 170, k: 1.02, f: 'laugh', R: [212, 100] })) + dCr(180, 66, .5) + dTh(214, 104, .4)),
  k2: () => clnC(clk(120, 30, 18, 4, 30), chsP('ahmad', 60, 172, .92, { f: 'sad', hot: 1, look: [1, 0] }), n1(24, 44, '٣'), chsP('mrd', 126, 172, .86, {}), n1(126, 68, '٢'), chsP('man', 184, 172, .86, {}), n1(184, 68, '١'), rgB(60, 116, 54)),
  k3: () => s0('pink', at(86, 0, fcB('ahmad', 0, 106, 2.0, { f: 'sad', hot: 1 }).b, 1), dHv(86, 52, 1), dTh(192, 168, 1.4, .95)),
  k4: () => s0('yel', dTh(60, 174, 1.6, .9), T('٣٩', 160, 128, 84, '#E53935'), C(214, 56, 9, 'none', 'stroke="#E53935" stroke-width="5"')),
  k5: () => s0('lil', fcB('ahmad', 120, 112, 2.2, { f: 'pain', L: [76, 78], R: [164, 78] }).b, W('M66 170Q50 110 82 84M174 170Q190 110 158 84', SK, 18), pnB(94, 38, 1.2), pnB(146, 38, 1.2), pnB(120, 24, 1)),
  k6: () => wrap('blue', pan(2) + clp(5, 36, 113, 136, fcB('ahmad', 50, 104, 1.5, { f: 'sad' }).b + C(50, 108, 7, '#FF5252', 'opacity=".75"') + drp(46, 124, .9) + tisB(96, 160, .8)) + clp(123, 36, 113, 136, fcB('ahmad', 164, 104, 1.5, { f: 'yawn' }).b + dCo(180, 118, 1.1))),
  k7: () => s0('mint', mouD(120, 92, 1.7), arrow(212, 60, 142, 82, .2)),
  k8: () => wrap('pch', pan(2) + clp(5, 36, 113, 136, pp(PX('ahmad', { x: 62, y: 172, k: 1.16, R: [84, 124] })) + rgB(62, 124, 22)) + bckP(180, 168, 1.12, '#26A69A') + rgB(180, 114, 24)),
  k9: () => s0('blue', dCr(120, 24, .9), clk(66, 100, 44, 5, 0), pp(PX('doctor', { x: 178, y: 174, k: 1.04 })), dSp(178, 110, .44), eqS(122, 100, .01)),
  k10: () => wrap('mint', pan(2) + clp(5, 36, 113, 136, pp(PX('ahmad', { x: 40, y: 170, k: .9, f: 'sad', hot: 1 })) + vrB(94, 78, 1.1) + arrow(76, 108, 108, 108, 0)) + pp(PX('ahmad', { x: 180, y: 170, k: 1.0, f: 'laugh', L: [146, 80], R: [214, 80] })) + heart(212, 54, 12) + skyP(1, 128, 40, 34, 30)),

  d0: () => s0('yel', winS('day', 16, 16, 54, 46), bed(130, 168, .84), pp(M({ x: 120, y: 160, k: .98, f: 'yawn' })), clk(210, 34, 20, 6, 30), W('M92 66q-10 -4 -8 -14M150 66q10 -4 8 -14', '#90A4AE', 4)),
  d1: () => wrap('lil', pan(2) + clp(5, 36, 113, 136, fcB('me', 62, 112, 1.5, { f: 'pain' }).b + pnB(44, 62, .9) + pnB(80, 62, .9)) + clp(123, 36, 113, 136, fcB('me', 180, 96, 1.5, { f: 'pain' }).b + pnB(180, 142, 1.2))),
  d2: () => wrap('blue', pan(2) + clp(5, 36, 113, 136, fcB('me', 44, 96, 1.4, { f: 'sleep' }).b + dSn(58, 110, 1.05, 10) + dSn(66, 140, .62, 14) + dSn(72, 78, .5, -14)) + pp(M({ x: 180, y: 170, k: 1.02, f: 'laugh', R: [206, 92] })) + at(214, 62, duaI, 1.1)),
  d3: () => s0('sky', sky('night', 0, 0, 240, 180, 0), bed(112, 168, 1.04, { w: 'me', f: 'yawn' }), dCo(68, 92, 1), dCo(96, 66, .8)),
  d4: () => sc('pink', pp(M({ x: 70, f: 'sad', hot: 1 })), dHv(70, 48, .8), dTh(118, 150, .9, .95), W('M140 112V70M132 80L140 68L148 80', '#E53935', 5), pp(PX('mom', { x: 198, y: 174, k: .94, f: 'talk', look: [-1, 0], L: [160, 100] }))),
  d5: () => sc('yel', pp(M({ x: 58, f: 'talk', look: [1, 0], R: [80, 92], hot: 1 })), fPh(84, 106, .28, ''), bub(108, 12, 124, 56, 78, 84, at(-34, 0, dCr(0, 0, .9), 1) + dSp(-6, -4, .4) + at(34, 0, clk(0, 0, 17, 5, 0), 1)), clnB(178, 172, .62)),
  d6: () => clnC(clk(120, 26, 16, 5, 0), chsP('me', 92, 172, 1.0, { f: 'sad', hot: 1 }), chsP('dad', 150, 172, 1.0, {}), at(32, 172, R(-22, -92, 44, 92, 2, '#80DEEA', 'stroke="#546E7A" stroke-width="3"') + dCr(0, -66, .8), 1), n1(92, 58, '٢'), chsP('mrd', 208, 172, .84, {}), n1(208, 72, '١')),
  d7: () => clnC(pp(M({ x: 58, f: 'talk', look: [1, 0], hot: 1, R: [90, 108] })), pp(PX('doctor', { x: 192, y: 174, k: 1.0, look: [-1, 0] })), dSp(192, 112, .4), bubI(70, 62, [pnT, dThI(.95), coT], 1)),
  d8: () => clnC(exB(88, 170, .84, 'me', { f: '' }), pp(PX('doctor', { x: 184, y: 174, k: .98, look: [-1, .5], L: [124, 122] })), C(120, 122, 8, '#B0BEC5', 'stroke="#455A64" stroke-width="3"'), W('M126 120Q150 140 174 104', '#455A64', 3.4)),
  d9: () => wrap('blue', pan(2) + mouD(62, 104, 1.1, '#E57373', 0) + clp(123, 36, 113, 136, fcB('me', 164, 100, 1.4, { f: '' }).b + W('M190 104q12 -8 20 0t20 0M190 116q12 -8 20 0t20 0', '#4FC3F7', 4))),
  d10: () => wrap('mint', pan(2) + mouD(52, 104, .96) + lens(78, 116, 22, '') + clp(123, 36, 113, 136, exB(172, 152, .56, 'me', {}) + W('M236 60Q210 76 196 108', '#fff', 14) + C(194, 112, 8, SK) + arrow(178, 74, 178, 98, 0))),
  d11: () => wrap('yel', pan(3) + clp(5, 36, 74, 136, pp(PX('doctor', { x: 42, y: 172, k: .9, f: 'laugh' })) + dSp(42, 116, .34)) + bed(120, 150, .38, { w: 'me' }) + zz(112, 100, .7) + cupW(198, 142, 1.3, 0)),
  d12: () => s0('lil', winS('day', 14, 14, 46, 40), bed(100, 168, .9, { w: 'me' }), zz(66, 88, .9), [0, 1, 2].map(i => dayN(206, 34 + i * 52, .58, '١٢٣'[i], '#8E24AA')).join('')),
  d13: () => wrap('mint', pan(2) + dayN(36, 74, .56, '١', '#8E24AA') + dayN(84, 74, .56, '٢', '#8E24AA') + dTh(62, 166, .74, .4) + arrow(88, 114, 88, 152, 0) + pp(M({ x: 180, y: 170, k: 1.02, f: 'laugh', R: [206, 92] })) + at(214, 62, duaI, 1.1)),

  q0a: () => clnC(pp(PX('doctor', { x: 56, y: 174, k: 1.0, f: 'talk', look: [1, 0], R: [96, 104] })), dSp(56, 112, .38), pp(PX('ahmad', { x: 190, y: 174, k: .98, look: [-1, 0], f: 'worry' })), bubI(68, 58, [h8('ahmad'), pnT, dThI(.6), '?'], 1)),
  q0b: () => sc('lil', pp(PX('ahmad', { x: 112, y: 176, k: 1.16, f: 'pain', L: [92, 62], R: [132, 62] })), pnB(76, 34, 1), pnB(148, 34, 1), at(196, 96, batI(.12), 1.6), eqS(160, 96, .01)),
  q1a: () => clnC(pp(PX('doctor', { x: 56, y: 174, k: 1.0, f: 'talk', look: [1, 0], R: [96, 104] })), dSp(56, 112, .38), pp(PX('ahmad', { x: 190, y: 174, k: .98, look: [-1, 0], f: 'worry' })), bubI(68, 58, [pnT, [pinM(0, 14, .8), 26], '?'], 1)),
  q1b: () => s0('pink', bckP(110, 176, 1.44, '#26A69A'), pnB(110, 112, 1.7), arrow(200, 80, 142, 104, .2)),
  q2a: () => clnC(pp(PX('doctor', { x: 56, y: 174, k: 1.0, f: 'talk', look: [1, 0], R: [96, 104] })), dSp(56, 112, .38), pp(PX('ahmad', { x: 190, y: 174, k: .98, look: [-1, 0], f: 'worry' })), bubI(68, 58, [calN(''), '>', pnT, '?'], 1)),
  q2b: () => s0('lil', dayN(58, 70, 1.0, '١', '#8E24AA'), dayN(142, 70, 1.0, '٢', '#8E24AA'), arrow(30, 128, 180, 128, 0), headOf('ahmad', 206, 176, .7), pnB(206, 96, .9)),
  q3a: () => clnC(pp(PX('doctor', { x: 56, y: 174, k: 1.0, f: 'talk', look: [1, 0], R: [96, 104] })), dSp(56, 112, .38), pp(PX('ahmad', { x: 190, y: 174, k: .98, look: [-1, 0], f: 'worry' })), bubI(68, 58, [dThI(.95), [dHv(0, 14, .8), 34], '?'], 1)),
  q3b: () => sc('pink', pp(PX('ahmad', { x: 76, y: 176, k: 1.1, f: 'sad', hot: 1 })), dHv(76, 42, .7), dTh(178, 166, 1.3, .72), ok(214, 50, 14)),
  q4a: () => duo('blue', { w: 'umar', say: [[headOf('ahmad', 0, 42, .5), 32], dThI(.95), 'clock', '?'], R: [98, 104] }, { w: 'ahmad', f: 'sad' }),
  q4b: () => wrap('blue', pan(2) + clp(5, 36, 113, 136, cloud(62, 66, .9, '#90A4AE') + W('M36 84L30 100M52 84L46 100M70 84L64 100M88 84L82 100', '#29B6F6', 3.6) + pp(PX('ahmad', { x: 62, y: 172, k: .76, f: 'worry' }))) + clp(123, 36, 113, 136, pp(PX('ahmad', { x: 170, y: 172, k: 1.0, f: 'sad', hot: 1 })) + dTh(216, 160, .74, .95))),
  q5a: () => clnC(pp(PX('doctor', { x: 56, y: 174, k: 1.0, f: 'talk', look: [1, 0], R: [96, 104] })), dSp(56, 112, .38), pp(PX('ahmad', { x: 190, y: 174, k: .98, look: [-1, 0], f: 'worry' })), bubI(68, 58, [coT, '?'], 1)),
  q5b: () => s0('sky', sky('night', 0, 0, 240, 180, 0), fcB('ahmad', 100, 112, 1.9, { f: 'yawn' }).b, dCo(122, 130, 1.3), dCo(150, 96, 1.1), dCo(154, 162, 1.1), ok(214, 30, 13)),
  q6a: () => duo('yel', { w: 'mom', say: [[at(0, 15, O.plate(), .4), 44], [at(0, 15, O.bread(), .3), 38], '?'], R: [98, 104] }, { w: 'ahmad', f: 'sad' }),
  q6b: () => sc('yel', pp(PX('ahmad', { x: 72, y: 176, k: 1.1, f: 'flat', look: [-1, 0], R: [122, 112] })), at(176, 150, O.rice(), .8), no(206, 60, 16), at(140, 100, ic1('palm'), .01)),
  q7a: () => duo('mint', { w: 'umar', say: [h8('ahmad'), 'heart', '?'].map(x => x === 'heart' ? 'h' : x), R: [98, 104] }, { w: 'ahmad' }),
  q7b: () => sc('mint', pp(PX('ahmad', { x: 74, y: 176, k: 1.1, f: 'laugh', R: [104, 88] })), at(116, 60, duaI, 1.2), dTh(190, 166, 1.1, .35), arrow(222, 70, 222, 130, 0)),
  q8a: () => duo('lil', { w: 'umar', say: [whoI, '>', stpI2, h8('ahmad'), '?'], R: [98, 104] }, { w: 'ahmad' }),
  q8b: () => sc('lil', pp(PX('doctor', { x: 100, y: 176, k: 1.12, f: 'laugh' })), dSp(100, 106, .5), star(170, 60, 14), star(200, 88, 12), at(186, 134, ic1('thumb'), 1.8)),
  q9a: () => duo('pch', { w: 'umar', say: [stpI2, [cal(0, 0, .42, ''), 38], '#١٢٣', '?'], R: [98, 104] }, { w: 'ahmad' }),
  q9b: () => s0('pch', at(60, 96, dSp(0, 6, 1), 1), n1(60, 156, '١'), W('M128 60L108 130', '#5C6BC0', 6), dSp(164, 88, .84), dSp(208, 88, .84), n1(164, 156, '١'), n1(208, 156, '٢')),

  c0a: () => cm('ok', exB(160, 166, .74, 'ahmad', { f: 'laugh' }) + arrow(120, 66, 120, 92, 0), { w: 'doctor' }),
  c0b: () => cm('no', exB(166, 146, .5, 'ahmad', { f: 'wow' }) + W('M124 92q-10 8 0 16M212 96q10 8 0 16M206 76q14 2 18 12', '#5C6BC0', 4), { w: 'doctor', by: 108 }),
  c1a: () => cm('ok', fcB('ahmad', 140, 100, 1.3, { f: '' }).b + W('M164 104q12 -8 20 0t20 0M164 116q12 -8 20 0t20 0', '#4FC3F7', 4), { w: 'doctor' }),
  c1b: () => cm('no', headOf('ahmad', 140, 176, .8) + dCo(160, 116, .7) + headOf('maryam', 202, 164, .64), { w: 'doctor', by: 110 }),
  c2a: () => cm('ok', cupW(164, 160, 1.8, 1), { w: 'doctor' }),
  c2b: () => cm('no', cupW(156, 142, 1.5, -1) + snwI(196, 92, .9), { w: 'doctor', by: 108 }),
  c3a: () => cm('ok', at(166, 166, O.home(), 1.02) + bed(166, 160, .3, { w: 'ahmad' }) + zz(178, 72, .7), { w: 'doctor' }),
  c3b: () => cm('no', at(168, 142, O.uni(), .6) + dayN(168, 66, .4, '٧', '#1E88E5'), { w: 'doctor', by: 108 }),
  c4a: () => cm('ok', fcB('ahmad', 164, 104, 1.6, { f: 'sleep' }).b + P('M140 108Q164 96 188 108L184 140Q164 150 144 140z', '#fff', '#90A4AE', 2.4) + C(192, 132, 11, SK) + W('M200 172Q206 150 194 136', SK, 14), { w: 'doctor' }),
  c4b: () => cm('no', fcB('ahmad', 144, 104, 1.1, { f: 'worry' }).b + qm(192, 100, 34), { w: 'doctor', by: 108 }),

  r0a: () => clnC(pp(PX('ahmad', { x: 52, y: 174, k: .98, f: 'talk', look: [1, 0], R: [94, 108] })), pp(PX('nurse', { x: 190, y: 146, k: .84, look: [-1, 0] })), cntr(172, 174, 110), bubI(64, 62, [stpI2, 'clock', 'palm', '?'], 1)),
  r0b: () => clnC(pp(PX('ahmad', { x: 52, y: 174, k: .98, look: [1, 0] })), pp(PX('nurse', { x: 184, y: 146, k: .84, look: [-1, 0], f: 'talk', L: [150, 100] })), cntr(172, 174, 110), bubI(180, 62, ['y', dkSun(), [clk(0, 0, 16, 5, 0), 36]], -1)),
  r1a: () => clnC(pp(PX('doctor', { x: 40, y: 174, k: .92, f: 'talk', look: [1, 0], R: [78, 104] })), pp(PX('ahmad', { x: 120, y: 174, k: .88, f: 'sad', hot: 1 })), pp(PX('nurse', { x: 200, y: 174, k: .92, look: [-1, 0] })), bubI(52, 64, [dThI(.95), '>', h8('ahmad'), '?', 'palm'], 1)),
  r1b: () => clnC(pp(PX('doctor', { x: 40, y: 174, k: .92, look: [1, 0] })), pp(PX('ahmad', { x: 120, y: 174, k: .88, f: 'sad', hot: 1 })), pp(PX('nurse', { x: 200, y: 174, k: .92, f: 'talk', look: [-1, 0], L: [148, 96] })), dTh(146, 106, .4, .95), bubI(192, 64, ['y', dThI(.95)], -1)),
  r2a: () => clnC(pp(PX('doctor', { x: 60, y: 174, k: 1.0, f: 'talk', look: [1, 0], R: [104, 98] })), dSp(60, 112, .38), pp(PX('ahmad', { x: 186, y: 174, k: 1.0, look: [-1, 0] })), bubI(72, 58, [thT, [T('آ', 0, 10, 30, '#1565C0'), 26], 'palm'], 1)),
  r2b: () => clnC(pp(PX('doctor', { x: 26, y: 174, k: .8, look: [1, 0], R: [66, 116] })), fcB('ahmad', 128, 112, 2.0, { f: 'yawn' }).b, bub(158, 14, 76, 48, 148, 108, T('آ آ آ', 0, 10, 26, '#1565C0'))),
  r3a: () => duo('blue', { w: 'ahmad', f: 'sad', say: [thT, [drp(0, 4, 1.1) + W('M-12 -12L12 14', '#E53935', 4), 30], cwI(0), 'palm'], R: [98, 104] }, { w: 'mom' }),
  r3b: () => duo('blue', { w: 'ahmad', R: [98, 116] }, { w: 'mom', f: 'talk', say: ['palm', '>', duaI, 'h'], L: [146, 112] }, { over: cupW(122, 134, .62, 0) }),
  r4a: () => duo('yel', { w: 'ahmad', f: 'sad', say: [h8('gpa'), duaI, '>', h8('ahmad'), 'h'], R: [98, 104] }, { w: 'gpa' }),
  r4b: () => duo('yel', { w: 'ahmad' }, { w: 'gpa', f: 'talk', say: [duaI, '>', h8('ahmad'), 'thumb', [shieldQ(0, 0, .5), 30]], L: [150, 92], R: [214, 92] }),

  g0: () => D(['wave', [chrS(0, 16, .5), 30], h8('ahmad'), pnT, '?'], 'd', { f: 'laugh' }),
  g1: () => D(['wave', hdP(), batT(), thT, pnT], 'a', { f: 'pain' }),
  g2: () => D([calN(''), 'clock', '?'], 'd'),
  g3: () => D([calN('٢'), rnT, '>', dThI(.95)], 'a', { f: 'sad' }),
  g4: () => D([dThI(.95), h8('nurse'), '#٣٩', '!'], 'b', { f: 'worry' }),
  g5: () => D([coT, '?', [windQ(), 40], '?'], 'd'),
  g6: () => D([[moon(0, 0, 13), 32], coT, [windQ(), 40], 'y', duaI], 'a', { f: '' }),
  g7: () => clnC(exB(96, 172, .78, 'ahmad', { f: 'yawn' }), pp(PX('doctor', { x: 190, y: 174, k: .96, look: [-1, .4], f: 'laugh', L: [132, 120] })), C(128, 122, 8, '#B0BEC5', 'stroke="#455A64" stroke-width="3"'), W('M134 120Q156 140 180 106', '#455A64', 3.4), bubI(182, 60, [thT, [windQ(), 40], tisI, dThI(.95), ':)'], -1)),
  g8: () => D([duaI, '!', [bulb(0, -2, .32), 26], h8('ahmad'), '?'], 'b', { f: '' }),
  g9: () => D([bdT(), '#١٢٣', '+', cwI(1)], 'd'),
  g10: () => D([dkSun(), '>', [at(0, 14, O.uni(), .26), 42], '?'], 'a', { f: 'talk' }),
  g11: () => D(['n', bdT(), nTok(1), dThI(.95), '>', calN('٢')], 'd'),
  g12: () => D([duaI, 'h', stpI2], 'b', { f: 'laugh', af: '' }),
  g13: () => D([duaI, '>', h8('ahmad'), 'h', ':)'], 'd', { f: 'laugh', af: 'laugh' }),

  p0: () => s0('lil', wbd(20, 18, 116, 56, wln(40, 34, 76, 2)), at(54, 172, deskA(0, 0, 58), 1), headOf('ahmad', 54, 168, .54), at(124, 172, deskA(0, 0, 58), 1), C(124, 104, 20, '#fff', 'stroke="#90A4AE" stroke-width="3" stroke-dasharray="6 5"'), qm(124, 115, 28), [0, 1, 2].map(i => dayN(206, 34 + i * 52, .58, '١٢٣'[i], '#E53935')).join('')),
  p1: () => s0('blue', R(122, 0, 118, 180, 0, '#F3E5F5') + W('M120 0V180', '#fff', 5), pp(PX('me', { x: 54, y: 176, k: 1.0, f: 'worry', look: [1, 0], R: [78, 92] })), fPh(80, 106, .26, ''), bed(184, 170, .56, { w: 'yusuf', f: 'pain', c: '#5C6BC0' }), pnB(184, 134, .8), pnB(210, 138, .8), pnB(166, 132, .6), pnB(152, 104, .6), bub(148, 40, 84, 38, 160, 116, pnB(-22, 0, .7) + pnB(0, 0, .7) + pnB(22, 0, .7))),
  p2: () => duo('mint', { w: 'me', f: 'talk', say: [h8('yusuf'), dThI(.95), '>', h8('me'), h8('umar'), 'h'], R: [98, 104] }, { w: 'umar' }),
  p3: () => out2({ w: 'me', x: 80, f: 'talk', walk: 1, look: [1, 0], k: .96 }, { w: 'umar', x: 150, f: 'laugh', walk: 1, look: [1, 0], k: .96 }, arrow(186, 100, 226, 100, 0)),
  p4: () => wrap('yel', pan(2) + at(34, 110, O.orange(), .5) + at(64, 110, O.apple(), .5) + at(94, 114, O.banana(), .5) + sackG(62, 164, .5) + clp(123, 36, 113, 136, at(182, 160, O.bus(), .68) + headOf('me', 166, 152, .001))),
  p5: () => roomL(opn(56, 172, 1), pp(PX('man', { x: 110, y: 172, k: .98, f: 'laugh', look: [-1, 0], L: [80, 100], R: [150, 104] })), pp(PX('me', { x: 26, y: 176, k: .78, f: 'laugh', look: [1, 0] })), pp(PX('umar', { x: 60, y: 176, k: .78, f: 'laugh', look: [1, 0] })), arrow(150, 76, 184, 76, 0), bed(204, 168, .34, { w: 'yusuf' })),
  p6: () => s0('pink', winS('day', 170, 14, 50, 42), bed(112, 166, 1.1, { w: 'yusuf', f: 'sad', c: '#E53935' }), P('M58 122Q90 92 200 112V136H54z', '#5C6BC0'), W('M58 122Q90 92 200 112', '#C5CAE9', 4), C(43, 102, 5, '#F44336', 'opacity=".6"'), C(59, 102, 5, '#F44336', 'opacity=".6"'), dHv(50, 72, .7)),
  p7: () => VS([duaI, '!', [drp(0, 4, 1.1), 26], star1(), 'h'], 'me', 'laugh'),
  p8: () => VS([h8('yusuf'), pnT, dThI(.7), '?'], 'umar'),
  p9: () => s0('lil', bed(70, 172, .62, { w: 'yusuf', f: 'talk' }), bub(66, 8, 168, 96, 46, 122, snwI(-62, -22, 1) + arrow(-42, -22, -26, -22, 0) + at(-6, -22, heatI, 1.3) + at(44, -24, hdP()[0], 1) + at(-34, 24, coT[0], .8) + at(34, 24, thT[0], 1) + pnB(62, 24, .8))),
  p10: () => s0('sky', sky('night', 0, 0, 240, 180, 0), bed(108, 170, 1.0, { w: 'yusuf', f: 'wow' }), W('M70 88q12 -8 20 0t20 0', '#4FC3F7', 5), no(128, 88, 11), tisB(212, 168, .84)),
  p11: () => VS(['>', stpI2, '?'], 'me'),
  p12: () => s0('blue', bed(92, 172, .84, { w: 'yusuf', f: 'flat' }), bub(86, 12, 146, 58, 56, 108, at(-34, 0, clnB(0, 24, .44), 1) + no(34, 0, 13)), arrow(24, 128, 24, 156, 0)),
  p13: () => sc('pch', pp(PX('man', { x: 60, y: 174, k: 1.0, f: 'talk', look: [1, 0], R: [100, 104] })), bed(184, 172, .54, { w: 'yusuf', f: 'flat' }), bubI(72, 58, [stpI2, '!', [earI + W('M-12 -14L12 14', '#E53935', 4), 34]], 1)),
  p14: () => sc('yel', pp(PX('me', { x: 60, y: 174, k: 1.0, f: 'talk', look: [1, 0], R: [98, 112] })), bed(184, 172, .54, { w: 'yusuf', f: '' }), bubI(72, 58, [h8('me'), dThI(.4), dayT(), '>', dThI(1), '!'], 1)),
  p15: () => wrap('mint', pan(2) + dayN(36, 64, .5, '١', '#43A047') + dSp(82, 76, .6) + pp(PX('ahmad', { x: 62, y: 170, k: .66, f: 'laugh' })) + dayN(152, 64, .5, '٥', '#E53935') + dSp(198, 76, .6) + exB(180, 162, .5, 'ahmad', { f: 'pain' })),
  p16: () => s0('sky', sky('day', 0, 0, 240, 120, 0), R(0, 120, 240, 60, 0, '#D7CCC8'), clnB(186, 150, .74), ['man', 'yusuf', 'me', 'umar'].map((w, i) => pp(PX(w, Object.assign({ x: 22 + i * 32, y: 174, k: .8, walk: 1, look: [1, 0] }, w === 'yusuf' ? { shirt: '#5D4037', f: 'sad', hot: 1 } : {})))).join('')),
  p17: () => s0('mint', [[62, 46, dTh(-10, 36, .7, .95) + headOf('nurse', 24, 34, .44)], [180, 46, mouD(-24, 0, .6) + bckP(30, 34, .6, '#8BC34A') + C(36, 4, 5, '#B0BEC5', 'stroke="#455A64" stroke-width="2"')], [62, 134, dRx(0, 38, .94)], [180, 134, bed(-22, 26, .3, { w: 'yusuf' }) + cupW(30, 26, .7, 0) + dayN(30, -26, .001, '٢')]].map(([x, y, s], i) => R(x - 54, y - 40, 108, 82, 8, '#fff', 'opacity=".8"') + at(x, y, s, 1) + n1(x - 46, y - 32, '١٢٣٤'[i])).join('')),
  p18: () => out2({ w: 'yusuf', x: 74, f: 'laugh', say: [stpI2, ':)', 'h'] }, { w: 'me', x: 170, f: 'laugh' }),
  p19: () => out2({ w: 'yusuf', x: 74, f: 'talk', say: [stpI2, [headOf('yusuf', 0, 42, .5), 32], '?'] }, { w: 'me', x: 170 }),
  p20: () => roomC(wbd(20, 14, 84, 44, wln(34, 26, 56, 2)), [0, 1, 2, 3].map(i => dayN(128 + i * 30, 30, .36, '١٢٣٤'[i], '#43A047')).join(''), opn(56, 172, .9), pp(PX('yusuf', { x: 104, y: 174, k: 1.0, f: 'laugh', walk: 1, look: [1, 0], R: [132, 126] })), sackG(140, 172, .66), headOf('ahmad', 206, 178, .8)),
  p21: () => duo('pch', { w: 'yusuf', f: 'laugh', say: [nTok(1), sadT(), '>', [headOf('me', -9, 42, .46) + headOf('umar', 9, 42, .46), 48], ':)'], R: [98, 116] }, { w: 'me', f: 'laugh', L: [140, 116] }, { over: at(120, 126, O.orange(), .4) }),
  p22: () => s0('mint', dRx(44, 84, .8), arrow(76, 54, 104, 54, 0), bckP(142, 90, .74, '#8BC34A'), ok(182, 54, 11), headOf('me', 30, 178, .56), headOf('umar', 62, 178, .56), arrow(88, 132, 112, 132, 0), heart(146, 132, 20), ok(182, 132, 11)),
  p23: () => s0('blue', whoB(66, 84), arrow(104, 84, 128, 84, 0), exB(184, 128, .5, 'mrd', { f: 'sad' }), qm(66, 164, 40), dayN(184, 40, .56, '٣٠', '#1E88E5')),

  x0: () => sc('yel', pp(PX('ahmad', { x: 100, y: 176, k: 1.12, f: 'sad', L: [90, 118], R: [112, 118] })), bub(150, 14, 82, 74, 118, 74, at(-18, 18, O.plate(), .36) + at(20, 22, cupW(0, 0, .56, 0), 1))),
  x1: () => sc('pink', pp(PX('ahmad', { x: 110, y: 178, k: 1.2, f: 'pain', L: [96, 124], R: [124, 124] })), pnB(110, 124, 1.5), arrow(198, 92, 144, 116, .2)),
  x2: () => s0('lil', dayN(38, 70, .84, '١', '#8E24AA'), dayN(106, 70, .84, '٢', '#8E24AA'), dayN(174, 70, .84, '٣', '#8E24AA'), arrow(20, 128, 170, 128, 0), headOf('ahmad', 206, 184, .7), pnB(206, 104, .8)),
  x3: () => sc('blue', fcB('ahmad', 84, 108, 1.8, { f: 'sad' }).b, C(84, 113, 8, '#FF5252', 'opacity=".75"'), drp(80, 132, 1), at(180, 66, dCo(-22, 0, 1), 1), no(204, 40, 12), tisB(188, 156, 1.1)),
  x4: () => s0('pch', dSp(48, 88, .9), dSp(114, 88, .9), dSp(180, 88, .9), n1(48, 152, '١'), n1(114, 152, '٢'), n1(180, 152, '٣')),
  x5: () => cm('ok', at(136, 160, O.milk(), .8) + P('M172 118H204L200 160H176z', '#fff', '#78909C', 2.4) + W('M182 108q-6 -6 0 -12t0 -10M194 108q-6 -6 0 -12t0 -10', '#FF7043', 3.4), { w: 'doctor' }),
  x6: () => duo('blue', { w: 'ahmad', f: 'sad', say: [[C(0, 0, 9, '#FF5252') + drp(0, 14, .5), 26], tisI, 'palm'], R: [98, 104] }, { w: 'mom' }),
  x7: () => clnC(pp(PX('ahmad', { x: 52, y: 174, k: .98, f: 'talk', look: [1, 0], R: [94, 108] })), pp(PX('nurse', { x: 190, y: 146, k: .84, look: [-1, 0] })), cntr(172, 174, 110), bubI(64, 62, [h8('dad'), '>', stpI2, 'clock', 'palm'], 1)),
};
function dkSun() { return [C(-8, 0, 8, '#FFB300') + W('M4 0H16M11 -5L16 0L11 5', '#E53935', 3.4), 42]; }
function shieldQ(x, y, k) { return at(x, y, P('M0 -26L22 -18V2Q20 20 0 28Q-20 20 -22 2V-18z', '#66BB6A', '#2E7D32', 3) + W('M-9 0L-2 8L11 -8', '#fff', 5), k); }
function batT() { return [at(0, 0, fBat(0, 0, .8, .12), 1), 38]; }
function windQ() { return W('M-16 -6q8 -7 14 0t14 0M-16 6q8 -7 14 0t14 0', '#4FC3F7', 4); }
function dayT() { return [dayN(0, 0, .46, '١', '#E53935'), 38]; }
function star1() { return [star(0, 0, 9), 24]; }
function sadT() { return [headOf('yusuf', 0, 42, .5) + '', 34]; }
function whoB(x, y) { return at(x, y, C(0, 0, 32, '#90A4AE') + T('؟', 0, 17, 48, '#fff'), 1); }
function sackG(x, y, k) { return at(x, y, P('M-34 -56H34L40 0H-40z', '#A1887F', '#6D4C41', 3) + W('M-14 -54Q0 -78 14 -54', '#6D4C41', 4) + C(-12, -60, 10, '#FB8C00') + C(10, -62, 10, '#FB8C00') + P('M-34 -56H34L36 -40H-36z', '#8D6E63'), k); }
function VS(say, who, f2) { return s0('mint', winS('day', 186, 10, 40, 36), bed(74, 172, .74, { w: 'yusuf', f: 'sad' }), pp(PX('me', { x: 160, y: 176, k: .9, look: [-1, 0], f: who === 'me' ? f2 || 'talk' : '', L: who === 'me' ? [128, 104] : undefined })), pp(PX('umar', { x: 210, y: 176, k: .9, look: [-1, 0], f: who === 'umar' ? f2 || 'talk' : '', L: who === 'umar' ? [180, 104] : undefined })), bubI(who === 'me' ? 152 : 202, 72, say, -1)); }
return S;

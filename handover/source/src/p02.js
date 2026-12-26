/* পাঠ ২ : কলম ও খাতা */
const NM = () => isF() ? 'فَاطِمَةُ' : 'أَحْمَدُ';
const pg = (inr, x = 128, y = 158, w = 150, h = 118, c = '#fff') => R(x - w / 2, y - h, w, h, 5, c, 'stroke="#B0BEC5" stroke-width="2"') + inr;
const rul = (x, y, w, n, gap, c) => Array.from({ length: n }, (_, i) => W(`M${x} ${y + i * gap}h${w}`, c || '#BBDEFB', 2)).join('');
/* টেবিলে বসে কাজ: পেছনে মানুষ, সামনে খাতা */
const desk = (bg, d, inr, ov = '') => { const p = PX('me', Object.assign({ x: 62, y: 172, k: 1.05, look: [1, .7], R: [118, 116], L: [92, 122] }, d)); return wrap(bg, p.b + table(84, 128, 150, 48) + inr + p.a + ov); };
const flat = (x, y, w, c, inr = '') => P(`M${x - w / 2} ${y}L${x - w / 2 + 14} ${y - 26}H${x + w / 2 + 14}L${x + w / 2} ${y}z`, c || '#fff', '#90A4AE', 1.6) + inr;
const wrong = (x, y, w = 40) => W(`M${x - w / 2} ${y}h${w}`, '#5D4037', 6, 'stroke-dasharray="12 7"') + `<ellipse cx="${x}" cy="${y}" rx="${w / 2 + 11}" ry="14" fill="none" stroke="#E53935" stroke-width="3.6"/>`;
const pic1 = (x, y, w, h) => scenery(x, y, w, h);
const S = {
  k0: () => s0('blue', shadow(120, 162, 50), o('pen', 92, 156, 1.35, 40), W('M100 152q14 -14 26 -2t26 -2t26 0', '#1E88E5', 5)),
  k1: () => s0('yel', shadow(120, 162, 50), o('pencil', 92, 156, 1.35, 40), W('M100 152q14 -14 26 -2t26 -2t26 0', '#757575', 5)),
  k2: () => big('mint', 'notebookc', 1.35),
  k3: () => { const p = PX('me', { x: 58, y: 172, k: 1.1, f: 'talk', look: [.6, 0], L: [50, 118], R: [112, 96] }); return sc('pch', pp(p), R(122, 58, 104, 62, 9, '#fff', 'stroke="#FB8C00" stroke-width="4"'), P('M122 76V67a9 9 0 0 1 9 -9h86a9 9 0 0 1 9 9v9z', '#FB8C00'), C(174, 67, 4, '#fff'), T(NM(), 174, 108, 29, '#C62828'), arrow(98, 128, 122, 112, -.2)); },
  k4: () => s0('lil', shadow(120, 162, 46), R(66, 28, 108, 128, 14, '#fff', 'stroke="#7E57C2" stroke-width="5"'), T('ب', 120, 112, 86, '#5E35B1')),
  k5: () => s0('yel', pg(rul(66, 74, 124, 3, 32) + T('بِسْمِ اللَّهِ', 128, 98, 44, '#1565C0'), 128, 150, 156, 116), star(38, 44, 13), star(212, 34, 14), star(30, 96, 9), o('pen', 176, 150, .7, 32)),
  k6: () => s0('pink', pg(lines(68, 58, 120, 4, 26, { sw: 6, c: '#CFD8DC' }), 128, 156, 156, 126), R(92, 72, 76, 28, 4, '#fff'), wrong(130, 86, 52), no(178, 70, 15), arrow(222, 126, 170, 98, .2)),
  k7: () => s0('blue', shadow(120, 162, 50), R(62, 30, 116, 126, 9, '#fff', 'stroke="#90A4AE" stroke-width="2"'), P('M62 60V39a9 9 0 0 1 9 -9h98a9 9 0 0 1 9 9v21z', '#E53935'), W('M88 22v18M152 22v18', '#546E7A', 6), T('١٥', 120, 134, 74, '#37474F'), o('sun', 208, 72, .62)),
  k8: () => s0('mint', shadow(108, 164, 56), o('notebook', 108, 160, 1.35, 0, [0, 1, 2].map(i => R(18, -84 + i * 26, 14, 14, 3, '#fff', 'stroke="#2E7D32" stroke-width="2.4"') + W(`M10 ${-77 + i * 26}H-12`, '#546E7A', 4)).join('') + W('M21 -77l4 4 7 -8', '#2E7D32', 3.4)), P('M176 92l28 -24 28 24v36h-56z', '#FFE0B2'), W('M172 94L204 66L236 94', '#E8873A', 6), R(196, 104, 16, 24, 2, '#8D6E63'), o('sun', 204, 58, .42)),
  k9: () => big('pch', 'paper', 1.3),
  k10: () => s0('blue', shadow(120, 140, 70), o('eraser', 116, 134, 1.5)),
  k11: () => s0('mint', shadow(120, 142, 80), o('ruler', 120, 128, 1.6)),
  k12: () => s0('yel', shadow(114, 146, 64), o('sharpener', 112, 140, 1.7), P('M50 58q10 -16 24 -8q-10 4 -8 14q-8 4 -16 -6z', '#FFE0B2', '#E65100', 1.5)),
  k13: () => s0('lil', R(24, 40, 192, 98, 8, '#fff', 'stroke="#B39DDB" stroke-width="3"'), `<rect class="glow" x="36" y="66" width="168" height="46" rx="10" fill="#FFE082"/>`, ['#1565C0', '#2E7D32', '#C62828'].map((c, i) => R(148 - i * 54, 76, 44, 26, 7, c) + W(`M${156 - i * 54} 89h28`, '#fff', 4)).join(''), C(38, 100, 3, '#263238')),

  d0: () => s0('blue', at(120, 0, P('M-6 48L-88 60V148L-6 152z', '#fff', '#B0BEC5', 2) + rul(-78, 74, 62, 6, 12) + P('M-6 48L62 26L76 126L-6 152z', '#5C6BC0', '#3949AB', 2) + R(8, 54, 34, 20, 3, '#fff', 'transform="rotate(-12 24 64)"') + [0, 1, 2, 3, 4, 5].map(i => W(`M-13 ${58 + i * 17}h14`, '#78909C', 4)).join('')), bigHand(190, 84), arrow(80, 36, 150, 18, .25)),
  d1: () => { const p = PX('me', { x: 82, y: 206, k: 1.5, look: [.8, .1], R: [160, 110] }); return s0('yel', p.b, o('pencil', 166, 144, .95, 8), p.a, GL(300, 0, 1)); },
  d2: () => s0('mint', o('sharpener', 100, 142, 1.25), `<g transform="translate(78 114) rotate(80) scale(1.25)">${R(-7, -96, 14, 86, 0, '#FFB300')}${R(-7, -104, 14, 9, 3, '#F48FB1')}</g>`, bigHand(176, 96), W('M150 62a22 22 0 1 1 22 20', '#E53935', 5), P('M172 90l-2 -16 13 7z', '#E53935'), P('M44 66q10 -14 22 -6q-10 4 -7 12q-9 3 -15 -6zM30 92q9 -11 18 -4q-8 3 -6 10q-8 2 -12 -6z', '#FFE0B2', '#E65100', 1.4)),
  d3: () => s0('pch', pg(rul(66, 92, 124, 4, 18) + T(NM(), 172, 78, 30, '#1565C0') + R(66, 50, 44, 30, 5, '#FFEBEE', 'stroke="#E53935" stroke-width="2"') + T('١٥', 88, 73, 24, '#C62828'), 128, 160, 156, 126), o('pen', 124, 96, .62, 34), bigHand(148, 66)),
  d4: () => s0('blue', pg('', 124, 164, 190, 140), o('ruler', 122, 126, 1.35), W('M54 84L188 50', '#E53935', 5), o('pencil', 188, 50, .62, 24), bigHand(204, 18), bigHand(62, 122, 0, 1)),
  d5: () => s0('mint', at(68, 0, open(0, 48, .82, { c: '#26A69A', hl: 1 })), pg(rul(140, 74, 78, 5, 17) + W('M212 88h-52', '#5D4037', 5, 'stroke-dasharray="12 7"'), 180, 158, 96, 112), o('pencil', 158, 88, .6, 30), arrow(96, 34, 172, 32, .28)),
  d6: () => { const p = PX('me', { x: 52, y: 172, k: 1.05, f: 'talk', look: [1, .3], R: [110, 120], L: [92, 134] }); return sc('lil', p.b, pg(rul(118, 92, 100, 4, 18) + `<rect class="glow" x="112" y="60" width="112" height="24" rx="6" fill="#FFE082"/>` + W('M214 72h-88', '#C62828', 6, 'stroke-dasharray="20 10"'), 168, 162, 124, 116), p.a, eye(92, 48)); },
  d7: () => s0('pink', pg(lines(64, 62, 128, 4, 25, { sw: 6, c: '#CFD8DC' }), 128, 162, 160, 124), R(96, 74, 70, 28, 4, '#fff'), wrong(130, 87, 48), bigHand(142, 104, 1), W('M206 26V50', '#E53935', 9), C(206, 64, 5.4, '#E53935'), W('M34 26V50', '#E53935', 9), C(34, 64, 5.4, '#E53935')),
  d8: () => s0('blue', pg(lines(64, 62, 128, 4, 25, { sw: 6, c: '#CFD8DC' }), 128, 162, 160, 124), R(88, 74, 82, 28, 4, '#fff'), W('M160 87h-22', '#5D4037', 6), W('M126 87h-18', '#BCAAA4', 5, 'stroke-dasharray="2 8"'), o('eraser', 116, 98, .62), bigHand(132, 76), W('M92 62l-9 -7M86 74l-11 -2M92 106l-9 6', '#EC407A', 4)),
  d9: () => s0('mint', pg('', 124, 158, 190, 112), W('M176 86h-40', '#5D4037', 7, 'stroke-dasharray="14 8"'), W('M182 98L130 74', '#E53935', 5), arrow(120, 86, 98, 86, 0, GRN), W('M88 86h-40', '#2E7D32', 7, 'stroke-dasharray="14 8"'), ok(28, 86, 13), o('pencil', 50, 90, .62, 30), bigHand(66, 46), W('M182 124H52M182 142H90', '#CFD8DC', 5)),
  d10: () => { const p = PX('me', { x: 58, y: 172, k: 1.05, f: 'laugh', look: [.4, 0], L: [26, 74], R: [92, 74] }); return sc('yel', pp(p), o('notebook', 168, 158, 1.12, 0, [0, 1, 2, 3].map(i => R(18, -88 + i * 21, 13, 13, 3, '#C8E6C9') + W(`M10 ${-81 + i * 21}H-12`, '#546E7A', 4) + W(`M20 ${-82 + i * 21}l4 4 7 -8`, '#2E7D32', 3.4)).join('')), ok(210, 52, 15)); },
  d11: () => s0('lil', at(120, 0, P('M-6 44L-88 56V146L-6 152z', '#fff', '#B0BEC5', 2) + rul(-78, 72, 62, 6, 12) + P('M-6 44L42 22L52 122L-6 152z', '#5C6BC0', '#3949AB', 2) + [0, 1, 2, 3, 4, 5].map(i => W(`M-13 ${56 + i * 17}h14`, '#78909C', 4)).join('')), bigHand(164, 76), arrow(150, 24, 70, 34, -.3)),
  d12: () => { const p = PX('me', { x: 58, y: 170, k: 1.05, look: [1, .5], R: [134, 100] }); return sc('mint', table(106, 122, 124, 46), p.b, `<g transform="translate(172 118) rotate(-90) scale(.75)">${O.pencil()}</g>`, p.a, arrow(158, 60, 158, 104, 0)); },

  q0a: () => duo('blue', { w: 'yusuf', say: ['<g>' + R(-20, -12, 40, 24, 5, '#fff', 'stroke="#FB8C00" stroke-width="2.6"') + W('M-11 1h22', '#C62828', 4, 'stroke-dasharray="3 6"') + '</g>', '?'], point: [104, 104] }, { w: 'ahmad' }),
  q0b: () => duo('blue', { w: 'yusuf' }, { w: 'ahmad', say: [[R(-34, -14, 68, 28, 6, '#fff', 'stroke="#FB8C00" stroke-width="2.6"') + T(NM(), 0, 8, 20, '#C62828'), 68]], L: [176, 118] }, { over: '' }),
  q1a: () => duo('pch', { w: 'sister', say: ['<g>' + R(-20, -12, 40, 24, 5, '#fff', 'stroke="#FB8C00" stroke-width="2.6"') + W('M-11 1h22', '#C62828', 4, 'stroke-dasharray="3 6"') + '</g>', '?'], point: [104, 104] }, { w: 'maryam' }),
  q1bB: () => duo('pch', { w: 'umar' }, { w: 'yusuf', say: [[R(-32, -14, 64, 28, 6, '#fff', 'stroke="#FB8C00" stroke-width="2.6"') + T('يُوسُفُ', 0, 7, 20, '#C62828'), 64]], L: [176, 118] }),
  q1b: () => duo('pch', { w: 'sister' }, { w: 'maryam', say: [[R(-32, -14, 64, 28, 6, '#fff', 'stroke="#FB8C00" stroke-width="2.6"') + T('مَرْيَمُ', 0, 7, 20, '#C62828'), 64]], L: [176, 118] }),
  q2a: () => duo('mint', { w: 'yusuf', say: ['pencil', '?'], point: [98, 116] }, { w: 'ahmad', L: [160, 126], R: [196, 126] }, { mid: table(128, 134, 108, 40) + flat(178, 134, 60) }),
  q2b: () => duo('mint', { w: 'yusuf' }, { w: 'ahmad', say: ['notebook'], L: [160, 118], R: [204, 126] }, { mid: table(128, 134, 108, 40) + flat(178, 134, 64, '#fff', W('M200 116h-38M196 124h-38', '#1565C0', 3)) + o('pencil', 158, 122, .4, 24) }),
  q3a: () => duo('lil', { w: 'ahmad', say: ['pencil', 'pic', '?'], point: [98, 116] }, { w: 'maryam', L: [160, 126], R: [196, 126] }, { mid: table(128, 134, 108, 40) + flat(178, 134, 60) }),
  q3b: () => duo('lil', { w: 'ahmad' }, { w: 'maryam', say: ['s', 'pic', 's'], L: [150, 104], R: [214, 112] }, { mid: at(182, 122, pictureOn(-30, -22, 60, 42), 1) + o('pencil', 148, 118, .42, 26) }),
  q4a: () => duo('yel', { w: 'yusuf', say: ['eraser', '?'], R: [98, 118] }, { w: 'ahmad' }),
  q4b: () => duo('yel', { w: 'yusuf' }, { w: 'ahmad', f: 'worry', say: ['n:eraser', 'n', 'sorry'], L: [150, 116], R: [222, 116] }),
  q5a: () => duo('pink', { w: 'yusuf', say: ['pen', '?'], point: [104, 108] }, { w: 'ahmad' }, { mid: o('pen', 122, 140, .55, 20) + GL(122, 114, 22).replace('#FFE082"', '#FFE082" opacity=".6"') + o('pen', 122, 140, .55, 20) }),
  q5b: () => duo('pink', { w: 'yusuf' }, { w: 'ahmad', say: ['pen', '>', headOf('brother', 0, 42, .52)], L: [146, 116] }, { mid: o('pen', 122, 140, .55, 20) }),
  q6a: () => duo('mint', { w: 'ahmad', say: ['pen', '#١ ٢ ٣', '?'], R: [98, 118] }, { w: 'maryam' }),
  q6b: () => duo('mint', { w: 'ahmad' }, { w: 'maryam', f: 'laugh', say: ['pens', 'pens'], L: [160, 112], R: [212, 112] }, { mid: '', over: o('pens', 164, 150, .4) + o('pens', 208, 150, .4) }),
  q7a: () => duo('blue', { w: 'ahmad', say: ['<g>' + W('M-12 4h24', '#5D4037', 5) + W('M-14 12L14 -6', '#E53935', 4) + '</g>', 'y', '?'], point: [98, 116] }, { w: 'maryam', L: [160, 126], R: [204, 128] }, { mid: table(128, 134, 108, 40) + flat(178, 134, 60, '#fff', W('M200 116h-30', '#5D4037', 3)) }),
  q7b: () => duo('blue', { w: 'ahmad' }, { w: 'maryam', say: ['y', 'pencil'], L: [156, 114], R: [212, 128] }, { mid: table(120, 134, 116, 40) + flat(178, 134, 84, '#fff', W('M210 114h-24', '#5D4037', 3.4) + W('M212 118l-28 -8', '#E53935', 3) + W('M178 114h-20', '#2E7D32', 3.4) + W('M206 126h-22', '#5D4037', 3.4) + W('M208 130l-26 -8', '#E53935', 3)) }),

  c0a: () => cm('ok', pg(rul(118, 110, 98, 3, 16) + T(NM(), 186, 92, 27, '#1565C0'), 168, 158, 116, 102) + o('pen', 146, 104, .6, 30) + bigHand(166, 80)),
  c0b: () => cm('no', table(104, 116, 132, 54) + W('M148 112q10 -10 18 0t18 0t18 0', '#1E88E5', 5) + o('pen', 146, 112, .66, 34) + bigHand(168, 84)),
  c1a: () => cm('ok', pg(lines(120, 76, 94, 4, 22, { sw: 5, c: '#CFD8DC' }), 168, 158, 116, 106) + R(130, 86, 72, 24, 3, '#fff') + W('M196 98h-20', '#5D4037', 5) + o('eraser', 156, 110, .56) + bigHand(170, 90)),
  c1b: () => cm('no', pg(lines(120, 62, 94, 5, 22, { sw: 5, c: '#CFD8DC' }), 168, 158, 116, 116) + R(126, 90, 84, 28, 3, '#fff') + W('M198 104h-60', '#5D4037', 7, 'stroke-dasharray="16 8"') + W('M204 98L132 110M204 110L132 98M206 104H130', '#1E88E5', 4)),
  c2a: () => cm('ok', pg('', 168, 158, 124, 110) + o('ruler', 166, 134, .86) + W('M122 106L208 84', '#E53935', 5) + o('pencil', 208, 84, .5, 24)),
  c2b: () => cm('no', at(168, 0, open(0, 66, .98, { c: '#26A69A' }) + face(30, 100, 14, 1) + W('M-50 92q14 -22 28 0t24 0', '#E53935', 4) + star(-34, 118, 9, '#7E57C2')) + o('pencil', 198, 110, .5, 34)),
  c3a: () => cm('ok', o('sharpener', 160, 142, .9) + `<g transform="translate(146 122) rotate(76)">${R(-6, -84, 12, 74, 0, '#FFB300')}${R(-6, -92, 12, 9, 3, '#F48FB1')}</g>` + W('M176 66a16 16 0 1 1 16 14', '#E53935', 4.4) + P('M192 88l-2 -14 12 6z', '#E53935') + P('M122 92q8 -12 18 -5q-8 3 -6 10q-7 2 -12 -5z', '#FFE0B2', '#E65100', 1.3)),
  c3b: () => cm('no', P('M126 66H206V108L126 124z', '#fff', '#90A4AE', 2) + P('M126 124L206 108L214 142L140 156z', '#ECEFF1', '#90A4AE', 2) + W('M138 80h54M138 92h40', '#CFD8DC', 4) + arrow(222, 148, 218, 88, .4)),
  c4a: () => cm('ok', pg('', 168, 158, 118, 104) + [0, 1, 2].map(i => W(`M216 ${78 + i * 27}h-26`, '#5D4037', 5) + W(`M218 ${84 + i * 27}l-30 -12`, '#E53935', 4) + W(`M172 ${78 + i * 27}h-26`, '#2E7D32', 5) + W(`M124 ${78 + i * 27}l5 5 9 -10`, '#43A047', 4)).join('')),
  c4b: () => { const b = PX('umar', { x: 198, y: 158, k: .8, look: [-1, .6], L: [172, 116] }); return cm('no', headOf('yusuf', 134, 126, .8) + table(108, 124, 126, 44) + flat(136, 124, 38, '#fff', W('M150 108h-22M148 116h-22', '#1565C0', 2.6)) + pp(b, flat(184, 124, 34, '#fff', W('M196 110h-16', '#1565C0', 2.6)) + o('pencil', 172, 120, .32, -20)) + gaze(178, 90, 146, 108)); },

  r0a: () => duo('sky', { w: 'yusuf', say: ['pen', '?'], R: [98, 116] }, { w: 'man' }),
  r0b: () => duo('sky', { w: 'yusuf', R: [92, 118] }, { w: 'man', say: ['y', ':)'], give: 'pen' }),
  r1a: () => duo('pch', { w: 'ahmad', say: ['ruler', '<'], R: [100, 112] }, { w: 'man', hold: 'ruler' }),
  r1b: () => duo('pch', { w: 'ahmad', R: [94, 118] }, { w: 'man', say: [':)'], give: 'ruler', hk: .46 }),
  r2a: () => duo('lil', { w: 'ahmad', say: ['eraser', '<', '?'], R: [100, 112] }, { w: 'maryam', hold: 'eraser' }),
  r2b: () => duo('lil', { w: 'ahmad', R: [94, 118] }, { w: 'maryam', say: ['y', ':)'], give: 'eraser', hk: .42 }),
  r3a: () => duo('pink', { w: 'ahmad', f: 'worry', say: ['sorry', 'n'], R: [92, 122] }, { w: 'yusuf' }, { mid: at(118, 128, o('sheet', 0, 12, .42) + wrong(0, -8, 16).replace('stroke-width="3.6"', 'stroke-width="2.4"')) }),
  r3b: () => duo('pink', { w: 'ahmad', f: 'worry' }, { w: 'yusuf', say: [':)', 'thumb'], L: [150, 104] }),
  r4a: () => duo('yel', { w: 'mom', say: ['s', 'thumb', 's'], R: [96, 96] }, { w: 'maryam', hold: 'notebook' }),
  r4b: () => duo('yel', { w: 'mom' }, { w: 'maryam', f: 'laugh', say: ['h'], L: [176, 112], R: [196, 112] }),
};
/* সংলাপ: আহমাদ বাঁয়ে, মারইয়াম ডানে, মাঝে এক টেবিল */
const dt = (a, b, mid = '', x = {}) => duo('yel', Object.assign({ w: 'ahmad', L: [44, 124], R: [82, 126] }, a), Object.assign({ w: 'maryam', L: [158, 126], R: [198, 124] }, b), Object.assign({ mid: table(14, 134, 212, 42) + mid, back: shelf(82, 60, 76, { h: 26, seed: 2 }) }, x));
const MP = flat(176, 134, 52, '#fff', W('M196 116h-32M192 124h-32', '#1565C0', 3)), AP = flat(56, 134, 54, '#fff'), AP2 = flat(56, 134, 54, '#fff', scenery(44, 111, 34, 20)), ER = (x, y = 134) => o('eraser', x, y, .3);
Object.assign(S, {
  g0: () => dt({ say: ['pencil', '?'] }, {}, MP + AP),
  g1: () => dt({}, { say: ['notebook', '+', headOf('ahmad', 0, 42, .52), '?'] }, MP + AP),
  g2: () => dt({ say: ['pic', '+', 'eraser', '?'] }, {}, AP2 + MP),
  g3: () => dt({ R: [92, 118] }, { say: ['y', ':)'], give: 'eraser' }, AP2),
  g4: () => dt({ say: ['h', 'sharpener', '?'] }, {}, AP2 + MP + ER(100)),
  g5: () => dt({}, { say: ['sharpener', '<g>' + table(-15, 2, 30, 14).replace(/stroke-width="8"/, 'stroke-width="4"') + W('M0 -14V-4', '#E53935', 4) + '</g>'], L: [142, 122] }, AP2 + MP + o('sharpener', 122, 134, .4) + arrow(122, 84, 122, 108, 0)),
  g6: () => dt({ f: 'laugh', say: ['s', 'pic', 's'], L: [84, 112], R: [128, 112] }, { f: 'wow' }, at(106, 116, pictureOn(-22, -18, 44, 32))),
  g7: () => dt({ R: [92, 122] }, { say: ['thumb', '+', 'notebook', '<g>' + W('M-10 2l6 7 13 -15', '#43A047', 5) + '</g>', '?'], L: [146, 118] }, o('notebook', 118, 142, .42)),
  g8: () => dt({ f: 'wow', say: ['y', '<g>' + wrong(0, 0, 18) + '</g>', '!'], R: [96, 126], L: [60, 126] }, {}, flat(84, 134, 60, '#fff', wrong(84, 120, 16).replace('3.6', '2.6'))),
  g9: () => dt({}, { f: 'wow', say: ['<g>' + lens(-3, -3, 10, '') .replace('stroke-width="8"', 'stroke-width="5"') + '</g>', '?'], L: [132, 124] }, flat(84, 134, 60, '#fff')),
  g10: () => dt({ say: ['<g>' + R(-16, -15, 32, 30, 3, '#fff', 'stroke="#90A4AE"') + R(-14, -12, 28, 9, 2, '#FFD54F') + W('M-9 -7.5H9', '#C62828', 3) + W('M-10 3H10M-10 10H10', '#CFD8DC', 3) + '</g>', '+', 'eraser'], R: [104, 122] }, {}, flat(110, 134, 64, '#fff', wrong(112, 118, 18).replace('3.6', '2.6'))),
  g11: () => dt({ hold: 'eraser', hk: .3 }, { f: 'wow', say: ['eraser', '?', headOf('ahmad', 0, 42, .52)], point: [128, 110] }, MP),
  g12: () => dt({ f: 'worry', say: ['sorry'], give: 'eraser' }, { L: [150, 118] }, MP),
  g13: () => dt({}, { f: 'laugh', say: [':)', 'h'], hold: 'eraser', hk: .34 }),
});
/* গল্প: আহমাদ নিজের কথা বলছে */
const A = d => PX('ahmad', Object.assign({ x: 58, y: 172, k: 1.05 }, d));
Object.assign(S, {
  p0: () => { const p = A({ x: 120, y: 208, k: 1.45, f: 'talk', L: [104, 150], R: [176, 120] }); return s0('sky', pp(p), R(150, 20, 78, 34, 8, '#fff', 'stroke="#FB8C00" stroke-width="3"'), T(NM(), 189, 45, 24, '#C62828')); },
  p1: () => { const p = A({ f: 'talk', R: [106, 108] }); return sc('mint', table(100, 126, 130, 44), p.b, o('notebookc', 144, 126, .62), o('pencil', 200, 126, .66, 0), p.a, arrow(196, 26, 196, 52, 0), arrow(144, 26, 144, 56, 0)); },
  p2: () => s0('yel', at(-6, 6, o('sharpener', 92, 122, .9) + `<g transform="translate(76 102) rotate(80) scale(.95)">${R(-7, -80, 14, 70, 0, '#FFB300')}</g>`), arrow(120, 130, 142, 138, -.1), pg(rul(150, 108, 74, 3, 16) + T(NM(), 203, 92, 19, '#1565C0') + T('١٥', 160, 92, 17, '#C62828'), 186, 166, 92, 104), C(40, 34, 12, '#FB8C00'), T('١', 40, 40, 18, '#fff'), C(214, 34, 12, '#FB8C00'), T('٢', 214, 40, 18, '#fff')),
  p3: () => s0('lil', at(66, 0, open(0, 46, .8, { c: '#26A69A', rhl: 1 })), arrow(100, 26, 176, 34, .2), pg(rul(140, 76, 78, 5, 17) + W('M212 90h-60', '#5D4037', 5, 'stroke-dasharray="12 7"'), 180, 160, 96, 114), o('pencil', 152, 92, .6, 30), star(206, 38, 9), eye(44, 28)),
  p4: () => s0('pink', pg(rul(60, 74, 136, 4, 24) + W('M188 68h-26M150 68h-34M104 68h-30', '#1565C0', 7) + R(92, 80, 62, 26, 3, '#fff') + wrong(122, 92, 42), 128, 160, 164, 124), star(34, 34, 12), star(214, 30, 12), W('M218 120V142', '#E53935', 8), C(218, 155, 5, '#E53935')),
  p5: () => { const p = A({ look: [1, .4], R: [120, 116], L: [94, 130] }); return sc('pch', p.b, o('dict', 158, 158, .92), p.a, lens(206, 62, 20, W('M195 62h22', '#C62828', 6)), gaze(82, 86, 182, 66)); },
  p6: () => s0('mint', pg('', 78, 150, 128, 88), W('M126 94h-20', '#5D4037', 6), o('eraser', 72, 110, .6), C(34, 32, 12, '#FB8C00'), T('١', 34, 38, 18, '#fff'), pg('', 176, 170, 104, 74), W('M214 122h-60', '#2E7D32', 6, 'stroke-dasharray="14 7"'), o('pencil', 150, 126, .44, 30), C(146, 40, 12, '#FB8C00'), T('٢', 146, 46, 18, '#fff'), ok(212, 44, 17), W('M170 44h20', '#90A4AE', 3)),
  p7: () => dt({ f: 'talk', say: [headOf('maryam', 0, 42, .52), 'pencil', '?'], point: [108, 112] }, {}, flat(176, 134, 56, '#F8BBD0')),
  p8: () => { const m = PX('maryam', { x: 58, y: 172, k: 1.02, look: [1, .5], R: [120, 116], L: [92, 128] }); return sc('pink', m.b, table(88, 134, 146, 40), at(166, 134, P('M-52 0L-38 -40H44L52 0z', '#fff', '#EC407A', 2.5) + carPic(-32, -36, 34, 22) + W('M40 -28H14M42 -18H14', '#7E57C2', 3)), W('M124 124q10 -14 20 -4t18 -4', '#1E88E5', 4), o('pencil', 122, 124, .46, 24), m.a, qm(206, 74, 54)); },
  p9: () => s0('pink', shadow(120, 162, 60), o('mag', 120, 158, 1.25), W('M88 92q14 -24 28 0t26 0', '#1E88E5', 6), o('pencil', 142, 92, .7, 30), ban(120, 94, 64)),
  p10: () => duo('mint', { w: 'ahmad', say: ['paper', '+', 'ruler', 'pencil'], give: 'paper' }, { w: 'maryam', L: [146, 116] }),
  p11: () => duo('yel', { w: 'ahmad', f: 'laugh', say: ['s', 'thumb', 's'], R: [94, 92] }, { w: 'maryam', f: 'laugh' }),
  p13: () => s0('blue', pg(scenery(30, 62, 84, 56) + R(38, 124, 68, 24, 4, '#FFF8E1', 'stroke="#FB8C00" stroke-width="2.4"') + T('مَرْيَمُ', 72, 144, 18, '#C62828'), 72, 156, 104, 104), o('pencil', 34, 142, .5, -30), arrow(128, 100, 158, 84, .2), shelf(146, 104, 88, { h: 36, gap: [2, 5] }), o('paper', 188, 104, .4), C(24, 34, 12, '#FB8C00'), T('١', 24, 40, 18, '#fff'), C(218, 40, 12, '#FB8C00'), T('٢', 218, 46, 18, '#fff')),
  p14: () => { const p = A({ look: [1, .4], R: [150, 106], L: [96, 112] }); return sc('mint', table(100, 126, 130, 44), p.b, o('notebookc', 124, 126, .52), book(176, 104, 34, 44, '#26A69A', {}), p.a, arrow(208, 48, 184, 76, -.2)); },
  p12: () => s0('lil', pg(scenery(66, 52, 116, 86), 124, 156, 144, 120), star(30, 44, 14), star(214, 40, 15), star(28, 110, 9), star(218, 112, 10), heart(204, 146, 11), o('ruler', 60, 160, .4), o('pencil', 188, 150, .5, 30)),
});
/* শব্দ বদলে নতুন বাক্য */
Object.assign(S, {
  x0: () => meput('blue', 'shelf', 'notebookc'),
  x1: () => meput('yel', 'chair', 'ruler', .6),
  x2: () => duo('pink', { w: 'yusuf' }, { w: 'ahmad', say: ['notebookc', '>', headOf('brother', 0, 42, .52)], L: [146, 116] }, { mid: o('notebookc', 122, 140, .46) }),
  x3: () => duo('pink', { w: 'yusuf' }, { w: 'ahmad', say: ['ruler', '>', headOf('brother', 0, 42, .52)], L: [146, 116] }, { mid: o('ruler', 118, 130, .42) }),
  x4: () => duo('yel', { w: 'yusuf', say: ['pen', '?'], R: [98, 118] }, { w: 'ahmad' }),
  x5: () => duo('yel', { w: 'yusuf', say: ['sharpener', '?'], R: [98, 118] }, { w: 'ahmad' }),
  x6: () => duo('pch', { w: 'ahmad', say: ['notebookc', '<'], R: [100, 112] }, { w: 'man', hold: 'notebookc' }),
  x7: () => duo('pch', { w: 'ahmad', say: ['paper', '<'], R: [100, 112] }, { w: 'man', hold: 'paper' }),
});
return S;

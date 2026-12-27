  /* ---------- ছোট রেখা-সহায়ক ---------- */
  const R = (x, y, w, h, r, c, e) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"${e ? ' ' + e : ''}/>`;
  const C = (x, y, r, c, e) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${e ? ' ' + e : ''}/>`;
  const E = (x, y, a, b, c, e) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"${e ? ' ' + e : ''}/>`;
  const P = (d, c, s, w) => `<path d="${d}" fill="${c || 'none'}"${s ? ` stroke="${s}" stroke-width="${w || 1.5}" stroke-linejoin="round"` : ''}/>`;
  const W = (d, s, w, e) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"${e ? ' ' + e : ''}/>`;
  const T = (t, x, y, s, c, e) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="${c || '#37474F'}" direction="rtl"${e || ''}>${t}</text>`;
  const GL = (x, y, r) => `<circle class="glow" cx="${x}" cy="${y}" r="${r}" fill="#FFE082"/>`;
  const fl = s => `<g transform="scale(-1 1)">${s}</g>`;
  /* জিনিস: নিচের মাঝখান (0,0), উচ্চতা মোটামুটি ১০০ */
  const O = (G.PO = G.PO || {});
  const o = (n, x, y, k, rot, a) => { const d = O[n]; if (!d) throw new Error('no object ' + n); return `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''}${k && k !== 1 ? ` scale(${k})` : ''}">${d(a)}</g>`; };
  /* বড় করে একটি জিনিস */
  const big = (bg, n, k = 1.3, extra = '', y = 158) => wrap(bg, shadow(120, y + 2, 46 * k) + o(n, 120, y, k) + extra, 0);
  /* শরীর, মাঝের জিনিস, তারপর হাত */
  const pp = (p, mid = '') => p.b + mid + p.a;
  const sc = (bg, ...s) => wrap(bg, s.join(''));
  const s0 = (bg, ...s) => wrap(bg, s.join(''), 0);

  /* ---------- চরিত্র ---------- */
  const CAST = {
    zawj: { shirt: '#6D4C41', beard: '#5D4037', cap: 1, k: 1.12 }, shab: { shirt: '#F4511E', hair: '#212121', k: 1.06 }, zamil: { shirt: '#AFB42B', hair: '#212121' }, ghad: { shirt: '#6A1B9A', beard: '#212121', k: 1.12 }, umm: { girl: '#8D6E63', dress: '#BCAAA4', k: 1.1 }, mrd: { shirt: '#607D8B', beard: '#4E342E', k: 1.1 }, tifl: { shirt: '#4FC3F7', hair: '#5D4037', k: .74 }, ygma: { girl: '#E0E0E0', dress: '#7986CB', glasses: 1, k: 1.04 }, ngma: { girl: '#CFD8DC', dress: '#80CBC4', glasses: 1, k: 1.04 },
    ahmad: { shirt: TEAL }, hamza: { shirt: '#FFCA28', hair: '#4E342E', k: .74 }, karim: { shirt: '#7E57C2', beard: '#4E342E', k: 1.1 }, amil: { shirt: '#00838F', hair: '#90A4AE', glasses: 1, k: 1.1 }, bilal: { thobe: '#A5B4C4', beard: '#CFD8DC', cap: 1, hair: '#CFD8DC', k: 1.08 }, amm: { thobe: '#FFCC80', beard: '#212121', cap: 1, k: 1.12 }, yusuf: { shirt: '#8BC34A', hair: '#5D4037' }, maryam: { shirt: '#BA68C8', girl: '#F06292' }, umar: { shirt: '#FFA726', hair: '#212121', glasses: 1 },
    mom: { girl: '#7E57C2', dress: '#9575CD', k: 1.12 }, dad: { thobe: '#B0BEC5', beard: '#4E342E', cap: 1, k: 1.14 }, brother: { shirt: '#EF5350', hair: '#212121' }, sister: { girl: '#26C6DA', shirt: '#4DD0E1' },
    gma: { girl: '#ECEFF1', dress: '#A1887F', glasses: 1, k: 1.04 }, gpa: { thobe: '#D7CCC8', beard: '#ECEFF1', cap: 1, hair: '#ECEFF1', glasses: 1, k: 1.08 },
    man: { shirt: '#8D6E63', beard: '#3E2723', k: 1.12 }, woman: { girl: '#00897B', dress: '#4DB6AC', k: 1.1 }, teacher: { thobe: '#ECEFF1', beard: '#3E2723', ghutra: 1, k: 1.14 }, prof: { coat: 0, shirt: '#455A64', beard: '#5D4037', glasses: 1, k: 1.12 },
    seller: { shirt: '#43A047', beard: '#3E2723', apron: '#FFB74D', cap: 1, k: 1.1 }, phar: { shirt: '#66BB6A', coat: 1, beard: '#5D4037', cap: 1, k: 1.12 }, doctor: { shirt: '#4FC3F7', coat: 1, beard: '#4E342E', glasses: 1, k: 1.12 }, nurse: { girl: '#fff', shirt: '#80CBC4', k: 1.08 }, driver: { shirt: '#5C6BC0', beard: '#3E2723', cap: '#3949AB', k: 1.1 }, boss: { shirt: '#37474F', beard: '#3E2723', k: 1.12 }, aunt: { girl: '#5C6BC0', dress: '#9FA8DA', k: 1.1 }, khal: { shirt: '#00897B', beard: '#212121', k: 1.12 }, khala: { girl: '#EC407A', dress: '#F8BBD0', k: 1.1 }, jar: { shirt: '#78909C', beard: '#9E9E9E', hair: '#9E9E9E', glasses: 1, k: 1.1 }, guard: { shirt: '#90A4AE', beard: '#4E342E', cap: '#37474F', pants: '#263238', k: 1.12 }, murq: { shirt: '#D84315', beard: '#6D4C41', hair: '#6D4C41', k: 1.12 }, amin: { shirt: '#9E9D24', beard: '#3E2723', cap: '#FAFAFA', glasses: 1, k: 1.1 }, cousin: { shirt: '#AB47BC', hair: '#5D4037' }, imam: { thobe: '#ECEFF1', beard: '#5D4037', cap: 1, k: 1.14 }
  };
  const PX = (w, d) => { const c = w === 'me' ? null : CAST[w]; if (w !== 'me' && !c) throw new Error('no cast ' + w); const q = Object.assign({ y: 168 }, c || {}, d); if (c && c.k && d && d.k) q.k = d.k * c.k; return w === 'me' ? ME(q) : person(q); };

  /* ---------- কথার বুদ্‌বুদে ছবি ---------- */
  const TOK = {
    seek: [30, () => lens(-3, -3, 10, '').replace('stroke-width="8"', 'stroke-width="5"')], up: [18, () => arrow(0, 14, 0, -13, 0)], down: [18, () => arrow(0, -13, 0, 13, 0)], go: [28, () => W('M0 -7V4L-8 14M0 4L9 13M0 -4L10 0M0 -4L-8 2', '#37474F', 4.6) + C(1, -13, 4.8, '#37474F')], palm: [30, () => W('M-8 9V-7M-3 6V-12M3 6V-12M8 8V-8', SK, 4.6) + R(-11, 0, 22, 14, 6, SK)], mind: [32, () => P('M-12 6a7 7 0 0 1 0 -13a9 9 0 0 1 16 -4a8 8 0 0 1 9 11a6 6 0 0 1 -4 8h-20z', '#fff', '#5C6BC0', 2.4) + C(-10, 13, 2.6, '#5C6BC0')],
    '?': [20, () => qm(0, 12, 36)], '!': [12, () => W('M0 -13V4', '#E53935', 6) + C(0, 13, 3.6, '#E53935')], y: [24, () => ok(0, 0, 11)], n: [24, () => no(0, 0, 11)], h: [24, () => heart(0, 0, 10)], s: [24, () => star(0, 0, 12)],
    ':)': [28, () => face(0, 0, 13, 1)], ':(': [28, () => face(0, 0, 13, 0)], '>': [24, () => arrow(-10, 0, 11, 0, 0)], '<': [24, () => arrow(10, 0, -11, 0, 0)], '+': [16, () => W('M-6 0H6M0 -6V6', '#546E7A', 4)], bulb: [28, () => bulb(0, 3, .72)], eye: [32, () => eye(0, 0)], wave: [30, () => wave(0, 0, .8)], thumb: [30, () => thumb(0, -2, .9)], ban: [30, () => ban(0, 0, 12).replace(/stroke-width="11"/g, 'stroke-width="4"').replace(/stroke-width="6.4"/g, 'stroke-width="3.4"')], sorry: [28, () => at(0, 0, face(0, 0, 13, 0) + E(8, 1, 2.4, 3.6, '#4FC3F7'))], clock: [30, () => clock(0, 0, 14)], dots: [28, () => C(-9, 4, 3.4, '#546E7A') + C(0, 4, 3.4, '#546E7A') + C(9, 4, 3.4, '#546E7A')]
  };
  const WD = { room: 104, mess: 104, kitchen: 104, ac: 108, fan: 128, shoes: 108, brownshoes: 108, belt: 116, blackbelt: 116, desk: 112, stove: 112, pan: 130, bed: 134, num: 112, plane: 110, rug: 124, sofa: 128, dates: 100, sweets: 104, majlis: 104, bus: 120, car: 116, taxi: 116, train: 126, street: 110, sidewalk: 110, crowd: 116, lift: 92, gate: 124, gateo: 168, hood: 124, uni: 122, station: 122, bike: 112, school: 120, hospital: 116, bank: 112, park: 124, resto: 116, square: 120, bridge: 126, crossr: 104, cmap: 110, ticket: 96, busstop: 116, vegs: 112, fruits: 112, market: 128, balance: 106, cert: 124, sched: 106, encyc: 100, lemon: 98, banana: 98, shop: 124, jacket: 122, sweater: 122 };
  const icW = t => Array.isArray(t) ? t[1] : typeof t === 'string' && WD[t.replace(/^n:/, '').split(':')[0]] && /:\.\d/.test(t) ? Math.max(28, WD[t.replace(/^n:/, '').split(':')[0]] * +t.split(':').pop() + 2) : t[0] === '#' ? 6 + t.length * 8 : t[0] === '<' && t.length > 1 ? 34 : TOK[t.replace(/^n:/, '')] ? TOK[t.replace(/^n:/, '')][0] : 34;
  /* 'n:name' = কাটা চিহ্নসহ; 'name:.5' = নিজস্ব মাপ; '১:' = সংখ্যা */
  const ic1 = t => { if (Array.isArray(t)) return t[0]; if (t[0] === '<' && t.length > 1) return t; if (TOK[t]) return TOK[t][1](); if (t[0] === '#') return T(t.slice(1), 0, 9, 25, '#3F6E94'); let bad = ''; if (t.startsWith('n:')) { t = t.slice(2); bad = W('M-13 -13L13 13', '#fff', 7) + W('M-13 -13L13 13', '#E53935', 4); } if (TOK[t]) return TOK[t][1]() + bad; const [nm, k] = t.split(':'); return o(nm, 0, 16, +(k || .32)) + bad; };
  const ic = a => { const w = a.map(icW), s = w.reduce((p, q) => p + q, 0) + (a.length - 1) * 3; let x = -s / 2, r = ''; a.forEach((t, i) => { r += at(f(x + w[i] / 2), 0, ic1(t)); x += w[i] + 3; }); return [r, s]; };
  /* say(x, dir, icons): (x,62)-এর মুখ থেকে বুদ্‌বুদ */
  const bubI = (tx, ty, a, side, top = 6) => { const [r, s] = ic(a), w = Math.max(48, s + 18), h = 44, x = side > 0 ? Math.min(236 - w, Math.max(4, tx - 14)) : Math.max(4, Math.min(236 - w, tx + 14 - w)); return bub(f(x), top, f(w), h, tx, ty, r); };

  /* কাঁধে ব্যাগ */
  const bagStrap = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${W('M-11 -62L22 -28', '#BF360C', 5)}<g transform="translate(24 -2) scale(.36)">${O.bag()}</g></g>`;
  const strap = (p, x, y, k) => p.b + bagStrap(x, y, k) + p.a;

  /* দুজন: বাঁয়ে A, ডানে B. { w:'ahmad', say:[..], hold:'cup', give:'cup', L,R, sit, f } */
  function duo(bg, A, B, x = {}) {
    const X1 = x.x1 || 54, X2 = x.x2 || 186; let s = x.back || '';
    const mk = (d, X, dir) => { d = Object.assign({}, d); const kk = (CAST[d.w] && CAST[d.w].k || 1) * (d.k || 1), by = d.sit ? 128 : 118; const q = Object.assign({ x: X, look: [dir * (d.say ? 1 : .9), 0] }, d); if (d.say && !d.f) q.f = 'talk';
      if (d.hold || d.read) { q.L = q.L || [X - 15, by]; q.R = q.R || [X + 15, by]; }
      if (d.give) { const h = [X + dir * 42, 112]; if (dir > 0) q.R = h; else q.L = h; }
      if (d.point) { if (dir > 0) q.R = d.point; else q.L = d.point; }
      delete q.w; delete q.say; delete q.was; delete q.wear; delete q.hold; delete q.give; delete q.point; delete q.read; if (d.sit) q.sit = dir * (d.sit < 0 ? -1 : 1);
      const p = PX(d.w, q), hk = d.hk || .36; if (d.wear) p.b += bagStrap(X, 168, kk);
      return { b: (d.sit && !d.noch ? chair(X, 170, 1.05 * kk, dir) : '') + p.b + (d.read ? readBook(d.read === 1 ? 'plain' : d.read, X, by - 1) : '') + (d.hold ? o(d.hold, X, by + 18, hk) : ''), a: (d.give ? o(d.give, X + dir * 50, 122, d.hk || .4) : '') + p.a, y: 62 - (kk > 1.05 ? 8 : 0) + (d.dy || 0) }; };
    const a = mk(A, X1, 1), b = mk(B, X2, -1);
    s += a.b + b.b + (x.mid || '') + a.a + b.a + (x.over || '');
    /* আগের কথা: ছোট করে, উত্তরের বুদ্‌বুদের সঙ্গে না লেগে */
    const wid = a => Math.max(48, ic(a)[1] + 18), was = (D, O_, X, y, side) => { const w0 = wid(D.was), wa = O_.say ? wid(O_.say) : 0, tx = X + side * 12, ow = Math.min(236 - wa, Math.max(4, X1 - 2)) + wa, room = (O_.say ? (side > 0 ? Math.max(4, Math.min(236 - wa, X2 - 12 + 14 - wa)) : 240 - ow) : 236) - 10, k = Math.min(.8, room / w0); if (k < .4) return ''; const w = w0 * k; return `<g opacity=".5">${bub(f(side > 0 ? Math.max(4, Math.min(tx - 14, room + 4 - w)) : Math.min(236 - w, Math.max(240 - room - 4, tx + 14 - w))), 6, f(w), f(44 * k), tx, y, `<g transform="scale(${f(k)})">${ic(D.was)[0]}</g>`)}</g>`; };
    if (A.was) s += was(A, B, X1, a.y, 1);
    if (B.was) s += was(B, A, X2, b.y, -1);
    if (A.say) s += bubI(X1 + 12, a.y, A.say, 1);
    if (B.say) s += bubI(X2 - 12, b.y, B.say, -1);
    return wrap(bg, s, x.floor);
  }
  /* আদেশ/নিষেধ: বাঁয়ে বক্তা, ডানে কাজ (কেন্দ্র ~ ১৬৬,১০৪) */
  const cm = (kind, action, d = {}) => { const a = PX(d.w || 'ahmad', { x: 38, y: 172, k: .9, f: 'talk', look: [1, 0], R: kind === 'ok' ? [68, 92] : [64, 84] }); return wrap(d.bg || (kind === 'ok' ? 'mint' : 'pink'), action + (kind === 'no' ? ban(d.bx || 168, d.by || 104, d.br || 54) : '') + a.b + a.a + (kind === 'ok' ? ok(222, 20, 13) : no(222, 20, 13))); };
  /* কাছ থেকে হাতের কাজ */
  const hand = (x, y, m, flip) => bigHand(x, y, m, flip);
  /* প্রতিফল: ভেতরে-বাইরে তীর ইত্যাদির জন্য রং */
  const GRN = '#43A047';
  const G_me = () => !!(G.PIC && G.PIC.me === 'g');
  const isF = () => !!(FM && (FM.ahmad === 'fatima' || FM.ahmad === 'duoG'));
  const isGl = w => w === 'me' ? G_me() : !!CAST[w].girl;
  const SLV = () => G_me() ? '#CE93D8' : BLUE;
  /* মুখের ছবি: বুকের ওপর থেকে */
  const headOf = (w, x, y, k) => { const c = w === 'me' ? null : CAST[w], p = w === 'me' ? ME({ x: 0, y: 0 }) : person(Object.assign({}, c, { x: 0, y: 0, k: 1 })); const id = 'h' + (++uid); return `<g transform="translate(${x} ${y}) scale(${k || 1})"><defs><clipPath id="${id}"><circle cx="0" cy="-80" r="29"/></clipPath></defs><circle cx="0" cy="-80" r="29" fill="#FFF3E0" stroke="#FFB74D" stroke-width="2.4"/><g clip-path="url(#${id})">${p.b}</g></g>`; };
  /* কোনো জিনিস কোথায়: place('table','book') */
  const place = (bg, where, n, k = .6, ex = '') => { const V = { table: [table(56, 108, 128, 58), 108], chair: [chair(120, 168, 1.6), 118], shelf: [shelf(34, 112, 172, { h: 40, gap: [4, 11] }), 112] }[where]; const x = where === 'chair' ? 130 : 120; return wrap(bg, V[0] + GL(x, V[1] - 45 * k, 52 * k) + o(n, x, V[1], k) + arrow(x, 8, x, Math.max(24, V[1] - 116 * k), 0) + ex); };
  /* «আমি রাখি»: place-এর মতো, পাশে আমি */
  const meput = (bg, where, n, k = .5) => { const V = { table: [table(120, 118, 112, 52), 118, 176], chair: [chair(176, 168, 1.35), 126, 184], shelf: [shelf(124, 96, 108, { h: 34, gap: [2, 6] }), 96, 172] }[where]; const p = PX('me', { x: 58, y: 168, k: 1.05, look: [1, .2], R: [V[2] - 34 * k - 4, V[1] - 34 * k] }); return wrap(bg, V[0] + p.b + o(n, V[2], V[1], k) + p.a + arrow(V[2], Math.max(8, V[1] - 160 * k - 22), V[2], V[1] - 112 * k, 0)); };
  const n1 = (x, y, t) => C(x, y, 12, '#FB8C00') + T(t, x, y + 6, 18, '#fff');
  /* সময়ের আকাশ: dawn, day, eve, night */
  const sky = (t, x, y, w, h, r = 3) => { const id = 's' + (++uid), c = { dawn: ['#7E8FD1', '#FFCC80'], day: ['#64B5F6', '#E1F5FE'], eve: ['#7E57C2', '#FF8A65'], night: ['#1A237E', '#3949AB'], rain: ['#78909C', '#B0BEC5'] }[t], cx = x + w / 2; const body = t === 'night' ? moon(cx + w * .1, y + h * .42, Math.min(w, h) * .22) + star(x + w * .2, y + h * .3, Math.min(w, h) * .07) + star(x + w * .82, y + h * .22, Math.min(w, h) * .06) + star(x + w * .28, y + h * .72, Math.min(w, h) * .05) : t === 'day' ? C(cx + w * .12, y + h * .36, Math.min(w, h) * .19, '#FFCA28') + E(x + w * .3, y + h * .66, w * .15, h * .08, '#fff') : t === 'rain' ? E(cx, y + h * .3, w * .3, h * .14, '#ECEFF1') + [.25, .45, .65].map(q => W(`M${x + w * q} ${y + h * .55}l${-w * .05} ${h * .2}`, '#29B6F6', Math.max(2, w * .04))).join('') : C(cx, y + h * .74, Math.min(w, h) * .24, t === 'dawn' ? '#FFD54F' : '#FF7043'); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><clipPath id="${id}c"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath></defs><g clip-path="url(#${id}c)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>${body}${t === 'dawn' || t === 'eve' ? `<rect x="${x}" y="${y + h * .76}" width="${w}" height="${h * .3}" fill="${t === 'dawn' ? '#5D7F63' : '#4E342E'}"/>` : ''}</g>`; };
  const winS = (t, x, y, w = 60, h = 52) => R(x - 5, y - 5, w + 10, h + 10, 4, '#fff') + sky(t, x, y, w, h) + W(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`, '#fff', 3) + R(x - 9, y + h + 5, w + 18, 6, 2, '#ECEFF1');
  const curt = (x, y, w, h, open, c = '#EC407A') => W(`M${x - 8} ${y - 6}H${x + w + 8}`, '#8D6E63', 5) + (open ? P(`M${x - 4} ${y - 4}h${w * .24}q-4 ${h * .6} -${w * .16} ${h + 8}h-${w * .1}z`, c) + P(`M${x + w + 4} ${y - 4}h-${w * .24}q4 ${h * .6} ${w * .16} ${h + 8}h${w * .1}z`, c) : [0, 1, 2, 3, 4, 5].map(i => P(`M${x - 4 + i * (w + 8) / 6} ${y - 4}h${(w + 8) / 6}v${h + 8}q-${(w + 8) / 12} 5 -${(w + 8) / 6} 0z`, i % 2 ? c : '#F06292')).join(''));
  /* নির্দিষ্ট সময়ের ঘড়ি */
  const clk = (x, y, r, h, m = 0) => { const a = (h % 12 + m / 60) * Math.PI / 6, b = m * Math.PI / 30; return C(x, y, r, '#fff', `stroke="#3F6E94" stroke-width="${f(r * .16)}"`) + Array.from({ length: 12 }, (_, i) => { const t = i * Math.PI / 6; return W(`M${f(x + Math.sin(t) * r * .74)} ${f(y - Math.cos(t) * r * .74)}L${f(x + Math.sin(t) * r * .84)} ${f(y - Math.cos(t) * r * .84)}`, '#90A4AE', f(r * (i % 3 ? .05 : .1))); }).join('') + W(`M${x} ${y}L${f(x + Math.sin(a) * r * .45)} ${f(y - Math.cos(a) * r * .45)}`, '#37474F', f(r * .13)) + W(`M${x} ${y}L${f(x + Math.sin(b) * r * .68)} ${f(y - Math.cos(b) * r * .68)}`, '#E53935', f(r * .09)) + C(x, y, f(r * .09), '#37474F'); };
  /* শুধু মাথা (শোয়া মানুষের জন্য) */
  const hd = (w, d, x, y, k, rot) => { const id = 'n' + (++uid), p = PX(w, Object.assign({ x: 0, y: 0, k: 1 }, d, { k: 1 })); return `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''} scale(${k})"><defs><clipPath id="${id}"><rect x="-40" y="-30" width="80" height="54"/></clipPath></defs><g clip-path="url(#${id})"><g transform="translate(0 84)">${p.b}</g></g></g>`; };
  /* খাট, পাশ থেকে: মাথা বাঁয়ে। o.w = কে শোয়া, o.f = মুখ, o.empty */
  const bed = (x, y, k, d = {}) => { const c = d.c || '#5C6BC0'; return `<g transform="translate(${x} ${y}) scale(${k})">` + R(-92, -74, 11, 74, 4, WOOD2) + R(80, -48, 11, 48, 4, WOOD2) + R(-84, -26, 168, 12, 2, WOOD) + R(-82, -42, 164, 18, 6, '#fff', 'stroke="#CFD8DC"') + R(-80, -60, 46, 21, 9, '#FFF8E1', 'stroke="#FFCC80" stroke-width="1.6"') + (d.w ? hd(d.w, { f: d.f || 'sleep' }, -56, -62, .92, d.rot || 0) : '') + (d.nob ? '' : d.w ? P('M-38 -40Q-36 -66 -6 -64Q40 -72 80 -46V-22H-38z', c) + W('M-38 -40Q-36 -66 -6 -64', '#C5CAE9', 5) + W('M10 -58q6 14 0 34M44 -56q6 12 0 32', 'rgba(255,255,255,.35)', 3) : P('M-26 -46H82V-20H-26z', c) + R(-26, -50, 16, 30, 3, '#C5CAE9')) + '</g>'; };
  const zp = (x, y, k) => W(`M${x} ${y - 14 * k}h${11 * k}L${x} ${y}h${11 * k}`, '#5C6BC0', 3.6 * k);
  const zz = (x, y, k = 1) => zp(x, y, .8 * k) + zp(x + 13 * k, y - 14 * k, 1.05 * k) + zp(x + 30 * k, y - 32 * k, 1.35 * k);
  const ring = (x, y, k = 1) => at(x, y, W('M-46 -30q-10 -12 -4 -26M-58 -24q-14 -18 -6 -38M46 -30q10 -12 4 -26M58 -24q14 -18 6 -38', '#E53935', 5), k);
  const clipY = (svg, y) => { const id = 'y' + (++uid); return `<defs><clipPath id="${id}"><rect x="-50" y="-60" width="340" height="${f(y + 60)}"/></clipPath></defs><g clip-path="url(#${id})">${svg}</g>`; };
  /* টাইলসের গোসলখানা */
  const tiles = (x, y, w, h, c = '#E0F2F1') => { let s = R(x, y, w, h, 0, c), d = ''; for (let i = x + 24; i < x + w; i += 24) d += `M${i} ${y}v${h}`; for (let j = y + 24; j < y + h; j += 24) d += `M${x} ${j}h${w}`; return s + `<path d="${d}" stroke="#fff" stroke-width="2.4"/>`; };
  const bath = (...s) => wrap('mint', tiles(0, 0, 240, 148) + R(0, 146, 240, 40, 0, '#90A4AE') + s.join(''));
  const mir = (x, y, w, h, who, d = {}) => { const id = 'm' + (++uid); return R(x - 5, y - 5, w + 10, h + 10, 12, '#C8A24A') + `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath></defs><g clip-path="url(#${id})">${R(x, y, w, h, 8, '#E1F5FE') + W(`M${x + 6} ${y + h * .4}L${x + w * .4} ${y + 6}`, '#fff', 5)}${who ? pp(PX(who, Object.assign({ x: x + w / 2, y: y + h / 2 + 90 * (d.k || .8) - 4, k: .8 }, d))) : ''}</g>`; };
  const foam = (x, y, k = 1) => at(x, y, C(-12, 0, 9, '#fff', 'stroke="#81D4FA" stroke-width="1.6"') + C(3, -7, 11, '#fff', 'stroke="#81D4FA" stroke-width="1.6"') + C(15, 2, 8, '#fff', 'stroke="#81D4FA" stroke-width="1.6"') + C(0, 5, 9, '#fff') + C(2, -22, 5, 'rgba(129,212,250,.8)') + C(-15, -17, 4, 'rgba(129,212,250,.8)') + C(18, -16, 4, 'rgba(129,212,250,.8)'), k);
  const speed = (x, y, k = 1) => at(x, y, W('M0 0H30M-8 11H20M2 22H26', '#78909C', 4), k);
  /* পোশাকের ছাঁচ */
  const sh = 'rgba(38,50,56,.34)';
  const shirtC = (c, a = '') => P('M-18 -96L-48 -82L-56 -48L-38 -42L-34 -56V0H34V-56L38 -42L56 -48L48 -82L18 -96Q0 -84 -18 -96z', c, sh, 2.6) + P('M-18 -96L0 -76L-10 -68L-24 -88zM18 -96L0 -76L10 -68L24 -88z', 'rgba(255,255,255,.5)', sh, 1.6) + W('M0 -76V0', sh, 2.2) + [-60, -42, -24, -8].map(y => C(5, y, 2.8, '#fff', `stroke="${sh}" stroke-width="1.4"`)).join('') + a;
  const trC = c => P('M-28 -98H28L36 0H9L0 -58L-9 0H-36z', c, sh, 2.6) + R(-29, -98, 58, 10, 2, 'rgba(0,0,0,.18)') + W('M0 -88V-58', sh, 2.4) + W('M-22 -84q2 14 -8 16M22 -84q-2 14 8 16', sh, 2);
  const thC = (c, a = '') => P('M-11 -99L-24 -92L-38 -46L-27 -42L-19 -64L-24 0H24L19 -64L27 -42L38 -46L24 -92L11 -99Q0 -91 -11 -99z', c, 'rgba(38,50,56,.45)', 2.4) + W('M0 -93V-62', sh, 2) + [-85, -77, -69].map(y => C(3.6, y, 1.7, '#90A4AE')).join('') + W('M-10 -98Q0 -89 10 -98', sh, 2) + W('M-9 -46L-12 -2M9 -46L12 -2', 'rgba(38,50,56,.13)', 2.6) + a;
  const abC = (c, a = '') => P('M-10 -99L-25 -92L-46 -44L-31 -37L-20 -58L-32 0H32L20 -58L31 -37L46 -44L25 -92L10 -99Q0 -93 -10 -99z', c, sh, 2.2) + W('M0 -95V0', '#C8A24A', 2.6) + W('M-44 -46L-32 -40M44 -46L32 -40', '#C8A24A', 3.6) + W('M-14 -34L-21 -2M14 -34L21 -2', 'rgba(255,255,255,.18)', 2.6) + a;
  const hjC = c => P('M0 -98Q-40 -96 -38 -50Q-38 -20 -54 -6Q0 8 54 -6Q38 -20 38 -50Q40 -96 0 -98z', c, sh, 2.4) + E(0, -58, 22, 27, '#FBE3CF') + W('M-20 -40Q-6 -18 26 -14M-24 -34Q-14 -8 4 -4', sh, 2.6);
  const shoeC = c => P('M-46 -46Q-34 -40 -18 -46L6 -26Q40 -22 46 -8V0H-48z', c, sh, 2.4) + R(-50, -8, 98, 9, 3, '#ECEFF1', 'stroke="#90A4AE" stroke-width="1.6"') + W('M-12 -40l10 -8M-3 -32l10 -8M6 -26l9 -8', '#fff', 3.6);
  const beltC = c => P('M-56 -62Q0 -86 56 -62V-40Q0 -64 -56 -40z', c, sh, 2) + P('M-56 -40Q-50 -18 0 -18Q50 -18 56 -40V-62Q44 -40 0 -40T-56 -62z', c, sh, 2) + R(-15, -48, 30, 36, 4, 'none', 'stroke="#FFCA28" stroke-width="6"') + W('M0 -30H15', '#FFCA28', 5) + C(30, -31, 2.4, '#FFECB3') + C(40, -34, 2.4, '#FFECB3');
  const dirt = () => E(-14, -38, 10, 7, '#6D4C41') + E(14, -20, 12, 8, '#795548') + E(16, -56, 7, 5, '#6D4C41') + E(-18, -14, 7, 5, '#795548') + C(-2, -30, 3, '#6D4C41') + C(-26, -60, 3.4, '#795548');
  const blob = c => P('M-6 -88Q-46 -90 -44 -50Q-52 -12 -12 -10Q10 4 32 -14Q56 -30 42 -58Q34 -92 -6 -88z', c, 'rgba(38,50,56,.3)', 3) + E(-16, -66, 11, 7, 'rgba(255,255,255,.45)');
  /* দড়িতে মেলা কাপড় */
  const line = (x1, x2, y, ...it) => W(`M${x1} ${y}Q${(x1 + x2) / 2} ${y + 10} ${x2} ${y}`, '#8D6E63', 4) + it.map(([n, x, k]) => o(n, x, y + 6 + 98 * k, k) + R(x - 16 * k - 3, y - 2, 6, 15, 2, '#FFB300') + R(x + 16 * k - 3, y - 2, 6, 15, 2, '#FFB300')).join('');
  const steam = (x, y) => W(`M${x} ${y}q-7 -8 0 -15t0 -15M${x + 14} ${y}q-7 -8 0 -15t0 -15`, '#90A4AE', 4);
  /* চিহ্ন: ঢিলা / আঁটসাঁট */
  const wideI = `<g>${W('M-6 0H-17M6 0H17M-17 0l6 -6M-17 0l6 6M17 0l-6 -6M17 0l-6 6', '#43A047', 4)}</g>`;
  const tightI = `<g>${W('M-18 0H-7M18 0H7M-6 0l-6 -6M-6 0l-6 6M6 0l6 -6M6 0l6 6M0 -12V12', '#E53935', 4)}</g>`;
  const outA = (x1, x2, y) => arrow(x1, y, x1 - 26, y, 0) + arrow(x2, y, x2 + 26, y, 0);
  const inA = (x1, x2, y) => arrow(x1 - 28, y, x1, y, 0) + arrow(x2 + 28, y, x2, y, 0);
  /* তিন ঘরের ছবি */
  const pan = (n, ...s) => { const w = n === 2 ? 113 : 74, g = n === 2 ? 118 : 78; return Array.from({ length: n }, (_, i) => R(5 + i * g, 36, w, 136, 10, '#fff', 'opacity=".8"') + n1(5 + i * g + w / 2, 22, '١٢٣٤'[i])).join('') + s.join(''); };
  const sun = (x, y, r) => C(x, y, r, '#FFCA28') + Array.from({ length: 8 }, (_, i) => `<g transform="translate(${x} ${y}) rotate(${i * 45})">${W(`M0 ${-r * 1.35}V${-r * 1.75}`, '#FFB300', f(r * .24))}</g>`).join('');
  /* খোলা দরজা, ভেতরে inner ( -30..30, -106..0 ) */
  const opn = (x, y, k, inner = '', wall = '#FFF3E0') => `<g transform="translate(${x} ${y}) scale(${k})">` + R(-36, -112, 72, 112, 3, '#5D4037') + R(-30, -106, 60, 106, 0, wall) + R(-30, -18, 60, 18, 0, '#D7B98E') + inner + P('M-30 -106L-54 -96V8L-30 0z', '#A1887F', '#5D4037', 2) + C(-48, -44, 3.4, '#FFD54F') + '</g>';
  /* জানালা খোলা, পাশে মানুষ */
  const opWin = p => R(110, 26, 104, 104, 3, '#8D6E63') + sky('day', 118, 34, 88, 88) + P('M112 28L92 14V146L112 128z', '#A1887F') + P('M108 36L96 28V132L108 120z', '#B3E5FC') + P('M212 28L232 14V146L212 128z', '#A1887F') + P('M216 36L228 28V132L216 120z', '#B3E5FC') + W('M150 74q10 -8 20 0t20 0M144 92q10 -8 20 0t20 0', '#fff', 4) + pp(p);
  /* ঝাড়ু দেওয়া */
  const sweep = (who, d) => { const k = d.k, p = PX(who, Object.assign({ look: [.7, .6], L: [d.x + 34 * k, d.y - 56 * k], R: [d.x + 43 * k, d.y - 36 * k] }, d)); return p.b + `<g transform="translate(${d.x + 56 * k} ${d.y + 3 * k}) rotate(-22) scale(${.92 * k})">${O.broom()}</g>` + p.a + [0, 1, 2, 3].map(i => C(d.x + (80 + i * 8) * k, d.y - (3 + (i % 2) * 6) * k, 2.6 * k, '#A1887F')).join('') + W(`M${d.x + 76 * k} ${d.y - 18 * k}q10 -8 20 0`, '#BCAAA4', 3 * k); };
  /* ঘরের কোণা-সহ চিত্র: hl = floor ceil wall corner */
  const box3 = (x, y, w, h, hl) => { const a = w * .22, b = h * .24, c = (n, d) => hl === n ? '#FFCA28' : d; return `<g stroke="#8D6E63" stroke-width="2.4" stroke-linejoin="round">` + P(`M${x} ${y}h${w}L${x + w - a} ${y + b}H${x + a}z`, c('ceil', '#ECEFF1')) + P(`M${x} ${y + h}h${w}L${x + w - a} ${y + h - b}H${x + a}z`, c('floor', '#D7B98E')) + P(`M${x} ${y}L${x + a} ${y + b}V${y + h - b}L${x} ${y + h}z`, '#E3F2FD') + P(`M${x + w} ${y}L${x + w - a} ${y + b}V${y + h - b}L${x + w} ${y + h}z`, '#E3F2FD') + `<rect x="${x + a}" y="${y + b}" width="${w - 2 * a}" height="${h - 2 * b}" fill="${c('wall', '#F5F9FC')}"/></g>`; };
  const shake = (x, y, w, h) => W(`M${x - w} ${y - h}q-8 ${h} 0 ${2 * h}M${x + w} ${y - h}q8 ${h} 0 ${2 * h}`, '#90A4AE', 4);
  /* রান্নাঘর */
  const flame = (x, y, k = 1, low = 0) => at(x, y, (low ? [-14, 0, 14] : [-24, -12, 0, 12, 24]).map(a => P(`M${a - 6} 0Q${a - 8} -9 ${a} ${low ? -11 : -19}Q${a + 8} -9 ${a + 6} 0z`, '#29B6F6') + P(`M${a - 3} 0Q${a - 4} -5 ${a} ${low ? -6 : -11}Q${a + 4} -5 ${a + 3} 0z`, '#FFCA28')).join(''), k);
  const stv = (x, y, k, on = 0, a = '') => at(x, y, R(-52, -66, 104, 66, 4, '#ECEFF1', 'stroke="#78909C" stroke-width="2.4"') + R(-54, -70, 108, 8, 3, '#546E7A') + R(-38, -42, 76, 34, 4, '#455A64') + W('M-32 -36H32', '#CFD8DC', 3) + [-30, -10, 10, 30].map((c, i) => C(c, -53, 4.6, i === 1 && on ? '#E53935' : '#37474F')).join('') + (on ? at(0, -70, flame(0, 0, .9, on === 2)) : '') + R(-26, -74, 52, 4, 1, '#263238') + (on ? at(0, -73, W('M-26 -12V-2M26 -12V-2', '#263238', 3)) + '' : '') + a, k);
  const potS = (x, y, k, a = '') => at(x, y, (a || '') + P('M-40 -46H40V-8Q40 0 30 0H-30Q-40 0 -40 -8z', '#78909C', '#455A64', 2.4) + R(-44, -50, 88, 7, 3, '#90A4AE') + W('M-44 -36H-54M44 -36H54', '#455A64', 7) + W('M-28 -34V-12', '#B0BEC5', 5), k);
  const bub3 = (x, y, k) => at(x, y, C(-22, 0, 8, '#E1F5FE', 'stroke="#4FC3F7" stroke-width="2"') + C(-6, -6, 10, '#E1F5FE', 'stroke="#4FC3F7" stroke-width="2"') + C(12, -2, 8, '#E1F5FE', 'stroke="#4FC3F7" stroke-width="2"') + C(25, 1, 6, '#E1F5FE', 'stroke="#4FC3F7" stroke-width="2"') + C(2, -20, 4, '#E1F5FE', 'stroke="#4FC3F7" stroke-width="1.6"'), k);
  const spoon = (x, y, k, rot, fill) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">` + W('M0 0V-62', '#90A4AE', 6) + E(0, 8, 11, 14, '#B0BEC5') + (fill ? E(0, 6, 8, 9, fill) : '') + '</g>';
  const panS = (x, y, k, a = '') => at(x, y, R(36, -17, 48, 9, 4, '#5D4037') + P('M-42 -20H42Q38 0 26 0H-26Q-38 0 -42 -20z', '#263238') + E(0, -20, 42, 9, '#37474F') + a, k);
  const egg1 = (x, y, k) => at(x, y, P('M-22 0Q-26 -8 -12 -9Q0 -14 12 -9Q26 -8 22 0Q14 7 0 5Q-14 7 -22 0z', '#fff', '#CFD8DC', 1.4) + E(0, -3, 8, 5, '#FFB300'), k);
  const oni = (x, y, k) => [[-14, 0], [0, 4], [14, 0], [6, -5], [-6, -5]].map(([a, b]) => W(`M${x + (a - 4) * k} ${y + b * k}q${4 * k} ${-5 * k} ${8 * k} 0`, '#CE93D8', 3 * k)).join('');
  const kwall = (c = '#FFF8E1') => tiles(0, 0, 240, 150, c) + R(0, 146, 240, 40, 0, '#BCAAA4');
  const kw = (...s) => wrap('yel', kwall() + s.join(''));
  const duaI = '<g>' + P('M-3 12V-6Q-4 -14 -9 -13Q-13 -11 -12 -3L-13 5Q-12 12 -8 13z', '#FFCC9C', '#C98B5A', 1.6) + P('M3 12V-6Q4 -14 9 -13Q13 -11 12 -3L13 5Q12 12 8 13z', '#FFCC9C', '#C98B5A', 1.6) + '</g>';
  const heatI = '<g>' + W('M-9 10q-7 -6 0 -12t0 -10M0 10q-7 -6 0 -12t0 -10M9 10q-7 -6 0 -12t0 -10', '#FF7043', 3.6) + '</g>';
  /* চেখে দেখা: চামচ মুখে */
  const taste = (who, d) => { const k = d.k, p = PX(who, Object.assign({ f: 'wow' }, d, { R: [d.x + 34 * k, d.y - 58 * k] })); return p.b + spoon(d.x + 9 * k, d.y - 68 * k, .5 * k, 78 + 26, '#FFB74D') + p.a; };
  /* খাবার টেবিল */
  const dtab = (x1, x2, y, c = '#EF9A9A') => R(x1 + 10, y, 8, 172 - y, 1, '#6D4C41') + R(x2 - 18, y, 8, 172 - y, 1, '#6D4C41') + P(`M${x1} ${y}H${x2}L${x2 - 4} ${y + 20}q-9 8 -18 0${'t-18 0'.repeat(Math.floor((x2 - x1 - 26) / 18))}L${x1 + 4} ${y + 20}z`, c, 'rgba(0,0,0,.15)', 1.4) + R(x1 - 3, y - 6, x2 - x1 + 6, 8, 3, '#8D5524');
  /* টেবিলের পেছনে বসা মানুষ */
  const seat = (who, x, d = {}) => PX(who, Object.assign({ x, y: 170, k: .98, L: [x - 24, 122], R: [x + 24, 122] }, d));
  const dine = (bg, ps, items = '', x1 = 16, x2 = 224, y = 128, over = '') => wrap(bg, clipY(ps.map(p => p.b).join(''), y + 2) + dtab(x1, x2, y) + items + ps.map(p => p.a).join('') + over);
  const plt = (x, y, k, a = '') => at(x, y, E(0, -5, 40, 8, '#fff', 'stroke="#90A4AE" stroke-width="2.2"') + E(0, -6, 27, 4.6, '#ECEFF1') + a, k);
  /* পেট ভরা */
  const belly = (x, y, k, c) => at(x, y, E(0, -38, 25, 21, c) + W('M-10 -30q10 7 20 0', 'rgba(0,0,0,.25)', 2.4), k);
  /* পরিচয় */
  const usis = d => person(Object.assign({ y: 172, k: .95, girl: '#FF7043', shirt: '#FFAB91' }, d));
  const kid = (d, g) => person(Object.assign({ y: 172, k: .66 }, g ? { girl: '#FFD54F', shirt: '#FFE082' } : { shirt: '#66BB6A', hair: '#212121' }, d));
  const famI = [at(-19, 0, headOf('dad', 0, 34, .42)) + at(19, 0, headOf('mom', 0, 34, .42)) + at(0, 6, headOf('sister', 0, 28, .34)), 66];
  const loopI = '<g>' + W('M9 -6A11 11 0 1 0 11 3', '#1E88E5', 4) + P('M4 -11L14 -9L11 1z', '#1E88E5') + '</g>';
  const pinP = (x, y, k = 1) => at(x, y, P('M0 0C-16 -20 -18 -28 -18 -34A18 18 0 0 1 18 -34C18 -28 16 -20 0 0z', '#E53935', '#B71C1C', 2) + C(0, -34, 7, '#fff'), k);
  const cityS = (x, y, k = 1) => at(x, y, [[-52, 46, '#90A4AE'], [-32, 74, '#5C6BC0'], [-10, 58, '#26A69A'], [12, 88, '#7E57C2'], [34, 52, '#FF8A65']].map(([a, h, c]) => R(a, -h, 20, h, 2, c) + [0, 1, 2, 3].filter(i => i * 16 + 20 < h).map(i => R(a + 4, -h + 7 + i * 16, 4, 7, 0, '#FFF59D') + R(a + 12, -h + 7 + i * 16, 4, 7, 0, '#FFF59D')).join('')).join('') + W('M-58 0H58', '#546E7A', 4), k);
  const mango = (x, y, k = 1) => at(x, y, P('M0 -40C26 -42 34 -18 20 -4C8 8 -18 6 -24 -10C-30 -28 -18 -40 0 -40z', '#FFB300', '#EF6C00', 2.4) + P('M4 -40Q14 -62 38 -58Q30 -40 4 -40z', '#66BB6A', '#2E7D32', 2) + W('M2 -40L-2 -50', '#6D4C41', 4) + E(-10, -26, 5, 8, 'rgba(255,255,255,.4)'), k);
  /* হাত মেলানো: A বাঁয়ে, B ডানে */
  const shakeH = (bg, a, b, o2 = {}) => { const y = o2.y || 114, p = PX(a.w, Object.assign({ x: 72, y: 172, k: 1, look: [1, 0], R: [119, y] }, a)), q = PX(b.w, Object.assign({ x: 168, y: 172, k: 1, look: [-1, 0], L: [121, y] }, b)); return sc(bg, o2.back || '', p.b + q.b, p.a + q.a, E(120, y, 9, 7, SK), W(`M108 ${y - 18}l-5 -8M120 ${y - 21}v-9M132 ${y - 18}l5 -8`, '#FFB300', 3.6), (a.say ? bubI(74, 60, a.say, 1) : '') + (b.say ? bubI(166, 60, b.say, -1) : ''), o2.over || ''); };
  const frameP = (x, y, k, who) => at(x, y, R(-34, -40, 68, 80, 5, '#C8A24A') + R(-28, -34, 56, 68, 2, '#E3F2FD') + `<g transform="translate(0 2) scale(.9)">${hd(who, { f: '' }, 0, 6, 1)}</g>`, k);
  const phoneP = (x, y, k, inner) => at(x, y, R(-34, -120, 68, 120, 9, '#263238') + R(-28, -110, 56, 98, 3, '#90CAF9') + C(0, -6, 3, '#90A4AE') + inner, k);
  const boardS = (x, y, w, h, a = '') => R(x - 5, y - 5, w + 10, h + 10, 4, '#8D6E63') + R(x, y, w, h, 2, '#2E7D5B') + a;
  /* পকেট, কাছ থেকে: obj অর্ধেক ভেতরে; up = বের হচ্ছে */
  const pocketS = (bg, obj, up) => { const bo = G_me() ? P('M44 -10H196L216 190H24z', SLV(), 'rgba(0,0,0,.2)', 2) + W('M84 40Q78 120 70 190M112 60V190', 'rgba(0,0,0,.12)', 3) : P('M46 74H190L206 190H132L118 128L104 190H30z', '#455A64', '#263238', 2.4) + P('M40 -10H196L200 84Q118 96 36 84z', '#42A5F5', 'rgba(0,0,0,.2)', 2), pk = G_me() ? '#BA68C8' : '#37474F'; return s0(bg, bo, at(166, up ? 128 : 146, obj), P('M134 122Q166 134 200 116L206 178Q168 186 138 172z', pk, G_me() ? '#8E24AA' : '#90A4AE', 2.4) + W('M136 126Q168 138 200 121', '#CFD8DC', 2, 'stroke-dasharray="5 5"'), at(150, up ? 66 : 84, `<g transform="rotate(62)">${E(6, 0, 15, 10, SK) + R(-52, -11, 48, 22, 9, G_me() ? '#CE93D8' : '#42A5F5', 'stroke="rgba(0,0,0,.2)" stroke-width="2"')}</g>`), up ? arrow(222, 128, 222, 60, 0) : arrow(222, 60, 222, 128, 0)); };
  /* অতিথি */
  const sofaB = (x, y, k, c = '#7E57C2') => at(x, y, R(-80, -72, 160, 56, 14, c, 'stroke="rgba(0,0,0,.2)" stroke-width="2"') + W('M-26 -66V-34M26 -66V-34', 'rgba(0,0,0,.18)', 2.4) + R(-72, -38, 144, 24, 8, '#9575CD', 'stroke="rgba(0,0,0,.18)" stroke-width="2"') + R(-90, -54, 24, 46, 10, c, 'stroke="rgba(0,0,0,.2)" stroke-width="2"') + R(66, -54, 24, 46, 10, c, 'stroke="rgba(0,0,0,.2)" stroke-width="2"') + W('M-76 -8V0M76 -8V0', '#4E342E', 7), k);
  const cups = (x, y, k = .4) => o('tea', x, y, k);
  const tray = (x, y, k, a, b) => at(x, y, R(-46, -4, 92, 7, 3, '#C8A24A') + W('M-46 -1l-6 -7M46 -1l6 -7', '#A1821F', 5) + o(a, -22, -4, .46) + o(b, 22, -4, .46), k);
  const guestI = [at(-13, 0, headOf('man', 0, 40, .48)) + at(13, 0, headOf('cousin', 0, 38, .42)), 54];
  /* ফোন */
  const hs = (c, r = 0) => `<g transform="rotate(${r})">` + W('M-6 -6Q-6 6 6 6', c, 4.6) + W('M-7 -8L-4 -5M8 7L5 4', c, 6.6) + '</g>';
  const callI = '<g>' + C(0, 0, 15, '#43A047') + hs('#fff') + '</g>';
  const busyI = '<g>' + C(0, 0, 15, '#E53935') + hs('#fff', -45) + '</g>';
  const cutI = '<g>' + C(0, 0, 15, '#90A4AE') + hs('#fff') + P('M4 -16L-3 -2H4L-4 16', 'none', '#E53935', 4) + '</g>';
  const msgI = '<g>' + P('M-15 -11H15V8H-3L-10 15V8H-15z', '#29B6F6', '#0277BD', 1.8) + W('M-9 -5H9M-9 2H4', '#fff', 2.6) + '</g>';
  const barsI = n => '<g>' + [0, 1, 2, 3].map(i => R(-15 + i * 8, 12 - (i + 1) * 6, 6, (i + 1) * 6, 1.5, i < n ? (n > 2 ? '#43A047' : '#E53935') : '#CFD8DC')).join('') + '</g>';
  const batI = n => '<g>' + R(-15, -9, 27, 18, 3, '#fff', 'stroke="#546E7A" stroke-width="3"') + R(13, -4, 4, 8, 1, '#546E7A') + R(-12, -6, 21 * n, 12, 1, n > .3 ? '#43A047' : '#E53935') + '</g>';
  const spkI = (x = 0) => '<g>' + P('M-14 -5H-8L0 -12V12L-8 5H-14z', '#5C6BC0') + (x ? W('M5 -6L15 6M15 -6L5 6', '#E53935', 4) : W('M5 -6q4 6 0 12M10 -10q7 10 0 20', '#5C6BC0', 3)) + '</g>';
  const earI = '<g>' + P('M-7 9Q-12 -13 2 -14Q14 -13 11 0Q8 5 6 9Q2 17 -4 13z', '#FFCC9C', '#C98B5A', 2) + W('M-3 -2Q-2 -9 3 -8Q7 -5 3 0Q0 3 2 7', '#C98B5A', 2) + '</g>';
  const newsI = '<g>' + P('M-14 -4L8 -13V11L-14 3z', '#FF7043', '#BF360C', 1.8) + R(-11, 3, 6, 10, 2, '#BF360C') + W('M12 -7l5 -4M13 -1h6M12 5l5 4', '#FFB300', 3) + '</g>';
  const tomI = ['<g>' + R(-26, -13, 21, 25, 3, '#CFD8DC', 'stroke="#78909C" stroke-width="2"') + R(-26, -13, 21, 7, 2, '#B0BEC5') + W('M-2 0H4', '#E53935', 3) + P('M3 -4L9 0L3 4z', '#E53935') + R(10, -13, 21, 25, 3, '#fff', 'stroke="#43A047" stroke-width="2.4"') + R(10, -13, 21, 7, 2, '#43A047') + star(20, 4, 6) + '</g>', 60];
  const holI = '<g>' + R(-15, -13, 30, 27, 3, '#fff', 'stroke="#546E7A" stroke-width="2"') + R(-15, -13, 30, 7, 2, '#EF5350') + C(0, 4, 6, '#FFCA28') + '</g>';
  const stopI = '<g>' + C(0, 0, 14, '#E53935') + R(-6, -6, 12, 12, 2, '#fff') + '</g>';
  /* ফোন কানে */
  const onPh = (who, d) => { const k = d.k || 1, s = d.side || 1; return (p => p.b + `<g transform="translate(${d.x + s * 17 * k} ${d.y - 78 * k}) rotate(${s * 12}) scale(${.26 * k})">${at(0, 45, O.phone(), 1)}</g>` + p.a)(PX(who, Object.assign({}, d, s > 0 ? { R: [d.x + 20 * k, d.y - 72 * k] } : { L: [d.x - 20 * k, d.y - 72 * k] }))); };
  /* দুই জায়গায় দুজন ফোনে */
  const call2 = (A, B, x = {}) => { const c1 = x.c1 || '#FFF3E0', c2 = x.c2 || '#E1F5FE'; return s0('sky', R(0, 0, 124, 180, 0, c1), P('M118 0H240V180H118L128 150L114 120L128 90L114 60L128 30z', c2), R(0, 150, 121, 30, 0, 'rgba(0,0,0,.1)') + R(121, 150, 119, 30, 0, 'rgba(0,0,0,.1)'), W('M118 0L128 30L114 60L128 90L114 120L128 150L118 180', '#90A4AE', 3.4), onPh(A.w, Object.assign({ x: 58, y: 172, k: .96, look: [1, 0], side: -1 }, A.say ? { f: 'talk' } : {}, A)), onPh(B.w, Object.assign({ x: 184, y: 172, k: .96, look: [-1, 0], side: 1 }, B.say ? { f: 'talk' } : {}, B)), (A.say ? bubI(66, 62, A.say, 1) : '') + (B.say ? bubI(178, 62, B.say, -1) : '') + (x.over || '')); };
  /* ফোনের পর্দা */
  const scr = (x, y, k, who, icon, ln) => phoneP(x, y, k, (who ? headOf(who, 0, -42, .6) : '') + (icon ? at(0, -38, icon, 1) : '') + (ln || ''));
  /* রাস্তা ও বাইরের দৃশ্য */
  const strt = (d, ...s) => { const road = d.road !== 0; return s0('sky', sky(d.t || 'day', 0, 0, 240, 112, 0), d.far === 0 ? '' : `<g opacity=".35">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => R(i * 31 - 4, 112 - 34 - (i * 37 % 41), 26, 80, 0, '#78909C')).join('')}</g>`, d.b || '', R(0, 112, 240, road ? 30 : 68, 0, '#D7CCC8') + W('M0 126H240', '#BCAAA4', 2) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => W(`M${i * 32 + 8} 112L${i * 32} 142`, '#BCAAA4', 1.6)).join(''), road ? R(0, 138, 240, 5, 0, '#F5F5F5') + R(0, 143, 240, 37, 0, '#546E7A') + W('M4 162H236', '#FFF59D', 3.6, 'stroke-dasharray="20 14"') : '', s.join('')); };
  const rainD = (x, y, w, h, n = 22) => Array.from({ length: n }, (_, i) => { const a = x + (i * 53 % 97) / 97 * w, b = y + (i * 31 % 89) / 89 * h; return W(`M${f(a)} ${f(b)}l-4 11`, '#4FC3F7', 2.8); }).join('');
  const cloud = (x, y, k = 1, c = '#fff') => at(x, y, P('M-26 10a11 11 0 0 1 2 -21a16 16 0 0 1 30 -5a12 12 0 0 1 20 12a8 8 0 0 1 -3 14z', c), k);
  const padlock = (x, y, k = 1, open) => at(x, y, W(open ? 'M-10 -8V-19a10 10 0 0 1 20 0' : 'M-10 -4V-17a10 10 0 0 1 20 0V-4', '#78909C', 6) + R(-17, -8, 34, 28, 5, '#FFB300', 'stroke="#E65100" stroke-width="2.4"') + C(0, 3, 4.4, '#5D4037') + R(-2, 4, 4, 9, 1, '#5D4037'), k);
  const stairS = (x, y, w, h, n = 5) => Array.from({ length: n }, (_, i) => R(x + i * w / n, y - (i + 1) * h / n, w - i * w / n, h / n, 1, i % 2 ? '#BCAAA4' : '#D7CCC8', 'stroke="#8D6E63" stroke-width="1.8"')).join('') + W(`M${x - 4} ${y - 34}L${x + w} ${y - h - 38}`, '#6D4C41', 5) + [0, 2, 4].filter(i => i < n).map(i => W(`M${x + (i + .3) * w / n} ${y - (i + 1) * h / n}v-34`, '#6D4C41', 3)).join('');
  const liftS = (x, y, k, open, inner = '') => at(x, y, R(-42, -118, 84, 118, 3, '#90A4AE', 'stroke="#546E7A" stroke-width="2.4"') + R(-34, -104, 68, 104, 0, '#FFF3E0') + R(-34, -12, 68, 12, 0, '#D7B98E') + inner + (open ? R(-34, -104, 10, 104, 0, '#CFD8DC', 'stroke="#78909C" stroke-width="1.6"') + R(24, -104, 10, 104, 0, '#CFD8DC', 'stroke="#78909C" stroke-width="1.6"') : R(-34, -104, 34, 104, 0, '#CFD8DC', 'stroke="#78909C" stroke-width="2"') + R(0, -104, 34, 104, 0, '#CFD8DC', 'stroke="#78909C" stroke-width="2"')) + R(-14, -115, 28, 9, 2, '#263238') + P('M-6 -108h8l-4 -5z', '#FF5252') + R(48, -64, 12, 24, 3, '#ECEFF1', 'stroke="#546E7A" stroke-width="1.6"') + P('M50.5 -54h7l-3.5 -6z', '#43A047') + P('M50.5 -50h7l-3.5 6z', '#E53935'), k);
  const gateS = (x, y, k, op) => at(x, y, R(-62, -92, 14, 92, 2, '#A1887F', 'stroke="#6D4C41" stroke-width="2"') + R(48, -92, 14, 92, 2, '#A1887F', 'stroke="#6D4C41" stroke-width="2"') + C(-55, -97, 7, '#FFD54F') + C(55, -97, 7, '#FFD54F') + (op ? `<g stroke="#37474F" stroke-width="4" fill="none" stroke-linecap="round"><path d="M-48 -72L-84 -60V10L-48 -2M-60 -68V2M-72 -64V6M-48 -36L-84 -26M48 -72L84 -60V10L48 -2M60 -68V2M72 -64V6M48 -36L84 -26"/></g>` : `<g stroke="#37474F" stroke-width="4" fill="none" stroke-linecap="round"><path d="M-48 -70Q-24 -84 -1 -84V0M48 -70Q24 -84 1 -84V0M-48 -70V0M48 -70V0M-48 -36H48M-48 -4H48M-36 -74V0M-24 -79V0M-12 -82V0M36 -74V0M24 -79V0M12 -82V0"/></g>`), k);
  const waves = (x, y, k = 1) => at(x, y, W('M-20 0q5 -6 10 0t10 0t10 0t10 0', '#29B6F6', 4), k);
  const umbH = (who, d, u = {}) => { const k = d.k || 1, hx = d.x + (u.dx || 16) * k, hy = d.y - 58 * k, p = PX(who, Object.assign({}, d, { R: [hx, hy] })); return p.b + o('umbrella', hx + 2, hy + 14 * k, (u.k || .78) * k) + p.a; };
  const dirA = (t, x, y, k = 1, c = '#1E88E5') => at(x, y, { up: W('M0 26V-20', c, 11) + P('M-17 -14L0 -36L17 -14z', c), right: W('M-14 28V4Q-14 -10 2 -10H12', c, 11) + P('M8 -27L31 -10L8 7z', c), left: W('M14 28V4Q14 -10 -2 -10H-12', c, 11) + P('M-8 -27L-31 -10L-8 7z', c) }[t], k);
  const upI = [dirA('up', 0, 1, .42), 22];
  const rtI = [dirA('right', -2, 0, .44), 32];
  const ltI = [dirA('left', 2, 0, .44), 32];
  const doorIn = (x, y, k, open) => open ? opn(x, y, k, '', '#B3E5FC') : at(x, y, R(-36, -112, 72, 112, 3, '#5D4037') + R(-30, -106, 60, 106, 0, '#A1887F') + R(-22, -96, 44, 38, 2, '#8D6E63') + R(-22, -48, 44, 38, 2, '#8D6E63') + C(22, -52, 4.4, '#FFD54F'), k);
  const gearI = '<g>' + [0, 45, 90, 135].map(a => `<g transform="rotate(${a})">${R(-3.4, -16, 6.8, 32, 2, '#78909C')}</g>`).join('') + C(0, 0, 11, '#78909C') + C(0, 0, 5, '#fff') + '</g>';
  /* যানবাহনের ভেতর ও চালক */
  const carS = (x, y, k, who, c = '#E53935', ex = {}) => at(x, y, P('M-52 -54L-38 -88H26L50 -54z', '#B3E5FC') + (ex.back || []).map((w, i) => hd(w, { look: [1, 0] }, -30 + i * 22, -66, .5)).join('') + (who ? hd(who, Object.assign({ look: [1, 0] }, ex.f ? { f: ex.f } : {}), 22, -68, .56) : '') + W('M-54 -54L-40 -90H27L52 -54M-6 -90V-54', c, 6) + P('M-94 -18Q-96 -52 -66 -54H54Q94 -50 94 -18z', c, 'rgba(0,0,0,.25)', 2) + W('M-6 -52V-20', 'rgba(0,0,0,.25)', 2.4) + R(-2, -44, 11, 4, 2, '#ECEFF1') + (who ? W('M44 -60l-8 9', '#263238', 5) : '') + [-52, 54].map(a => C(a, -14, 17, '#263238') + C(a, -14, 7, '#CFD8DC')).join('') + E(90, -36, 5, 5, '#FFF59D') + (c === '#FFC107' ? R(-22, -105, 36, 15, 3, '#263238') + T('أجرة', -4, -92, 13, '#FFC107') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => R(-50 + i * 10, -34, 10, 7, 0, i % 2 ? '#fff' : '#263238')).join('') : ''), k);
  const busS = (x, y, k, d = {}) => at(x, y, R(-96, -112, 190, 98, 10, d.c || '#43A047', 'stroke="rgba(0,0,0,.3)" stroke-width="2.4"') + [0, 1, 2].map(i => R(-86 + i * 38, -100, 32, 34, 3, '#B3E5FC') + ((d.in || [])[i] ? hd(d.in[i], { look: [1, 0] }, -70 + i * 38, -84, .44) : '')).join('') + R(-96, -56, 134, 9, 0, '#FFF59D') + (d.open ? R(30, -100, 28, 84, 2, '#37474F') + R(26, -100, 6, 84, 1, '#C8E6C9') + R(56, -100, 6, 84, 1, '#C8E6C9') : R(30, -100, 28, 84, 2, '#C8E6C9', 'stroke="rgba(0,0,0,.3)" stroke-width="2"') + W('M44 -98V-18', 'rgba(0,0,0,.3)', 2)) + R(66, -100, 27, 44, 3, '#B3E5FC') + (d.driver ? hd(d.driver, { look: [1, 0] }, 76, -80, .44) : '') + [-56, 0, 74].filter(a => a !== 0).map(a => C(a, -13, 16, '#263238') + C(a, -13, 6.6, '#CFD8DC')).join('') + E(91, -34, 4, 6, '#FFF59D'), k);
  const trainS = (x, y, k, d = {}) => at(x, y, R(-104, -98, 100, 84, 4, '#5C6BC0', 'stroke="#283593" stroke-width="2.4"') + [0, 1, 2].map(i => R(-97 + i * 31, -88, 26, 32, 3, '#B3E5FC') + ((d.in || [])[i] ? hd(d.in[i], { look: [1, 0] }, -84 + i * 31, -74, .38) : '')).join('') + P('M4 -14V-98H56Q100 -88 104 -14z', '#5C6BC0', '#283593', 2.4) + (d.open ? R(10, -90, 26, 76, 2, '#37474F') : R(10, -90, 26, 76, 2, '#9FA8DA', 'stroke="#283593" stroke-width="2"')) + P('M54 -86Q80 -80 88 -52H54z', '#B3E5FC') + W('M-104 -40H-4M40 -40H100', '#FFCA28', 7) + W('M-4 -24H4', '#37474F', 8) + [-88, -66, -36, -16, 20, 44, 72, 92].map(a => C(a, -10, 9, '#263238') + C(a, -10, 3.6, '#CFD8DC')).join('') + W('M-120 2H120', '#8D6E63', 5) + W('M-112 7H120', '#A1887F', 4, 'stroke-dasharray="6 10"'), k);
  const inBus = (d, ...s) => s0('sky', R(0, 0, 240, 180, 0, d.c || '#FFF8E1'), R(0, 146, 240, 34, 0, '#90A4AE'), R(0, 100, 240, 46, 0, d.c2 || '#C8E6C9'), [0, 1, 2].map(i => sky(d.t || 'day', 12 + i * 76, 34, 64, 56, 6) + `<rect x="${12 + i * 76}" y="34" width="64" height="56" rx="6" fill="none" stroke="#78909C" stroke-width="4"/>`).join(''), W('M0 18H240', '#FFB300', 5) + [40, 116, 192].map(x => W(`M${x} 18v8`, '#546E7A', 3) + C(x, 30, 4.6, 'none', 'stroke="#546E7A" stroke-width="2.6"')).join(''), s.join(''));
  const seatS = (x, y, k = 1, dir = 1, c = '#1E88E5') => `<g transform="translate(${x} ${y}) scale(${dir * k} ${k})">` + R(-30, -92, 16, 66, 7, c, 'stroke="rgba(0,0,0,.25)" stroke-width="2"') + R(-28, -106, 13, 18, 5, '#90CAF9') + R(-28, -38, 52, 14, 6, c, 'stroke="rgba(0,0,0,.25)" stroke-width="2"') + W('M-20 -24V0M16 -24V0', '#455A64', 5) + '</g>';
  const lateI = ['<g>' + C(0, 0, 14, '#fff', 'stroke="#E53935" stroke-width="3"') + P('M0 0V-11A11 11 0 0 1 9.5 5.5z', '#EF9A9A') + W('M0 -8V0L6 4', '#37474F', 2.8) + '</g>', 30];
  const onSeat = (w, x, y, k, d = {}) => { const dir = d.dir || 1; const p = PX(w, Object.assign({ x, y: y - 6 * k, k: .9 * k, sit: dir, look: [dir, 0] }, d)); return seatS(x, y, k, dir) + p.b + p.a; };
  /* পথের নকশা (ওপর থেকে) */
  const roadT = (d, w = 26) => W(d, '#78909C', w) + W(d, '#FFF59D', 2.4, 'stroke-dasharray="8 8"');
  const topS = (...s) => s0('sky', R(0, 0, 240, 180, 0, '#C5E1A5'), s.join(''));
  const route = (d, x, y, a) => W(d, '#E53935', 5, 'stroke-dasharray="9 7"') + `<g transform="translate(${x} ${y}) rotate(${a})">${P('M14 0L-7 -11V11z', '#E53935', '#fff', 1.6)}</g>`;
  const pinM = (x, y, k = 1) => at(x, y, P('M-14 -26a14 14 0 1 1 28 0q0 8 -14 26q-14 -18 -14 -26z', '#E53935', '#fff', 1.6) + C(0, -26, 5.4, '#fff'), k);
  const dotMe = (x, y, k = .4, w = 'me') => headOf(w, x, y + 80 * k, k);
  const out2 = (A, B, back = '', x = {}) => { const mk = (d, X, dir) => { const q = Object.assign({ x: X, y: 172, k: .98, look: [dir, 0] }, d.say ? { f: 'talk' } : {}, d); if (d.pt) q[dir > 0 ? 'R' : 'L'] = d.pt; const hs2 = d.hold; delete q.say; delete q.hold; const p = PX(d.w, q); return p.b + (hs2 ? o(hs2, X, 136, d.hk || .4) : '') + p.a; }; const a = A.x || 50, b = B.x || 190; return strt({ road: 0, t: x.t }, back, mk(A, a, 1), mk(B, b, -1), A.say ? bubI(a + 12, 62, A.say, 1) : '', B.say ? bubI(b - 12, 58, B.say, -1) : '', x.over || ''); };
  /* ক্লাসরুম */
  const wbd = (x, y, w, h, a = '', c = '#fff') => R(x - 4, y - 4, w + 8, h + 8, 4, '#90A4AE') + R(x, y, w, h, 2, c) + R(x + w * .3, y + h + 3, w * .4, 5, 2, '#78909C') + a;
  const wln = (x, y, w, n = 3, c = '#3949AB', g = 11) => Array.from({ length: n }, (_, i) => W(`M${x + w} ${y + i * g}H${x + (i === n - 1 ? w * .4 : 0)}`, c, 3.4)).join('');
  const dskS = (who, x, y, k, d = {}) => { const p = PX(who, Object.assign({ x, y, k }, d)); return p.b + (d.mid || '') + p.a + R(x - 30 * k, y - 48 * k, 60 * k, 8 * k, 2, '#A1887F', 'stroke="#6D4C41" stroke-width="1.6"') + R(x - 26 * k, y - 40 * k, 52 * k, 34 * k, 1, '#BCAAA4', 'stroke="#8D6E63" stroke-width="1.4"') + (d.it ? o(d.it, x + (d.ix || 0), y - 47 * k, d.ik || .24) : ''); };
  const roomC = (...s) => s0('sky', R(0, 0, 240, 136, 0, '#FFF8E1'), R(0, 136, 240, 44, 0, '#D7B98E'), s.join(''));
  const obk = (x, y, k = .24, c = '#FFA726') => open(x, y, k, { c });
  const hushI = '<g>' + W('M0 -13V8', SK, 8) + E(0, 9, 9, 6, SK) + W('M-13 -2H-8M13 -2H8', '#E53935', 3) + '</g>';
  /* দলকে আদেশ: বাঁয়ে শিক্ষক, ডানে একজন বা তিনজন */
  const cmG = (kind, n, fn, d = {}) => { const X = n === 1 ? [172] : [112, 160, 208], w = ['umar', 'ahmad', 'cousin'], k = n === 1 ? .94 : .66; const t = PX(d.who || 'prof', { x: 34, y: 172, k: .94, f: 'talk', look: [1, 0], R: kind === 'ok' ? [70, 100] : [62, 88] }); return wrap(kind === 'ok' ? 'mint' : 'pink', (d.back || '') + X.map((x, i) => fn(w[n === 1 ? 1 : i], x, 172, k, i)).join('') + (d.over || '') + (kind === 'no' ? ban(160, 118, 56) : '') + t.b + t.a + (kind === 'ok' ? ok(222, 18, 12) : no(222, 18, 12))); };
  /* লাইব্রেরি */
  const libB = (x, y, w, rows = 3, h = 36) => R(x - 4, y - 5, w + 8, rows * h + 10, 3, '#6D4C41') + Array.from({ length: rows }, (_, j) => R(x, y + j * h, w, h - 4, 0, '#4E342E') + Array.from({ length: Math.floor(w / 9) }, (_, i) => { const q = (i * 7 + j * 5) % 11, bh = h - 9 - (q % 4) * 2.4; return q === 3 ? '' : R(x + 1 + i * 9, y + (j + 1) * h - 4 - bh, 7.6, bh, 1, ['#EF5350', '#42A5F5', '#66BB6A', '#FFCA28', '#AB47BC', '#26A69A', '#FF8A65', '#5C6BC0'][(i * 3 + j) % 8]); }).join('') + R(x, y + (j + 1) * h - 4, w, 4, 0, '#8D6E63')).join('');
  const roomL = (...s) => s0('sky', R(0, 0, 240, 140, 0, '#FBE9D0'), R(0, 140, 240, 40, 0, '#C9A27A'), s.join(''));
  const signT = (x, y, w, t, sz = 18, c = '#00695C') => R(x - w / 2, y - 15, w, 28, 5, c) + T(t, x, y + 6, sz, '#fff');
  const deskA = (x, y, w = 80) => R(x - w / 2, y - 46, w, 8, 2, '#8D6E63') + R(x - w / 2 + 4, y - 38, w - 8, 38, 1, '#A1887F', 'stroke="#6D4C41" stroke-width="1.8"');
  const dayN = (x, y, k, t, c = '#1E88E5') => at(x, y, R(-36, -34, 72, 68, 6, '#fff', 'stroke="#546E7A" stroke-width="3"') + R(-36, -34, 72, 24, 6, c) + R(-36, -18, 72, 8, 0, c) + T(t, 0, -16, 17, '#fff') + [0, 1, 2].map(j => [0, 1, 2, 3, 4].map(i => R(-29 + i * 12, -4 + j * 12, 9, 9, 1, '#ECEFF1')).join('')).join('') + star(0, 12, 12), k);
  const prT = (x, y, k, h) => at(x, y, o('mosque', -14, 22, .5) + clk(26, -8, 17, Math.floor(h), (h % 1) * 60), k);
  const prI = h => [at(-6, 0, o('mosque', -10, 15, .32) + clk(18, 0, 12, Math.floor(h), (h % 1) * 60)), 52];
  const shhI = '<g>' + C(0, 0, 15, '#FFCA28', 'stroke="#F9A825" stroke-width="2"') + W('M-8 -5q3 -3 6 0M2 -5q3 -3 6 0', '#5D4037', 2.6) + R(-3, -1, 6, 19, 3, SK, 'stroke="#C98B5A" stroke-width="1.4"') + '</g>';
  const cardL = (x, y, k, w = 'me') => at(x, y, R(-34, -22, 68, 44, 5, '#fff', 'stroke="#00897B" stroke-width="3"') + R(-34, -22, 68, 10, 3, '#00897B') + headOf(w, -17, 34, .34) + W('M2 -2H26M2 7H26M2 15H16', '#90A4AE', 3.4), k);
  /* পরীক্ষা */
  const pap = (x, y, k, a = '', c = '#fff') => at(x, y, R(-34, -92, 68, 92, 3, c, 'stroke="#78909C" stroke-width="2.4"') + a, k);
  const exQ = [0, 1, 2].map(i => T(['١', '٢', '٣'][i], 24, -62 + i * 25, 15, '#E53935') + W(`M14 ${-67 + i * 25}H-22`, '#90A4AE', 3.4) + W(`M14 ${-58 + i * 25}H-10`, '#CFD8DC', 3)).join('');
  const exP = (x, y, k) => pap(x, y, k, exQ + R(-26, -88, 52, 9, 2, '#FFCDD2'), '#FFFDE7');
  const anP = (x, y, k, n = 3) => pap(x, y, k, R(-26, -88, 52, 9, 2, '#BBDEFB') + [0, 1, 2].map(i => i < n ? W(`M24 ${-66 + i * 24}q-6 -7 -12 0t-12 0t-12 0t-10 0M24 ${-56 + i * 24}q-6 -7 -12 0t-12 0`, '#1A237E', 2.8) : W(`M24 ${-64 + i * 24}H-24`, '#CFD8DC', 2)).join(''));
  const grd = (x, y, k, t = '٩٥', c = '#43A047') => pap(x, y, k, R(-26, -88, 52, 9, 2, '#BBDEFB') + W('M-24 -20H24M-24 -10H10', '#B0BEC5', 3) + C(0, -50, 23, 'none', `stroke="${c}" stroke-width="4"`) + T(t, 0, -41, 25, c));
  const exI = [exP(0, 15, .32), 30];
  const anI = [anP(0, 15, .32), 30];
  const grI = [grd(0, 15, .33), 30];
  const targ = (x, y, r) => C(x, y, r, '#E53935') + C(x, y, r * .76, '#fff') + C(x, y, r * .52, '#E53935') + C(x, y, r * .28, '#FFCA28');
  const tgI = [targ(0, 0, 14), 30];
  const dskS2 = (x, y, k) => R(x - 17 * k, y - 82 * k, 34 * k, 36 * k, 5, '#8D6E63', 'stroke="#5D4037" stroke-width="1.6"') + R(x - 30 * k, y - 48 * k, 60 * k, 8 * k, 2, '#A1887F', 'stroke="#6D4C41" stroke-width="1.6"') + R(x - 26 * k, y - 40 * k, 52 * k, 34 * k, 1, '#BCAAA4', 'stroke="#8D6E63" stroke-width="1.4"');
  /* গোনা আর বাজার */
  const many = (nm, n, x, y, k, cols = 5, dx = 34, dy = 38) => { const rows = Math.ceil(n / cols); return Array.from({ length: n }, (_, i) => { const r = Math.floor(i / cols), c = i % cols, w = r === rows - 1 ? n - r * cols : cols; return o(nm, f(x + (c - (w - 1) / 2) * dx), f(y + (r - (rows - 1) / 2) * dy), k); }).join(''); };
  const ard = v => String(v).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const nBadge = (v, x, y, r = 14) => C(x, y, r, '#FB8C00') + T(ard(v), x, y + r * .6, r * 1.6, '#fff');
  const nTok = v => [C(0, 0, 13, '#FB8C00') + T(ard(v), 0, 8, 20, '#fff'), 28];
  const strtM = (...s) => s0('sky', sky('day', 0, 0, 240, 120, 0), [0, 1, 2].map(j => `<g opacity=".45">${at(30 + j * 90, 116, O.market(), .62)}</g>`).join(''), R(0, 112, 240, 68, 0, '#E0C9A6'), s.join(''));
  const stallS = (x, y, k, who, goods, d = {}) => at(x, y, R(-60, -128, 6, 128, 1, '#6D4C41') + R(54, -128, 6, 128, 1, '#6D4C41') + (who ? (p => p.b + p.a)(PX(who, Object.assign({ x: 0, y: -6, k: .84 }, d))) : '') + [0, 1, 2, 3, 4, 5, 6].map(i => P(`M${-70 + i * 20} -140h20v16q-10 12 -20 0z`, i % 2 ? '#fff' : (d.c || '#43A047'), 'rgba(0,0,0,.25)', 1.4)).join('') + P('M-64 -52H64L58 -36H-58z', '#BCAAA4', '#6D4C41', 2) + R(-58, -36, 116, 36, 1, '#A1887F', 'stroke="#6D4C41" stroke-width="2"') + (goods || []).map(([n, gx, gk]) => at(gx, -44, O[n](), gk)).join(''), k);
  /* পোশাকের দোকান */
  const jkC = (c, z = '#CFD8DC') => P('M-20 -98L-44 -88L-60 -34L-44 -28L-36 -56V0H36V-56L44 -28L60 -34L44 -88L20 -98Q0 -84 -20 -98z', c, 'rgba(0,0,0,.4)', 2.4) + W('M0 -90V0', z, 4) + P('M-20 -98L-26 -78L0 -84L26 -78L20 -98Q0 -84 -20 -98z', c, 'rgba(0,0,0,.45)', 2.4) + W('M-28 -26h14M14 -26h14', 'rgba(0,0,0,.45)', 3) + W('M-36 -4H36', 'rgba(0,0,0,.35)', 5);
  const knC = c => P('M-18 -96L-44 -86L-60 -34L-44 -28L-36 -56V0H36V-56L44 -28L60 -34L44 -86L18 -96Q0 -82 -18 -96z', c, 'rgba(0,0,0,.35)', 2.4) + [-66, -48, -30].map(y => W(`M-32 ${y}l8 7l8 -7l8 7l8 -7l8 7l8 -7l8 7l8 -7`, 'rgba(255,255,255,.75)', 3.4)).join('') + W('M-36 -5H36', 'rgba(0,0,0,.25)', 9, 'stroke-dasharray="3 3"') + W('M-18 -95Q0 -80 18 -95', 'rgba(0,0,0,.3)', 5);
  const scf = (c, L = 92, w = 24) => R(-w / 2, -L, w, L, 3, c, 'stroke="rgba(0,0,0,.35)" stroke-width="2.2"') + [14, 24].map(d => W(`M${-w / 2} ${-d}h${w}`, 'rgba(255,255,255,.75)', 4)).join('') + W(`M${-w / 2} ${-L + 12}h${w}`, 'rgba(255,255,255,.75)', 4) + [-8, -3, 2, 7].map(x => W(`M${x} 0v8`, c, 2.6)).join('');
  const rollC = (c, soft) => P('M-46 -58H30Q46 -58 46 -36T30 -14H-46z', c, 'rgba(0,0,0,.35)', 2.4) + E(-46, -36, 9, 22, '#FFF8E1', 'stroke="rgba(0,0,0,.35)" stroke-width="2.4"') + W('M-46 -44q5 8 0 16', 'rgba(0,0,0,.4)', 2.4) + P('M20 -14Q30 6 52 -2L46 -30z', c, 'rgba(0,0,0,.35)', 2.4);
  const wearJ = (who, d, g, s = 1) => { const k = d.k || 1, p = PX(who, d); return p.b + at(d.x, d.y - 68 * k + 44 * k * s, g, .46 * k * s) + p.a; };
  const rackS = (x, y, k, its) => at(x, y, W('M-60 0V-104M60 0V-104', '#78909C', 5) + W('M-68 -104H68', '#546E7A', 6) + its.map((g, i) => at((i - (its.length - 1) / 2) * (112 / its.length), -44, g, .44) + W(`M${f((i - (its.length - 1) / 2) * (112 / its.length))} -88v-14`, '#546E7A', 2.6)).join('') + W('M-72 0h24M48 0h24', '#546E7A', 5), k);
  const fitR = (x, y, k, op, inner = '') => at(x, y, R(-40, -128, 80, 128, 3, '#D7B98E', 'stroke="#8D6E63" stroke-width="3"') + (op ? R(-32, -112, 64, 112, 0, '#FFF8E1') + R(-22, -100, 28, 64, 2, '#B3E5FC', 'stroke="#90A4AE" stroke-width="2"') + inner + P('M-34 -114h16q-2 60 -8 112h-8z', '#7E57C2') : [0, 1, 2, 3, 4].map(i => P(`M${-32 + i * 12.8} -112h12.8V-4q-6 5 -12.8 0z`, i % 2 ? '#7E57C2' : '#9575CD')).join('')) + W('M-36 -113H36', '#5D4037', 5), k);
  const saleT = (x, y, k, t = '٥٠٪') => at(x, y, `<g transform="rotate(-10)">${P('M-46 -22H30L50 0L30 22H-46z', '#E53935', '#B71C1C', 2.4) + C(36, 0, 4.4, '#fff') + T(t, -8, 11, 29, '#fff')}</g>`, k);
  const coinS = n => '<g>' + Array.from({ length: n }, (_, i) => E(0, 12 - i * 5.4, 11, 4.6, '#FFCA28', 'stroke="#F57F17" stroke-width="1.6"')).join('') + '</g>';
  const feath = '<g>' + P('M-12 14Q-14 -10 12 -15Q12 4 -4 8z', '#E1F5FE', '#4FC3F7', 2) + W('M-14 17L6 -8', '#4FC3F7', 2.4) + '</g>';
  const hotI = n => '<g>' + P('M0 -15Q12 -3 9 7Q6 15 0 15T-9 7Q-10 1 -4 -3Q-3 1 0 1Q3 -6 0 -15z', n > 1 ? '#F4511E' : '#FFCCBC', n > 1 ? '#BF360C' : '#FF8A65', 1.8) + '</g>';
  const roomS = (...s) => s0('sky', R(0, 0, 240, 138, 0, '#FCE4EC'), R(0, 138, 240, 42, 0, '#D7B98E'), s.join(''));
  const jkI = c => [at(0, 15, jkC(c), .3), 40];
  const knI = c => [at(0, 15, knC(c), .3), 40];
  const shI = c => [at(0, 15, shirtC(c), .32), 38];
  const scI = c => [at(0, 13, scf(c), .3), 18];
  const fitI = [fitR(0, 15, .24, 0), 26];
  const sizeI = v => [[-15, 1, 19].map((x, i) => at(x + (i === 2 ? 2 : 0), 14, shirtC(i === v ? '#FB8C00' : '#CFD8DC'), [.16, .21, .27][i])).join(''), 66];
  /* টাকা */
  const BC = { 5: '#BCAAA4', 10: '#F48FB1', 20: '#81C784', 50: '#FFB74D', 100: '#64B5F6' };
  const bill = (v, x = 0, y = 0, k = 1, a = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${a}) scale(${k})">` + R(-34, -18, 68, 36, 3, BC[v], 'stroke="rgba(0,0,0,.45)" stroke-width="1.8"') + R(-29, -13, 58, 26, 2, 'none', 'stroke="rgba(255,255,255,.75)" stroke-width="1.8"') + E(0, 0, 19, 14, 'rgba(255,255,255,.88)') + T(ard(v), 0, 8, v === 100 ? 21 : 24, '#263238') + '</g>';
  const cash = (vs, x, y, k = 1, dy = 24) => vs.map((v, i) => bill(v, x + (i - (vs.length - 1) / 2) * 7 * k, y + (i - (vs.length - 1) / 2) * dy * k, k, (i % 2 ? 4 : -4))).join('');
  const tagP = (v, x, y, k = 1, c = '#FFF8E1', q) => at(x, y, W('M0 -22Q-4 -38 8 -44', '#8D6E63', 2.6) + P('M-34 -10L-18 -22H18L34 -10V22H-34z', c, '#F57F17', 2.6) + C(0, -14, 3.4, '#8D6E63') + (q ? qm(0, 20, 30) : T(ard(v), 0, 17, 30, '#BF360C')), k);
  const tagI = v => [v ? tagP(v, 0, 2, .62) : tagP(0, 0, 2, .62, '#FFF8E1', 1), 46];
  const billI = v => [bill(v, 0, 0, .66), 48];
  const cashI = (...v) => [v.map((x, i) => bill(x, (i - (v.length - 1) / 2) * 34, 0, .5)).join(''), v.length * 34 + 4];
  const rcp = (x, y, k, v, st) => at(x, y, P('M-26 -84H26V-6l-6.5 6l-6.5 -6l-6.5 6l-6.5 -6l-6.5 6l-6.5 -6l-6.5 6l-6.5 -6z', '#fff', '#78909C', 2.2) + [0, 1, 2].map(i => W(`M20 ${-72 + i * 11}H-2M-10 ${-72 + i * 11}h-9`, '#90A4AE', 3)).join('') + W('M-20 -38H20', '#546E7A', 2, 'stroke-dasharray="4 3"') + T(v ? ard(v) : '', 0, -15, 23, '#E53935') + (st ? at(12, -66, C(0, 0, 13, '#43A047') + W('M-6 0l4 5l8 -9', '#fff', 3.4)) : ''), k);
  const rcI = (v, st) => [rcp(0, 15, .36, v, st), 26];
  const cdP = (x, y, k) => at(x, y, R(-30, -19, 60, 38, 4, '#5C6BC0', 'stroke="#303F9F" stroke-width="2"') + R(-30, -11, 60, 8, 0, '#1A237E') + R(-23, 3, 13, 9, 2, '#FFD54F') + W('M0 8H22', '#C5CAE9', 3), k);
  const cdI = [cdP(0, 0, .72), 48];
  const till = (x, y, k) => at(x, y, R(-34, -20, 68, 20, 3, '#546E7A') + P('M-30 -20L-22 -48H22L30 -20z', '#78909C') + R(-16, -44, 32, 13, 2, '#C8E6C9') + [0, 1, 2].map(i => R(-15 + i * 11, -28, 8, 5, 1, '#ECEFF1')).join('') + R(-24, -13, 48, 6, 1, '#263238'), k);
  const calcu = (x, y, k, t) => at(x, y, R(-24, -66, 48, 66, 5, '#455A64') + R(-19, -61, 38, 17, 2, '#C8E6C9') + T(t, 0, -46, 18, '#1B5E20') + [0, 1, 2].map(j => [0, 1, 2, 3].map(i => R(-18 + i * 9.6, -38 + j * 11, 7, 8, 1.4, i === 3 ? '#FFB74D' : '#ECEFF1')).join('')).join(''), k);
  const piggy = (x, y, k, c = 0) => at(x, y, R(-34, -56, 68, 56, 5, '#FFB300', 'stroke="#E65100" stroke-width="2.4"') + R(-38, -66, 76, 14, 4, '#F57F17') + R(-13, -62, 26, 5, 2, '#4E342E') + R(-26, -44, 52, 32, 3, '#FFF8E1') + at(0, -14, O.redbook(), .26), k);
  const cntr = (x, y, w = 96) => R(x - w / 2, y - 44, w, 9, 2, '#6D4C41') + R(x - w / 2 + 4, y - 35, w - 8, 35, 1, '#A1887F', 'stroke="#6D4C41" stroke-width="1.6"');
  const shopB = (...s) => roomL(libB(10, 14, 220, 2, 34), s.join(''));
  const tens = (v, x, y, k) => { const t = Math.floor(v / 10), u = v % 10, W0 = t * 12 + (u ? 14 + Math.min(u, 5) * 0 + (u > 5 ? 22 : 10) : 0); let g = ''; const cell = (a, b, c) => R(f(a), f(b), 9, 9, 1.4, c, 'stroke="rgba(0,0,0,.35)" stroke-width="1"'); for (let i = 0; i < t; i++) for (let j = 0; j < 10; j++) g += cell(-W0 / 2 + i * 12, 45 - j * 10, i % 2 ? '#1E88E5' : '#42A5F5'); for (let i = 0; i < u; i++) g += cell(-W0 / 2 + t * 12 + 8 + Math.floor(i / 5) * 12, 45 - (i % 5) * 11, '#FB8C00'); return at(x, y, g, k); };
  const eqS = (x, y, k = 1, c = '#263238') => at(x, y, W('M-9 -5H9M-9 5H9', c, 4.4), k);
  const plS = (x, y, k = 1, c = '#263238') => at(x, y, W('M-9 0H9M0 -9V9', c, 4.4), k);
  const gtS = (x, y, k = 1, c = '#E53935') => at(x, y, W('M-7 -10L8 0L-7 10', c, 5), k);
  const eqI = [eqS(0, 0, .8), 22];
  const gtI2 = [gtS(0, 0, .9), 22];
  /* ওযু */
  const clp = (x, y, w, h, s) => { const id = 'c' + (++uid); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const SKO = '#C98B5A';
  const dbl = l => l.map(x => x(SKO, 4)).join('') + l.map(x => x(SK, 0)).join('');
  const rr = (x, y, w, h, r, t = '') => (c, q) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${q ? `stroke="${c}" stroke-width="${q}"` : ''} ${t ? `transform="${t}"` : ''}/>`;
  const drp = (x, y, k = 1) => at(x, y, P('M0 -14C-4 -8 -6 -5 -6 -2a6 6 0 0 0 12 0C6 -5 4 -8 0 -14z', '#29B6F6', '#0288D1', 1), k);
  const drN = (x, y, n, k = 1) => Array.from({ length: n }, (_, i) => at(x + (i - (n - 1) / 2) * 27 * k, y, P('M0 -30C-9 -17 -14 -11 -14 -3a14 14 0 0 0 28 0C14 -11 9 -17 0 -30z', '#29B6F6', '#0288D1', 1.6) + T(ard(i + 1), 0, 5, 19, '#fff'), k)).join('');
  const rgB = (x, y, r) => C(x, y, r, 'none', 'stroke="#E53935" stroke-width="4.6"');
  const hndB = (x, y, k, a = 0, slv = SLV()) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">` + (slv ? R(-21, -4, 42, 40, 4, slv) : '') + dbl([rr(-17, -14, 34, 24, 8), rr(-27, -58, 54, 52, 17), rr(-27, -94, 12, 52, 6), rr(-13, -104, 12, 60, 6), rr(1, -101, 12, 58, 6), rr(15, -88, 12, 46, 6), rr(-46, -58, 13, 44, 6.5, 'rotate(-38 -36 -26)')]) + W('M-15 -34Q-2 -24 16 -36M-12 -20Q-8 -34 -16 -42', 'rgba(201,139,90,.7)', 2.4) + '</g>';
  const armB = (x, y, k, d = {}) => at(x, y, W('M-78 -14L0 0L48 -74', SKO, 36) + W('M-78 -14L0 0L48 -74', SK, 31) + (d.roll ? W('M-84 -15L-40 -7', d.c || SLV(), 43) + W('M-40 -29L-44 14', 'rgba(0,0,0,.25)', 5) + W('M-52 -31L-56 12', 'rgba(0,0,0,.2)', 4) : W('M-84 -15L-52 -9', d.c || SLV(), 41)) + hndB(50, -78, .62, 33, 0), k);
  const footB = (x, y, k, d = {}) => at(x, y, P('M-24 -112V-42Q-36 -28 -36 -14Q-36 0 -22 0H56Q74 0 72 -14Q70 -22 50 -26Q26 -32 16 -52V-112z', SK, SKO, 2.6) + R(-29, -124, 50, 30, 4, d.c || (G_me() ? '#7E57C2' : '#37474F')) + C(-4, -36, 8, '#FFE0B2', `stroke="${SKO}" stroke-width="2.4"`) + W('M56 0q2 -8 -4 -14M44 0q2 -7 -3 -12', SKO, 2) + (d.dry ? P('M-36 -14Q-36 0 -22 0H-6Q-4 -14 -14 -24Q-24 -30 -31 -30Q-36 -22 -36 -14z', '#D7CCC8', '#8D6E63', 2) + W('M-28 -20l6 5l-4 6M-18 -14l4 6', '#8D6E63', 1.8) : ''), k);
  const legsF = (x, y, k, wet = '') => at(x, y, [-1, 1].map(s => { const w = (s < 0 && wet.includes('R')) || (s > 0 && wet.includes('L')); return at(s * 22, 0, R(-15, -112, 30, 50, 3, G_me() ? '#7E57C2' : '#37474F') + R(-10, -64, 20, 54, 6, SK, `stroke="${SKO}" stroke-width="2"`) + E(s * 5, -6, 17, 11, SK, `stroke="${SKO}" stroke-width="2"`) + [0, 1, 2, 3].map(i => W(`M${s * 5 - 9 + i * 6} 3v-5`, SKO, 1.6)).join('') + C(-10, -20, 4, '#FFE0B2', `stroke="${SKO}" stroke-width="1.6"`) + C(10, -20, 4, '#FFE0B2', `stroke="${SKO}" stroke-width="1.6"`) + (w ? drp(-6, -36, .9) + drp(6, -48, .9) + drp(4, -26, .8) + W('M-19 -20H19', '#E53935', 3.4, 'stroke-dasharray="4 3"') : '')); }).join(''), k);
  const toesT = (x, y, k, d = {}) => at(x, y, dbl([rr(-32, -42, 62, 80, 24), rr(-36, -76, 21, 46, 10), rr(-13, -74, 13, 40, 6.5), rr(2, -68, 12, 36, 6), rr(16, -60, 11, 32, 5.5), rr(28, -50, 10, 28, 5)]) + (d.dry ? '' : [[-14, -50], [1, -46], [15, -40], [27, -32]].map(([a, b]) => drp(a, b, .9)).join('')), k);
  const inter = (x, y, k) => { const lo = [rr(-38, -10, 76, 48, 16), ...[-36, -16, 4, 24].map((a, i) => rr(a, -72 + [6, 0, 2, 12][i], 12, 74 - [6, 0, 2, 12][i], 6))], hi = [rr(-28, -122, 76, 48, 16), ...[-26, -6, 14, 34].map((a, i) => rr(a, -80, 12, 74 - [12, 2, 0, 6][i], 6))]; return at(x, y, R(-20, 32, 40, 26, 3, SLV()) + R(-10, -142, 40, 26, 3, SLV()) + hi.map(q => q(SKO, 4)).join('') + hi.map(q => q('#EFB083', 0)).join('') + dbl(lo) + [[-20, -66], [0, -70], [20, -64]].map(([a, b]) => drp(a, b + 78, .9)).join(''), k); };
  /* কনুই বাইরে রেখে দুই হাত তোলা: e = কনুই, h = হাত (মানুষের নিজের মাপে) */
  const armO = (w, x, y, k, e, h) => at(x, y + 84 * k, [-1, 1].map(s => W(`M${s * 13} -54L${s * e[0]} ${e[1]}L${s * h[0]} ${h[1]}`, shOf(w), 10.5) + C(s * h[0], h[1], 6.4, SK, `stroke="${SKO}" stroke-width="1.2"`)).join(''), k);
  const ckO = w => (w !== 'me' && CAST[w].k) || 1;
  const fcB = (w, x, y, k, d = {}) => PX(w, Object.assign({ x, y: y + 84 * k, k: k / ckO(w) }, d));
  const nose = (x, y, k) => at(x, y, W('M1 -3Q-5 7 3 8', '#C2774A', 2), k);
  const shOf = w => w === 'me' ? SLV() : (CAST[w].thobe || CAST[w].dress || CAST[w].shirt || BLUE);
  /* মেয়েদের চুল বোঝাতে: পেছন থেকে, মুখ ছাড়া। ME-র মতোই পা (x,y)-তে */
  const hbk = (w, x, y, k, ex = '') => at(x, y, R(-15, -34, 30, 30, 4, '#7E57C2') + P('M-19 -26C-19 -54 -13 -64 0 -64S19 -54 19 -26z', shOf(w)) + E(-17.5, -82, 3.2, 4.6, SK) + E(17.5, -82, 3.2, 4.6, SK) + P('M-18 -84C-18 -98 -11 -104 0 -104S18 -98 18 -84C18 -70 17 -52 11 -38Q0 -33 -11 -38C-17 -52 -18 -70 -18 -84z', '#4E342E') + W('M-9 -98Q-12 -70 -7 -42M0 -101V-40M9 -98Q12 -70 7 -42', '#6D4C41', 1.6) + ex, k);
  const armsU = (w, x, y, k, wet = '', d = {}) => { const p = PX(w, Object.assign({ x, y, k: k / ckO(w) }, d)); return p.b + at(x, y, [-1, 1].map(s => { const on = (s < 0 && wet.includes('R')) || (s > 0 && wet.includes('L')); return W(`M${s * 13} -54L${s * 31} -36`, shOf(w), 11) + W(`M${s * 31} -36L${s * 42} -66`, SKO, 12.5) + W(`M${s * 31} -36L${s * 42} -66`, SK, 10) + C(s * 43, -72, 6.6, SK, `stroke="${SKO}" stroke-width="1.2"`) + (on ? drp(s * 38, -44, .66) + drp(s * 43, -56, .66) + drp(s * 35, -34, .6) + C(s * 31, -35, 8.4, 'none', 'stroke="#E53935" stroke-width="2.6"') : ''); }).join(''), k); };
  const tileW = (h = 132) => R(0, 0, 240, h, 0, '#E0F2F1') + W(Array.from({ length: 5 }, (_, i) => `M0 ${i * 27 + 14}H240`).join('') + Array.from({ length: 9 }, (_, i) => `M${i * 29 + 6} 0V${h}`).join(''), '#B2DFDB', 1.4);
  const tapW = (x, y, k, L = 60, w = 8) => at(x, y, (L ? W(`M8 -26V${L}`, '#29B6F6', w) + W(`M6 -26V${L}`, '#B3E5FC', w * .3) : '') + O.faucet(), k);
  const midS = (...s) => s0('sky', tileW(), R(0, 132, 240, 48, 0, '#B0BEC5'), s.join(''));
  const stlS = (x, y, k) => at(x, y, R(-22, -26, 44, 9, 3, '#8D6E63') + W('M-15 -17L-18 0M15 -17L18 0', '#6D4C41', 5), k);
  const hwI = [hndB(-6, 13, .27, 0, 0) + drp(12, 4, 1.1) + drp(17, -5, .8), 40];
  const hwX = [hwI[0] + W('M-17 -14L17 14', '#E53935', 4), 42];
  const whoI = [E(0, 14, 13, 9, '#90A4AE') + C(0, -3, 9, '#90A4AE') + T('؟', 0, 4, 17, '#fff'), 28];
  const fwI = w => [headOf(w || 'me', 0, 42, .52) + drp(-12, 6, .8) + drp(12, 8, .8) + drp(9, -8, .7), 34];
  const nyI = [heart(0, 0, 13), 28];
  /* নামাজ: পাশ থেকে দেখা ভঙ্গি, ডানে মুখ */
  const hdS = (x, y, a, c, F) => c.girl ? `<g transform="translate(${x} ${y}) rotate(${a})">` + P('M-16 -2Q-26 20 -18 38H12Q17 24 9 14z', c.girl) + C(-2, -1, 20, c.girl) + E(6, 1, 10.5, 13, SK) + P('M14 -3Q21 1 15 5z', SK, '#E0A070', 1.2) + (F === 'open' ? C(9, -2, 2.4, '#3E2723') : W('M7 -1q2.5 2 5 0', '#3E2723', 1.8)) + W('M10 8h5', '#A0453A', 2) + '</g>' : `<g transform="translate(${x} ${y}) rotate(${a})">` + C(0, 0, 17, SK) + P('M14 -2Q21 2 15 6z', SK, '#E0A070', 1.2) + (c.beard ? P('M15 7Q17 22 4 23Q-10 20 -10 5Q2 10 15 7z', c.beard) : '') + P('M-6 13A17 17 0 1 1 13 -10Q4 -7 2 -2Q-2 4 -6 13z', c.cap ? (c.hair || '#4E342E') : (c.hair || '#4E342E')) + (c.cap ? P('M-17.5 -3Q-16 -21 0 -21T15 -9Q0 -6 -17.5 -3z', '#fff', '#CFD8DC', 1.2) : '') + E(-2, 2, 3.4, 4.8, SK, 'stroke="#E0A070" stroke-width="1"') + (F === 'open' ? C(9, -1, 2.4, '#3E2723') : W('M7 0q2.5 2 5 0', '#3E2723', 1.8)) + W('M10 10h5', '#A0453A', 2) + '</g>';
  const poseS = (kind, x, y, k, w = 'me', d = {}) => { const c = w === 'me' ? (G_me() ? { shirt: SLV(), girl: '#AB47BC' } : { shirt: BLUE }) : CAST[w], T0 = c.thobe || c.dress || c.shirt || BLUE, L = c.thobe || c.dress || (c.girl ? '#7E57C2' : c.pants) || '#37474F', lw = c.thobe || c.girl ? 25 : 17, FT = c.girl ? '#ECEFF1' : SK, ck = c.k && c.k < 1 ? c.k : 1; let g = '';
    const hnd = (a, b) => C(a, b, 5, SK, `stroke="${SKO}" stroke-width="1"`), hl = 'rgba(0,0,0,.22)';
    if (kind === 'stand') g = E(4, -3, 11, 4.4, FT) + R(-lw / 2, -38, lw, 34, 5, L) + R(-15, -66, 30, 36, 12, T0) + hdS(2, -82, 16, c, d.F) + W('M-2 -58L4 -44L13 -49', hl, 11) + W('M-2 -58L4 -44L13 -49', T0, 9) + hnd(14, -50);
    if (kind === 'takbir') g = E(4, -3, 11, 4.4, FT) + R(-lw / 2, -38, lw, 34, 5, L) + R(-15, -66, 30, 36, 12, T0) + hdS(2, -84, 4, c, 'open') + W('M0 -58L14 -52L20 -74', hl, 11) + W('M0 -58L14 -52L20 -74', T0, 9) + hnd(20, -80);
    if (kind === 'ruku') g = E(4, -3, 11, 4.4, FT) + R(-lw / 2, -46, lw, 42, 5, L) + W('M-1 -46H34', T0, 28) + hdS(58, -45, 84, c) + W('M32 -44L8 -22', hl, 11) + W('M32 -44L8 -22', T0, 9) + hnd(6, -20);
    if (kind === 'sujud') g = E(-34, -5, 5, 7, FT) + W('M-28 -7H2', L, 13) + W('M2 -9L-10 -32', L, 19) + W('M-10 -34L28 -22', T0, 27) + hdS(50, -17, 98, c) + W('M28 -22L38 -5', hl, 10) + W('M28 -22L38 -5', T0, 8.6) + E(43, -3.5, 8, 3.8, SK, `stroke="${SKO}" stroke-width="1"`);
    if (kind === 'sit' || kind === 'tash' || kind === 'salR' ) g = E(-20, -5, 8, 5, FT) + W('M-12 -6H22', L, 12) + W('M-8 -15L20 -13', L, 16) + W('M-6 -18V-42', T0, 29) + hdS(-4, -66, kind === 'tash' ? 14 : 10, c) + W('M-6 -40L6 -26L18 -21', hl, 10.5) + W('M-6 -40L6 -26L18 -21', T0, 8.6) + (kind === 'tash' ? W('M20 -22L30 -30', SK, 4) : '') + hnd(20, -21);
    return at(x, y, g, k * ck) + (d.mir ? '' : ''); };
  const mirS = (x, s) => `<g transform="translate(${2 * x} 0) scale(-1 1)">${s}</g>`;
  const mihr = (x, y, k) => at(x, y, P('M-34 0V-62Q-34 -100 0 -116Q34 -100 34 -62V0z', '#26A69A', '#00695C', 2.6) + P('M-24 0V-58Q-24 -88 0 -100Q24 -88 24 -58V0z', '#E0F2F1', '#C8A24A', 2.4) + P('M-24 0V-58Q-24 -88 0 -100Q-10 -80 -10 -50V0z', 'rgba(0,105,92,.16)') + star(0, -108, 5, '#FFD54F'), k);
  const minb = (x, y, k) => at(x, y, [0, 1, 2, 3].map(i => R(-46 + i * 16, -14 - i * 14, 64 - i * 16, 14 + i * 14, 1, i % 2 ? '#8D6E63' : '#A1887F', 'stroke="#5D4037" stroke-width="1.6"')).join('') + W('M-48 -30L4 -78', '#5D4037', 4) + R(14, -116, 6, 60, 2, '#5D4037') + R(-2, -120, 26, 7, 2, '#C8A24A') + P('M-2 -120L11 -138L24 -120z', '#26A69A'), k);
  const minr = (x, y, k) => at(x, y, R(-11, -104, 22, 104, 2, '#FFF8E1', 'stroke="#C8A24A" stroke-width="2"') + R(-16, -72, 32, 7, 2, '#C8A24A') + R(-15, -106, 30, 6, 2, '#C8A24A') + P('M-13 -106Q-13 -122 0 -132Q13 -122 13 -106z', '#26A69A') + W('M0 -132V-142', '#FFD54F', 4) + R(-4, -96, 8, 16, 4, '#8D6E63') + R(-4, -56, 8, 14, 4, '#8D6E63'), k);
  const masS = (...s) => s0('sky', R(0, 0, 240, 118, 0, '#FFFDF3') + W('M0 14H240', '#E8DCC0', 5), R(0, 118, 240, 62, 0, '#43A047') + W('M0 138H240M0 160H240', '#81C784', 3), s.join(''));
  const mosI = (k = .34) => [at(0, 16, O.mosque(), k), 40];
  const psI = (kd, w = 'ahmad') => [poseS(kd, kd === 'ruku' ? -12 : -2, 16, .34, w), 40];
  const rowF = (ws, x, y, k, dx, d = {}) => ws.map((w, i) => pp(PX(w, Object.assign({ x: x + i * dx, y, k: k / ckO(w), L: [x + i * dx + 6 * k, y - 46 * k], R: [x + i * dx - 6 * k, y - 44 * k], look: [0, .8], barefoot: 1 }, d)))).join('');
  const SUN5 = [['#7E8FD1', '#FFCC80', 30, 92, '#FFD54F'], ['#42A5F5', '#E1F5FE', 120, 26, '#FFCA28'], ['#64B5F6', '#FFF3CD', 186, 54, '#FFB300'], ['#5E35B1', '#FF7043', 214, 94, '#F4511E'], ['#0D1B4C', '#303F9F', 0, 0, '']];
  const skyP = (i, x, y, w, h) => { const [a, b, sx, sy, c] = SUN5[i], id = 'p' + (++uid), q = w / 240; return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>` + clp(x, y, w, h, R(x, y, w, h, 0, `url(#${id})`) + W(`M${x + 10 * q} ${y + h}Q${x + w / 2} ${y - h * .52} ${x + w - 10 * q} ${y + h}`, 'rgba(255,255,255,.55)', 2.4, 'stroke-dasharray="6 6"') + (i === 4 ? moon(x + w * .5, y + h * .3, 12 * Math.max(q, .5)) + [[.2, .2], [.8, .24], [.3, .5], [.72, .52], [.12, .44]].map(([u, v]) => star(x + w * u, y + h * v, 5 * Math.max(q, .6))).join('') : C(x + sx * q, y + sy * h / 104, 17 * Math.max(q, .55), c))); };
  /* কুরআনের হালাকা */
  const MU = '#2E7D32';
  const mOp = (x, y, k) => obk(x, y, k, MU);
  const ayM = (x, y, n, k = 1) => at(x, y, star(0, 0, 13, '#C8A24A') + C(0, 0, 9, '#FFF8E1', 'stroke="#C8A24A" stroke-width="2"') + T(ard(n), 0, 5, 14, '#5D4037'), k);
  const lnA = (x, y, w, n = 1, c = '#2E7D32', g = 12) => Array.from({ length: n }, (_, i) => { let d = `M${f(x + w)} ${y + i * g}`; for (let q = 0; q < w - 1; q += 10) d += `q-2.5 ${q % 20 ? 6 : -6} -5 0t-5 0`; return W(d, c, 3); }).join('');
  const sitF = (w, x, y, k, d = {}) => { const kk = k / ckO(w), c = w === 'me' ? (G_me() ? { girl: 1 } : { shirt: BLUE }) : CAST[w], lg = c.thobe || c.dress || (c.girl ? '#7E57C2' : c.pants) || '#37474F', q = Object.assign({ x, y: y + 18 * k, k: kk, L: [x - 13 * k, y - 22 * k], R: [x + 13 * k, y - 22 * k] }, d), p = PX(w, q); return clp(f(x - 40 * k), f(y - 120 * k), f(80 * k), f(113 * k), p.b) + at(x, y, W('M-22 -7Q-4 0 14 -7M22 -7Q4 0 -14 -7', lg, 13) + E(-17, -2, 7, 4, SK) + E(17, -2, 7, 4, SK), k) + (d.mid || '') + p.a; };
  const bkL = (x, y, k, t, c, s = 24) => at(x, y, R(-40, -112, 80, 112, 4, c, 'stroke="rgba(0,0,0,.4)" stroke-width="2.4"') + R(-33, -105, 66, 98, 2, 'none', 'stroke="#FFD54F" stroke-width="2"') + R(-28, -80, 56, 34, 3, '#FFF8E1') + T(t, 0, -55, s, '#5D4037') + star(0, -26, 7), k);
  const pgM = (x, y, k, t, inn) => at(x, y, R(-44, -112, 88, 112, 3, '#FFFDF3', 'stroke="#2E7D32" stroke-width="3"') + R(-39, -107, 78, 102, 1, 'none', 'stroke="#C8A24A" stroke-width="1.8"') + (t ? R(-34, -102, 68, 22, 4, '#C8E6C9', 'stroke="#C8A24A" stroke-width="1.6"') + T(t, 0, -85, 18, '#1B5E20') : '') + inn, k);
  const thr = (x, y, k, lv, ls) => at(x, y, P('M-24 -30V26H20V-30z', SK, SKO, 2) + hdS(0, -52, 0, { hair: '#4E342E' }, 'open') + P('M13 -46Q2 -46 0 -34L2 24', 'none', '#E57373', 6) + (lv === 2 ? C(1, -10, 9, 'none', 'stroke="#E53935" stroke-width="4"') : lv === 3 ? C(1, 14, 9, 'none', 'stroke="#E53935" stroke-width="4"') : '') + (ls || ''), k);
  /* অফিস */
  const offS = (...s) => s0('sky', R(0, 0, 240, 134, 0, '#E8EEF5'), R(0, 134, 240, 46, 0, '#B0A08F'), s.join(''));
  const winC = (x, y, w, h) => R(x - 3, y - 3, w + 6, h + 6, 2, '#90A4AE') + R(x, y, w, h, 0, '#B3E5FC') + [0, 1, 2, 3].map(i => R(x + 4 + i * (w - 6) / 4, y + h - [22, 32, 18, 28][i] * h / 44, (w - 12) / 4 - 2, [22, 32, 18, 28][i] * h / 44, 0, '#78909C')).join('') + W(`M${x + w / 2} ${y}v${h}`, '#90A4AE', 3);
  const dkO = (x, y, w = 96, h = 44) => R(x - w / 2, y - h, w, 8, 2, '#8D6E63') + R(x - w / 2 + 5, y - h + 8, 9, h - 8, 0, '#6D4C41') + R(x + w / 2 - 14, y - h + 8, 9, h - 8, 0, '#6D4C41') + R(x - w / 2 + 14, y - h + 8, w - 28, 15, 0, '#A1887F');
  const pcM = (x, y, k) => at(x, y, R(-24, -42, 48, 32, 3, '#37474F') + R(-20, -38, 40, 24, 1, '#81D4FA') + W('M0 -10V-2', '#546E7A', 6) + R(-14, -3, 28, 4, 2, '#546E7A'), k);
  const fldP = (x, y, k, c = '#1E88E5', pg = 1) => at(x, y, P('M-44 -62H-14L-6 -54H44V0H-44z', c, 'rgba(0,0,0,.35)', 2.2) + (pg ? R(-34, -72, 62, 40, 1, '#fff', 'stroke="#B0BEC5" stroke-width="1.6"') + W('M-26 -64H18M-26 -57H8', '#90A4AE', 3) : '') + P('M-48 -44H48L44 0H-44z', c, 'rgba(0,0,0,.35)', 2.2) + W('M-40 -40H40', 'rgba(255,255,255,.5)', 2.4), k);
  const rpP = (x, y, k, d = {}) => pap(x, y, k, R(-26, -86, 52, 9, 2, '#C5CAE9') + (d.empty ? '' : [[-22, 14, '#1E88E5'], [-8, 24, '#43A047'], [6, 18, '#FB8C00'], [20, 30, '#E53935']].map(([a, h, c]) => R(a - 4, -38 - h, 10, h, 1, c)).join('') + W('M-28 -38H30', '#546E7A', 2)) + (d.half ? '' : W('M26 -29H-24M26 -21H-10', '#90A4AE', 3)) + (d.sig ? W('M-26 -8q6 -9 9 0t8 -3t9 2', '#1A237E', 3) : W('M-26 -7H-2', '#CFD8DC', 2)) + (d.ok ? ok(24, -10, 9) : '') + (d.no ? no(24, -10, 9) : ''));
  const lsP = (x, y, k, dn = 0, n = 4) => pap(x, y, k, R(-14, -98, 28, 10, 3, '#78909C') + Array.from({ length: n }, (_, i) => { const b = -72 + i * 18; return R(16, b - 6, 12, 12, 2, '#fff', 'stroke="#546E7A" stroke-width="2"') + (i < dn ? W(`M18 ${b}l4 4l8 -10`, '#43A047', 3.4) : '') + W(`M8 ${b}H-24`, i < dn ? '#A5D6A7' : '#90A4AE', 4); }).join(''));
  const stpS = (x, y, k) => at(x, y, P('M-46 0V-8H46V0z', '#37474F') + P('M-44 -12Q-40 -34 -20 -34H40Q50 -34 50 -24L-30 -12z', '#E53935', '#B71C1C', 2.4) + C(-34, -16, 5, '#B0BEC5') + W('M36 -22V-10', '#90A4AE', 5), k);
  const mtS = (x, y, k, ws = ['boss', 'karim', 'me']) => at(x, y, ws.map((w, i) => { const c = (i - (ws.length - 1) / 2) * 40; return clp(c - 24, -84, 48, 66, pp(PX(w, { x: c, y: 24, k: .82 / ckO(w), f: i ? '' : 'talk' }))); }).join('') + E(0, -10, ws.length * 20 + 16, 14, '#A1887F', 'stroke="#6D4C41" stroke-width="2"'), k);
  const slyP = (x, y, k) => at(x, y, bill(100, -4, -44, .86, -6) + bill(50, 6, -34, .86, 5) + R(-38, -36, 76, 40, 3, '#FFF3E0', 'stroke="#BCAAA4" stroke-width="2.4"') + W('M-38 -36L0 -12L38 -36', '#BCAAA4', 2.4), k);
  const lvP = (x, y, k, d = {}) => pap(x, y, k, C(0, -58, 12, '#FFCA28') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return W(`M${f(Math.cos(a) * 16)} ${f(-58 + Math.sin(a) * 16)}L${f(Math.cos(a) * 22)} ${f(-58 + Math.sin(a) * 22)}`, '#FFB300', 3); }).join('') + P('M-26 -24Q-12 -36 0 -24T26 -24V-16H-26z', '#4FC3F7') + (d.sig ? W('M-26 -6q6 -9 9 0t8 -3t9 2', '#1A237E', 3) : W('M-26 -7H-2', '#CFD8DC', 2)) + (d.ok ? ok(24, -10, 9) : ''));
  const rpI = (d) => [rpP(0, 16, .34, d), 28];
  const flI2 = c => [fldP(0, 15, .36, c), 40];
  const lstI = n => [lsP(0, 16, .33, n), 28];
  const lvI = d => [lvP(0, 16, .34, d), 28];
  const mtI = [mtS(0, 18, .4), 54];
  /* কম্পিউটার */
  const cLap = (x, y, k, inn = '', d = {}) => at(x, y, R(-51, -86, 102, 70, 5, '#37474F') + R(-46, -81, 92, 59, 2, d.c || '#BBDEFB') + inn + P('M-54 -16H54L66 -4Q66 0 60 0H-60Q-66 0 -66 -4z', '#B0BEC5', '#78909C', 1.6) + R(-14, -13, 28, 5, 1, '#90A4AE'), k);
  const cFil = (x, y, k, c = '#42A5F5', n = 3) => at(x, y, P('M-15 -20H7L16 -11V20H-15z', '#fff', '#546E7A', 2.4) + P('M7 -20V-11H16z', '#CFD8DC', '#546E7A', 1.6) + R(-15, 8, 31, 12, 0, c) + Array.from({ length: n }, (_, i) => W(`M10 ${-6 + i * 5}H-9`, '#90A4AE', 2.2)).join(''), k);
  const cFol = (x, y, k, inn = '') => at(x, y, P('M-22 -16H-5L0 -10H22V17H-22z', '#FFB300', '#E65100', 2) + inn + P('M-25 -5H25L22 17H-22z', '#FFD54F', '#E65100', 2), k);
  const cCur = (x, y, k = 1) => at(x, y, P('M0 0L0 22L6 17L10 26L15 24L11 15L19 15z', '#fff', '#212121', 2), k);
  const cClk = (x, y, k = 1) => cCur(x, y, k) + at(x, y, W('M-4 -5l-6 -7M3 -7V-16M-7 3H-16', '#E53935', 3), k);
  const cMou = (x, y, k) => at(x, y, W('M0 -78Q4 -104 34 -100', '#607D8B', 4) + R(-28, -78, 56, 78, 28, '#ECEFF1', 'stroke="#607D8B" stroke-width="3"') + W('M0 -78V-46M-28 -46H28', '#607D8B', 2.6) + R(-4, -68, 8, 16, 4, '#42A5F5'), k);
  const cPrn = (x, y, k, d = {}) => at(x, y, R(-28, -88, 56, 34, 1, '#fff', 'stroke="#90A4AE" stroke-width="2"') + R(-48, -60, 96, 40, 6, '#607D8B', 'stroke="#37474F" stroke-width="2.4"') + C(36, -48, 4, d.off ? '#E53935' : '#69F0AE') + R(-34, -30, 68, 8, 2, '#263238') + (d.out === 0 ? '' : R(-28, -26, 56, 30, 1, '#fff', 'stroke="#90A4AE" stroke-width="2"') + W('M20 -16H-20M20 -8H-10', '#1E88E5', 3)), k);
  const cUsb = (x, y, k) => at(x, y, R(-14, -44, 28, 44, 5, '#E53935', 'stroke="#B71C1C" stroke-width="2"') + R(-9, -62, 18, 18, 1, '#CFD8DC', 'stroke="#78909C" stroke-width="2"') + R(-5, -56, 4, 5, 0, '#546E7A') + R(2, -56, 4, 5, 0, '#546E7A') + C(0, -10, 4, '#fff'), k);
  const cHph = (x, y, k) => at(x, y, W('M-32 -30Q-34 -78 0 -78T32 -30', '#37474F', 8) + R(-42, -40, 20, 34, 8, '#E53935', 'stroke="#B71C1C" stroke-width="2"') + R(22, -40, 20, 34, 8, '#E53935', 'stroke="#B71C1C" stroke-width="2"'), k);
  const cVir = (x, y, k, h = 0) => at(x, y, Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return W(`M${f(Math.cos(a) * 16)} ${f(Math.sin(a) * 16)}L${f(Math.cos(a) * 25)} ${f(Math.sin(a) * 25)}`, '#558B2F', 4) + C(f(Math.cos(a) * 27), f(Math.sin(a) * 27), 4, '#558B2F'); }).join('') + C(0, 0, 18, '#8BC34A', 'stroke="#558B2F" stroke-width="2.4"') + C(-6, -4, 3, '#33691E') + C(6, -4, 3, '#33691E') + W('M-11 -11l7 3M11 -11l-7 3M-6 8q6 -5 12 0', '#33691E', 2.6), k);
  const cLck = (x, y, k, c = '#FFB300') => at(x, y, W('M-10 -8V-16A10 10 0 0 1 10 -16V-8', '#546E7A', 5) + R(-17, -9, 34, 27, 4, c, 'stroke="#E65100" stroke-width="2"') + C(0, 2, 4, '#5D4037') + W('M0 4V11', '#5D4037', 3.6), k);
  const cEnv = (x, y, k, at1) => at(x, y, R(-28, -19, 56, 38, 3, '#fff', 'stroke="#1E88E5" stroke-width="3"') + W('M-27 -18L0 4L27 -18', '#1E88E5', 3) + (at1 ? C(24, -18, 9, '#E53935') : ''), k);
  const cDl = (x, y, k, c = '#1E88E5') => at(x, y, W('M0 -18V6M-9 -3L0 7L9 -3', c, 5) + W('M-18 8V17H18V8', c, 5), k);
  const cUpd = (x, y, k, c = '#1E88E5') => at(x, y, W('M-14 -4A15 15 0 0 1 11 -10M14 4A15 15 0 0 1 -11 10', c, 5) + P('M17 -17L15 -3L4 -10z', c) + P('M-17 17L-15 3L-4 10z', c), k);
  const cPow = (x, y, k, c = '#43A047') => at(x, y, C(0, 0, 19, '#fff', `stroke="${c}" stroke-width="3.4"`) + W('M0 -11V1M-7.6 -6.4A10 10 0 1 0 7.6 -6.4', c, 4), k);
  const cKbd = (x, y, k, hot = []) => at(x, y, R(-72, -40, 144, 48, 6, '#546E7A') + Array.from({ length: 30 }, (_, i) => R(-66 + (i % 10) * 13.4, -34 + Math.floor(i / 10) * 12, 11, 9, 2, hot.includes(i) ? '#FFB300' : '#ECEFF1')).join('') + R(-34, 2, 68, 4, 1, '#ECEFF1'), k);
  const cPw = (x, y, k, n = 5) => at(x, y, R(-40, -12, 80, 24, 5, '#fff', 'stroke="#546E7A" stroke-width="2.4"') + Array.from({ length: n }, (_, i) => C(28 - i * 13, 0, 4.4, '#263238')).join(''), k);
  const cDoc = (n = 4, x = 0) => R(x - 28, -78, 56, 53, 1, '#fff') + Array.from({ length: n }, (_, i) => W(`M${x + 22} ${-70 + i * 10}H${x - (i === n - 1 ? 2 : 22)}`, '#5C6BC0', 3.4)).join('');
  const cW = '#1565C0';
  const cApp = (x, y, k) => at(x, y, R(-18, -18, 36, 36, 7, cW) + W('M10 -8H-10M10 0H-10M10 8H-2', '#fff', 3.6) + W('M-14 14L-4 4', '#FFB300', 4), k);
  const cGear = (x, y, k, c = '#7E57C2') => at(x, y, R(-18, -18, 36, 36, 7, c) + C(0, 0, 8, 'none', 'stroke="#fff" stroke-width="4"') + Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return W(`M${f(Math.cos(a) * 9)} ${f(Math.sin(a) * 9)}L${f(Math.cos(a) * 13)} ${f(Math.sin(a) * 13)}`, '#fff', 4); }).join(''), k);
  const cShl = (x, y, k) => at(x, y, P('M0 -20Q10 -13 18 -14V2Q16 15 0 22Q-16 15 -18 2V-14Q-10 -13 0 -20z', '#43A047', '#1B5E20', 2) + W('M-7 0L-2 6L9 -6', '#fff', 4), k);
  const cBin = (x, y, k) => at(x, y, P('M-12 -10H12L9 18H-9z', '#90A4AE', '#546E7A', 2) + R(-15, -16, 30, 6, 2, '#546E7A') + W('M-4 -5V13M4 -5V13', '#546E7A', 2.4), k);
  const lpI = (inn, c) => [cLap(0, 16, .36, inn, { c }), 46];
  /* স্মার্টফোন */
  const fPh = (x, y, k, inn = '', c = '#E3F2FD') => at(x, y, R(-35, -134, 70, 134, 10, '#263238') + R(-30, -122, 60, 108, 3, c) + W('M-9 -128H9', '#78909C', 3) + inn + C(0, -7, 4, '#78909C'), k);
  const fIc = (x, y, k, c, s) => at(x, y, R(-14, -14, 28, 28, 7, c) + s, k);
  const fQur = (x, y, k) => fIc(x, y, k, '#2E7D32', P('M0 -5Q-6 -9 -11 -6V8Q-6 5 0 9Q6 5 11 8V-6Q6 -9 0 -5z', '#fff') + W('M0 -5V9', '#2E7D32', 1.8));
  const fMap = (x, y, k) => fIc(x, y, k, '#1E88E5', P('M-6 -4a6 6 0 1 1 12 0q0 4 -6 13q-6 -9 -6 -13z', '#fff') + C(0, -4, 2.4, '#1E88E5'));
  const fCal = (x, y, k) => fIc(x, y, k, '#43A047', W('M-6 -7Q-8 2 0 7Q4 9 7 6', '#fff', 5) + C(-6, -6, 2.6, '#fff') + C(6, 6, 2.6, '#fff'));
  const fCht = (x, y, k) => fIc(x, y, k, '#00ACC1', P('M-9 -8H9V4H0L-5 9V4H-9z', '#fff') + W('M-5 -4H5M-5 0H2', '#00ACC1', 1.8));
  const fSet = (x, y, k) => cGear(x, y, k * .78, '#78909C');
  const fCam = (x, y, k) => at(x, y, R(-26, -16, 52, 36, 5, '#455A64', 'stroke="#263238" stroke-width="2.4"') + P('M-10 -16L-6 -24H6L10 -16z', '#455A64') + C(0, 2, 12, '#B3E5FC', 'stroke="#ECEFF1" stroke-width="3.4"') + C(0, 2, 5, '#1565C0') + C(18, -9, 3, '#FFD54F'), k);
  const fPl = (x, y, k, c = '#E53935') => at(x, y, R(-24, -17, 48, 34, 6, c) + P('M-7 -9L11 0L-7 9z', '#fff'), k);
  const fBel = (x, y, k, off) => at(x, y, P('M-13 9Q-9 4 -9 -4Q-9 -14 0 -14T9 -4Q9 4 13 9z', '#FFB300', '#E65100', 2) + C(0, 13, 3.6, '#E65100') + (off ? W('M-15 -15L15 16', '#E53935', 4.4) : ''), k);
  const fWf = (x, y, k, c = '#1E88E5') => at(x, y, W('M-17 -4Q0 -19 17 -4M-11 3Q0 -7 11 3M-5 10Q0 5 5 10', c, 4.4) + C(0, 14, 2.8, c), k);
  const fPic = (x, y, k, s) => at(x, y, R(-26, -20, 52, 40, 3, '#fff', 'stroke="#546E7A" stroke-width="2.4"') + (s || R(-22, -16, 44, 32, 1, '#B3E5FC') + C(10, -7, 5, '#FFCA28') + P('M-22 16L-8 -4L4 10L12 2L22 16z', '#43A047')), k);
  const fBad = (x, y, k) => at(x, y, R(-24, -16, 48, 32, 4, '#FFEBEE', 'stroke="#E53935" stroke-width="2.6"') + W('M-22 -14L0 3L22 -14', '#E53935', 2.4) + P('M16 -26L30 -2H2z', '#FFCA28', '#E65100', 2) + T('!', 16, -4, 17, '#BF360C'), k);
  const fGlb = (x, y, k) => at(x, y, C(0, 0, 18, '#E3F2FD', 'stroke="#1E88E5" stroke-width="3"') + W('M-18 0H18M0 -18V18M-13 -11Q0 -5 13 -11M-13 11Q0 5 13 11M0 -18Q-13 0 0 18M0 -18Q13 0 0 18', '#1E88E5', 1.8), k);
  const fMsg = (x, y, w, c = '#fff', n = 2, side = 1) => R(x - w / 2, y - 8, w, 8 + n * 7, 4, c, 'stroke="#90A4AE" stroke-width="1"') + Array.from({ length: n }, (_, i) => W(`M${x + w / 2 - 5} ${y - 2 + i * 7}H${x - w / 2 + (i === n - 1 ? w * .4 : 5)}`, '#546E7A', 2.4)).join('');
  const fBat = (x, y, k, v = 0) => at(x, y, R(-18, -10, 36, 20, 3, '#fff', 'stroke="#546E7A" stroke-width="3"') + R(18, -4, 4, 8, 1, '#546E7A') + (v ? R(-15, -7, 30 * v, 14, 1, v < .3 ? '#E53935' : '#43A047') : W('M-8 -5L8 5M8 -5L-8 5', '#E53935', 3)), k);
  const phB = (inn, c) => [fPh(0, 17, .25, inn, c), 22];
  /* ডাক্তার ও ফার্মেসি */
  const dTh = (x, y, k, v = .85) => at(x, y, R(-9, -96, 18, 84, 9, '#fff', 'stroke="#607D8B" stroke-width="3"') + C(0, -8, 14, '#fff', 'stroke="#607D8B" stroke-width="3"') + C(0, -8, 9.5, '#E53935') + R(-4, f(-14 - 72 * v), 8, f(72 * v + 6), 4, '#E53935') + W('M13 -84H20M13 -70H18M13 -56H20M13 -42H18M13 -28H20', '#607D8B', 2.4), k);
  const dThI = v => [dTh(0, 16, .33, v), 22];
  const pnB = (x, y, k = 1) => at(x, y, P('M0 -16L4 -6L14 -10L8 -1L17 5L6 6L5 17L-1 8L-10 14L-7 4L-17 1L-7 -4L-12 -13L-3 -7z', '#FF1744', '#fff', 1.4), k);
  const pnZ = (x, y, k = 1, s = 1) => at(x, y, P('M0 -14L8 -14L3 -4H10L-3 14L0 1H-7z', '#FF1744', '#fff', 1), k * 1) + (s ? '' : '');
  const dHv = (x, y, k = 1) => at(x, y, W('M-14 0q-7 -7 0 -13t0 -12M0 -4q-7 -7 0 -13t0 -12M14 0q-7 -7 0 -13t0 -12', '#FF5722', 4), k);
  const dSn = (x, y, k = 1, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">` + W('M4 -4L26 -14M6 2H32M4 8L26 18', '#4FC3F7', 3.4) + [[34, -18], [40, 2], [34, 22], [22, 8], [18, -4]].map(([a2, b]) => C(a2, b, 3.2, '#4FC3F7')).join('') + '</g>';
  const dCo = (x, y, k = 1) => at(x, y, [[8, 0, 7], [22, -8, 9], [24, 9, 8], [40, 0, 11]].map(([a, b, r]) => C(a, b, r, '#CFD8DC', 'stroke="#90A4AE" stroke-width="1.8"')).join(''), k);
  const dFl = (x, y, k = 1, r = -90) => fcF('me', x, y, k, r);
  const fcF = (w, x, y, k, r = 0, d = {}) => `<g transform="translate(${x} ${y}) rotate(${r})">` + hd(w, d, 0, 0, k, 0) + '</g>';
  const bckP = (x, y, k, c = BLUE) => isF() ? at(x, y, P('M-17 -36H17L23 -3H-23z', '#7E57C2') + E(-9, -1, 10, 4, '#4E342E') + E(9, -1, 10, 4, '#4E342E') + W('M-19 -58Q-27 -46 -22 -32M19 -58Q27 -46 22 -32', '#80CBC4', 9.5) + C(-22, -30, 5, SK) + C(22, -30, 5, SK) + R(-22, -68, 44, 40, 12, '#80CBC4') + P('M0 -110C-24 -110 -26 -84 -24 -64Q0 -50 24 -64C26 -84 24 -110 0 -110z', '#00796B') + W('M0 -104V-62', '#00695C', 1.6), k) : at(x, y, R(-17, -34, 15, 32, 4, '#37474F') + R(2, -34, 15, 32, 4, '#37474F') + E(-10, -1, 10, 4, '#4E342E') + E(10, -1, 10, 4, '#4E342E') + R(-22, -68, 44, 40, 12, c) + W('M-19 -58Q-27 -46 -22 -32M19 -58Q27 -46 22 -32', c, 9.5) + C(-22, -30, 5, SK) + C(22, -30, 5, SK) + R(-6, -74, 12, 10, 3, SK) + C(0, -88, 18.5, '#3E2723') + E(-18, -86, 3, 4.6, SK) + E(18, -86, 3, 4.6, SK), k);
  const mouD = (x, y, k, red = '#E57373', hot = 1) => at(x, y, E(0, 0, 46, 50, SK, 'stroke="#C98B5A" stroke-width="2.4"') + E(0, 2, 34, 40, '#7B2D26') + E(0, 0, 27, 30, red) + P('M-27 -22Q0 -34 27 -22L24 -8Q14 -18 5 -14Q4 2 0 2T-5 -14Q-14 -18 -24 -8z', hot ? '#C62828' : '#EF9A9A') + E(0, 30, 23, 13, '#F48FB1') + R(-22, -37, 44, 9, 4, '#fff') + E(0, 0, 0, 0, SK), k);
  const dSp = (x, y, k) => at(x, y, W('M-14 -44V-26Q-14 -10 0 -10T14 -26V-44M0 -10V10Q0 26 14 26T28 14', '#455A64', 4.4) + C(28, 8, 8, '#B0BEC5', 'stroke="#455A64" stroke-width="3"') + C(-14, -46, 3.4, '#263238') + C(14, -46, 3.4, '#263238'), k);
  const dCr = (x, y, k, c = '#E53935') => at(x, y, P('M-5 -15H5V-5H15V5H5V15H-5V5H-15V-5H-5z', c), k);
  const clnC = (...s) => s0('sky', R(0, 0, 240, 138, 0, '#E0F7FA'), R(0, 138, 240, 42, 0, '#90A4AE'), s.join(''));
  const clnB = (x, y, k) => at(x, y, R(-62, -92, 124, 92, 3, '#fff', 'stroke="#80CBC4" stroke-width="3"') + R(-66, -104, 132, 26, 3, '#26A69A') + dCr(-48, -91, .62, '#fff') + dSp(-22, -91, .3) + W('M48 -91H-2', '#fff', 5) + R(-14, -48, 28, 48, 1, '#80DEEA', 'stroke="#546E7A" stroke-width="2.4"') + R(-50, -58, 26, 26, 1, '#B3E5FC', 'stroke="#546E7A" stroke-width="2.4"') + R(24, -58, 26, 26, 1, '#B3E5FC', 'stroke="#546E7A" stroke-width="2.4"') + C(8, -24, 2.4, '#546E7A'), k);
  const exB = (x, y, k, w, d = {}) => bed(x, y, k, Object.assign({ w, c: '#80CBC4', f: '' }, d));
  const chrS = (x, y, k, c = '#26A69A') => at(x, y, R(-24, -62, 6, 62, 2, '#546E7A') + R(-24, -30, 46, 7, 2, c) + R(-25, -64, 8, 32, 3, c) + W('M18 -24V0', '#546E7A', 5), k);
  const tisB = (x, y, k) => at(x, y, P('M-12 -26Q-6 -46 2 -36Q10 -48 12 -26z', '#fff', '#90A4AE', 1.8) + R(-22, -26, 44, 26, 3, '#64B5F6') + E(0, -24, 13, 3.4, '#1565C0'), k);
  const tisI = [tisB(0, 16, .7), 36];
  const stpI2 = [dSp(-3, 6, .5), 36];
  const crsI = [dCr(0, 0, .9), 30];
  const zzR = [zz(-14, 10, .7), 34];
  const cupW = (x, y, k, t = 1) => at(x, y, P('M-18 -44H18L14 0H-14z', '#E1F5FE', '#0288D1', 2.4) + P('M-16 -30H16L13.4 -2H-13.4z', '#4FC3F7') + (t > 0 ? W('M-8 -52q-6 -6 0 -12t0 -10M8 -52q-6 -6 0 -12t0 -10', '#FF7043', 3.4) : t < 0 ? R(-10, -40, 11, 11, 2, '#fff', 'stroke="#0288D1" stroke-width="1.4"') + R(1, -31, 10, 10, 2, '#fff', 'stroke="#0288D1" stroke-width="1.4"') : ''), k);
  const cwI = t => [cupW(0, 18, .5, t), 28];
  const snwI = (x, y, k) => at(x, y, W('M0 -15V15M-13 -7.5L13 7.5M-13 7.5L13 -7.5M-5 -12L0 -8L5 -12M-5 12L0 8L5 12', '#29B6F6', 3.4), k);
  const dPl = (x, y, k, c = '#fff') => at(x, y, C(0, 0, 14, c, 'stroke="#607D8B" stroke-width="2.4"') + W('M-9 0H9', '#90A4AE', 2.4), k);
  const dBl = (x, y, k, n = 8) => at(x, y, R(-36, -22, 72, 44, 5, '#CFD8DC', 'stroke="#78909C" stroke-width="2.4"') + Array.from({ length: 8 }, (_, i) => C(-25 + (i % 4) * 16.7, i < 4 ? -10 : 10, 6.6, i < n ? '#fff' : '#90A4AE', 'stroke="#78909C" stroke-width="1.6"')).join(''), k);
  const dSy = (x, y, k, lab = '') => at(x, y, R(-9, -92, 18, 14, 3, '#fff', 'stroke="#78909C" stroke-width="2.4"') + P('M-8 -78H8V-70Q24 -64 24 -52V-4Q24 0 20 0H-20Q-24 0 -24 -4V-52Q-24 -64 -8 -70z', '#8D3B1E', '#5D2410', 2.4) + R(-19, -46, 38, 32, 2, '#fff') + (lab || dCr(0, -30, .7)), k);
  const dBx = (x, y, k, c = '#42A5F5', lab = '') => at(x, y, R(-34, -44, 68, 44, 3, '#fff', 'stroke="#546E7A" stroke-width="2.4"') + R(-34, -44, 68, 12, 3, c) + (lab || dCr(-18, -16, .62) + W('M26 -22H0M26 -12H8', '#90A4AE', 3.4)), k);
  const dTu = (x, y, k, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">` + P('M-14 -42H14L10 24H-10z', '#fff', '#607D8B', 2.4) + R(-15, -48, 30, 8, 1, '#90A4AE') + R(-7, 24, 14, 13, 2, '#43A047') + dCr(0, -16, .6, '#43A047') + W('M-6 4H6M-5 12H5', '#90A4AE', 2.6) + '</g>';
  const dDr = (x, y, k) => at(x, y, P('M-3 -78H3L5 -66H-5z', '#90A4AE') + R(-9, -68, 18, 16, 3, '#1E88E5') + P('M-16 -52H16V-4Q16 0 12 0H-12Q-16 0 -16 -4z', '#E3F2FD', '#1E88E5', 2.4) + eye(0, -26, .5), k);
  const dBa = (x, y, k, r = -25) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">` + R(-34, -12, 68, 24, 12, '#F4B183', 'stroke="#C98B5A" stroke-width="2"') + R(-12, -12, 24, 24, 1, '#FFE0C2') + [[-23, -4], [-23, 4], [23, -4], [23, 4]].map(([a, b]) => C(a, b, 1.6, '#C98B5A')).join('') + '</g>';
  const dFi = (x, y, k, m = 'cut', d = {}) => at(x, y, R(-22, 20, 44, 40, 5, d.c || '#EC407A') + R(-26, -20, 52, 48, 18, SK, 'stroke="#C98B5A" stroke-width="2"') + R(-12, -84, 24, 74, 12, SK, 'stroke="#C98B5A" stroke-width="2"') + R(-11, -30, 22, 24, 4, SK) + W('M4 -14Q18 -16 22 -4M4 0Q16 -2 21 8', '#C98B5A', 2) + (m === 'cut' ? W('M-7 -58L6 -50', '#D50000', 4) + drp(9, -38, .7).replace('#29B6F6', '#E53935').replace('#0288D1', '#B71C1C') : m === 'oint' ? E(0, -54, 9, 6, '#fff', 'stroke="#90A4AE" stroke-width="1.4"') : m === 'band' ? R(-14, -66, 28, 26, 3, '#fff', 'stroke="#B0BEC5" stroke-width="2"') + W('M-13 -58L13 -52M-13 -49L13 -43', '#CFD8DC', 2.2) : ''), k);
  const dMk = (x, y, k) => at(x, y, W('M-28 -8Q-46 -14 -42 2T-26 10M28 -8Q46 -14 42 2T26 10', '#78909C', 3) + P('M-30 -14Q0 -28 30 -14V8Q22 26 0 26T-30 8z', '#81D4FA', '#0288D1', 2.4) + W('M-28 -4Q0 -14 28 -4M-28 6Q0 -2 28 6', '#0288D1', 2), k);
  const mkF = (x, y, k) => at(x, y, W('M-9 -1L-17 -5M9 -1L17 -5', '#78909C', 1.4) + P('M-11 -3Q0 -7 11 -3V7Q7 14 0 14T-11 7z', '#81D4FA', '#0288D1', 1.4) + W('M-10 2Q0 -2 10 2M-10 7Q0 3 10 7', '#0288D1', 1), k);
  const dSto = (x, y, k, c = '#F48FB1') => at(x, y, P('M-8 -46V-26Q-10 -16 -20 -8Q-34 8 -18 24Q4 40 24 18Q36 0 26 -18Q16 -34 4 -22V-46z', c, '#C2185B', 3) + W('M-20 24Q-32 28 -34 16', '#C2185B', 9) + W('M-20 24Q-32 28 -34 16', c, 4) + W('M-8 4Q4 14 18 2', '#C2185B', 2.4), k);
  const dRx = (x, y, k, inn = '') => at(x, y, R(-30, -76, 60, 76, 2, '#fff', 'stroke="#546E7A" stroke-width="2.4"') + R(-30, -76, 60, 15, 2, '#26A69A') + dCr(-20, -68.5, .36, '#fff') + W('M22 -68H-6', '#fff', 3) + (inn || dPl(-16, -48, .5) + W('M22 -48H-4', '#90A4AE', 3) + dSy(-16, -20, .19) + W('M22 -28H-4', '#90A4AE', 3)) + W('M-20 -9q5 -9 9 0t9 -3t9 1', '#1565C0', 2.4), k);
  const rxI = [dRx(0, 18, .46), 34];
  const mdI = [dBx(0, 13, .56), 44];
  const plI2 = [dPl(0, 0, .85), 32];
  const syI = [dSy(0, 18, .38), 24];
  const phaS = (x, y, k) => at(x, y, R(-64, -84, 128, 84, 2, '#F1F8E9', 'stroke="#43A047" stroke-width="3"') + R(-68, -106, 136, 28, 3, '#2E7D32') + dCr(0, -92, .74, '#fff') + dPl(-34, -92, .5) + dSy(34, -81, .23) + R(-56, -66, 46, 40, 1, '#C8E6C9', 'stroke="#546E7A" stroke-width="2.4"') + dBx(-44, -28, .22) + dSy(-24, -28, .28) + R(8, -62, 40, 62, 1, '#A5D6A7', 'stroke="#546E7A" stroke-width="2.4"') + C(16, -30, 2.6, '#546E7A'), k);
  const phaC = (...s) => roomL(R(12, 12, 216, 86, 2, '#E8F5E9', 'stroke="#81C784" stroke-width="3"') + [40, 70, 98].map(y => R(12, y - 2, 216, 4, 0, '#81C784')).join('') + [0, 1, 2].map(j => [0, 1, 2, 3, 4, 5, 6].map(i => (i + j) % 3 === 0 ? dSy(30 + i * 30, 38 + j * 29, .24) : (i + j) % 3 === 1 ? dBx(30 + i * 30, 38 + j * 29, .3, ['#EF5350', '#42A5F5', '#66BB6A'][(i + 2 * j) % 3]) : dBx(30 + i * 30, 38 + j * 29, .28, '#FFA726', dPl(0, -16, .7))).join('')).join(''), s.join(''));
  const vrB = (x, y, k, c = '#7CB342') => at(x, y, W('M0 -15V15M-15 0H15M-10.5 -10.5L10.5 10.5M-10.5 10.5L10.5 -10.5', c, 4) + C(0, 0, 9.5, c) + C(-3, -2, 1.8, '#fff') + C(3.4, 2, 1.8, '#fff'), k);

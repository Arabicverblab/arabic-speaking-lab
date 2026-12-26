/* ছবি দেখে বলি: পাঠ ১ (الْكِتَابُ)-এর প্রতিটি লাইনের কোডে আঁকা ছবি। ক্যানভাস ২৪০×১৮০ */
(function (G) {
  const SK = '#F7C9A0', SK2 = '#E2A777', HAIR = '#3E2723', WOOD = '#A9713F', WOOD2 = '#8D5A2E';
  const TEAL = '#26A69A', BLUE = '#42A5F5';
  let uid = 0;
  const f = n => +n.toFixed(1);
  const g = (t, s) => `<g transform="${t}">${s}</g>`;
  const at = (x, y, s, k) => g(`translate(${x} ${y})${k ? ` scale(${k})` : ''}`, s);

  /* ---------- পটভূমি ---------- */
  const BG = { blue: ['#E3F2FD', '#BBDEFB', '#90CAF9'], yel: ['#FFF8E1', '#FFECB3', '#E2B77C'], mint: ['#E0F7F1', '#B9ECDD', '#7FD1B9'], pink: ['#FCE9F1', '#F8CFE0', '#EDA4C3'], lil: ['#F0E9FA', '#DCCDF3', '#B89FE0'], pch: ['#FFF0E3', '#FFD9BA', '#E8A877'], sky: ['#D8F1FF', '#A9DDFB', '#9CCC65'] };
  function wrap(c, inner, floor) {
    const id = 'b' + (++uid), [a, b, fl] = BG[c];
    return `<svg class="pic" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="240" height="180" fill="url(#${id})"/>${floor === 0 ? '' : `<rect y="${floor || 150}" width="240" height="${180 - (floor || 150)}" fill="${fl}"/>`}${inner}</svg>`;
  }
  const shadow = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="5" fill="#000" opacity=".12"/>`;

  /* ---------- মানুষ ---------- পা (x,y)-তে; হাত L,R = [x,y] বিশ্ব-স্থানাঙ্ক */
  function person(o) {
    const k = o.k || 1, x = o.x, y = o.y, sh = o.shirt || BLUE, girl = o.girl, look = o.look || [0, 0], sit = o.sit;
    const L = (px, py) => [f((px - x) / k), f((py - y) / k)];
    const hy = -84 + (sit ? 0 : 0);
    let b = '', a = '';
    if (sit) { const d = sit; // পাশ ফিরে বসা: d = 1 ডানে, -1 বামে
      b += `<path d="M0 -30H${22 * d}V-4" stroke="${girl ? '#7E57C2' : '#37474F'}" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="${25 * d}" cy="0" rx="9" ry="4.5" fill="#4E342E"/>`;
    } else if (girl) b += `<path d="M-15 -34L-19 -5H19L15 -34z" fill="#7E57C2"/><ellipse cx="-7" cy="-2" rx="7" ry="3.6" fill="#4E342E"/><ellipse cx="7" cy="-2" rx="7" ry="3.6" fill="#4E342E"/>`;
    else b += `<path d="M-7 -30V-4M7 -30V-4" stroke="#37474F" stroke-width="10"/><ellipse cx="-8" cy="-1" rx="8" ry="4" fill="#4E342E"/><ellipse cx="8" cy="-1" rx="8" ry="4" fill="#4E342E"/>`;
    b += `<path d="M-19 -26C-19 -54 -13 -64 0 -64S19 -54 19 -26z" fill="${sh}"/>`;
    b += `<rect x="-5" y="-70" width="10" height="9" fill="${SK2}"/>`;
    const lx = look[0] * 2.4, ly = look[1] * 1.8, fx = look[0] * 2;
    if (girl) {
      b += `<path d="M-21 -82C-21 -100 -12 -106 0 -106S21 -100 21 -82C21 -68 17 -60 14 -56Q0 -48 -14 -56C-17 -60 -21 -68 -21 -82z" fill="${girl}"/><ellipse cx="${fx}" cy="${hy + 1}" rx="14.5" ry="16" fill="${SK}"/>`;
    } else {
      b += `<ellipse cx="-17.5" cy="${hy + 2}" rx="3.2" ry="4.6" fill="${SK}"/><ellipse cx="17.5" cy="${hy + 2}" rx="3.2" ry="4.6" fill="${SK}"/><ellipse cx="0" cy="${hy}" rx="18" ry="18.8" fill="${SK}"/>`;
      b += `<path d="M-18.4 ${hy + 1}A18.4 20 0 0 1 18.4 ${hy + 1}Q16.2 ${hy - 9} 6.3 ${hy - 11}Q-3.6 ${hy - 6} -13.5 ${hy - 9}Q-17 ${hy - 5.5} -18.4 ${hy + 1}z" fill="${o.hair || HAIR}"/>`;
    }
    const ex = 6.4, ey = hy + (girl ? 1 : 0);
    for (const s of [-1, 1]) { b += `<circle cx="${s * ex + lx}" cy="${ey + ly}" r="${o.wow ? 3.1 : 2.5}" fill="#3E2723"/><circle cx="${s * ex + lx + .9}" cy="${ey + ly - 1}" r=".9" fill="#fff"/><circle cx="${s * 9.6 + fx}" cy="${ey + 6}" r="2.8" fill="#FF7B7B" opacity=".42"/>`; }
    if (o.wow) b += `<ellipse cx="${fx}" cy="${ey + 9.4}" rx="3" ry="3.8" fill="#A0453A"/>`;
    else if (o.talk) b += `<path d="M${-5 + fx} ${ey + 7}h10q-1 6.5 -5 6.5t-5 -6.5z" fill="#A0453A"/>`;
    else b += `<path d="M${-5 + fx} ${ey + 7.6}q5 4.8 10 0" stroke="#A0453A" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const arm = (sx, h) => { const [hx, hy2] = h, mx = (sx + hx) / 2 + (Math.sign(sx) * 4), my = (-56 + hy2) / 2 + 7; return `<path d="M${sx} -56Q${f(mx)} ${f(my)} ${hx} ${hy2}" stroke="${o.sleeve || sh}" stroke-width="9.5" fill="none" stroke-linecap="round"/><circle cx="${hx}" cy="${hy2}" r="5.4" fill="${SK}"/>`; };
    const down = s => [s * 20, -30];
    const la = arm(-13, o.L ? L(...o.L) : down(-1)), ra = arm(13, o.R ? L(...o.R) : down(1));
    if (o.armsBack) b = la + ra + b; else a = la + ra;
    const T = `translate(${x} ${y}) scale(${k})`;
    return { b: g(T, b), a: a ? g(T, a) : '' };
  }
  const AH = o => person(Object.assign({ shirt: TEAL }, o));
  /* «আমি»: ছেলে বা মেয়ে */
  const ME = o => person(Object.assign({ shirt: BLUE }, G.PIC && G.PIC.me === 'g' ? { shirt: '#CE93D8', girl: '#AB47BC' } : {}, o));
  const YU = o => person(Object.assign({ shirt: BLUE }, o));

  /* ---------- জিনিস ---------- */
  /* বন্ধ বই, সামনে মলাট; বাঁধাই ডানে */
  function book(x, y, w, h, c, o = {}) {
    const d = o.dark || 'rgba(0,0,0,.18)';
    return `<g transform="translate(${x} ${y})${o.rot ? ` rotate(${o.rot})` : ''}"><rect x="${-w / 2 - 3}" y="${-h / 2 + 3}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="#cfd8dc" stroke-width="1"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="3.5" fill="${c}"/><rect x="${w / 2 - w * .13}" y="${-h / 2}" width="${w * .13}" height="${h}" rx="2" fill="${d}"/>${o.in || ''}</g>`;
  }
  const lines = (x, y, w, n, gap, o = {}) => { let s = ''; for (let i = 0; i < n; i++) { const hl = o.hl === i, ww = i === n - 1 && !hl ? w * .6 : w; if (hl) s += `<rect class="glow" x="${x - 4}" y="${y + i * gap - gap * .42}" width="${w + 8}" height="${gap * .84}" rx="3" fill="#FFD54F"/>`; let px = x + w, step = 0; const seg = [.26, .16, .3, .2]; while (px > x + w - ww + 2) { const l = Math.min(w * seg[(step + i) % 4], px - (x + w - ww)); s += `<path d="M${f(px)} ${f(y + i * gap)}h${f(-l)}" stroke="${hl ? '#4E342E' : (o.c || '#B0BEC5')}" stroke-width="${o.sw || 3}" stroke-linecap="round"/>`; px -= l + (o.sw || 3) * 2; step++; } } return s; };
  /* খোলা বই: ডান পাতা আগে */
  function open(x, y, k, o = {}) {
    const pg = o.pg || '#fff';
    let s = `<path d="M0 6C-18 -4 -48 -4 -66 4V74C-48 66 -18 66 0 76C18 66 48 66 66 74V4C48 -4 18 -4 0 6z" transform="translate(0 4)" fill="${o.c || '#E57373'}"/>`;
    s += `<path d="M0 4C-18 -6 -46 -6 -62 1V68C-46 61 -18 61 0 71z" fill="${o.lhl ? '#FFF3C4' : pg}" stroke="#d6dde0"/><path d="M0 4C18 -6 46 -6 62 1V68C46 61 18 61 0 71z" fill="${o.rhl ? '#FFE082' : pg}" stroke="${o.rhl ? '#FB8C00' : '#d6dde0'}" stroke-width="${o.rhl ? 3 : 1}" ${o.rhl ? 'class="glowp"' : ''}/>`;
    s += o.r != null ? o.r : lines(10, 13, 42, 6, 8.6, { hl: o.hl });
    s += o.l != null ? o.l : lines(-52, 13, 42, 6, 8.6);
    s += `<path d="M0 4V71" stroke="#b0bec5" stroke-width="1.4"/>`;
    return `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
  }
  const scenery = (x, y, w, h) => { const id = 'c' + (++uid); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/></clipPath></defs><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#81D4FA"/><circle cx="${x + w * .76}" cy="${y + h * .27}" r="${h * .15}" fill="#FFD54F"/><path d="M${x} ${y + h}V${y + h * .7}L${x + w * .3} ${y + h * .36}L${x + w * .55} ${y + h * .72}L${x + w * .74} ${y + h * .5}L${x + w} ${y + h * .74}V${y + h}z" fill="#66BB6A"/><path d="M${x} ${y + h * .84}h${w}v${h * .2}h${-w}z" fill="#388E3C"/></g>`; };
  const pictureOn = (x, y, w, h, glow) => `${glow ? `<rect class="glow" x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="6" fill="#FFD54F"/>` : ''}<rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${h + 4}" rx="4" fill="#fff" stroke="#FB8C00" stroke-width="1.6"/>${scenery(x, y, w, h)}`;
  const star = (x, y, r, c) => { let p = ''; for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .45 : r, t = -Math.PI / 2 + i * Math.PI / 5; p += `${i ? 'L' : 'M'}${f(x + q * Math.cos(t))} ${f(y + q * Math.sin(t))}`; } return `<path class="tw" d="${p}z" fill="${c || '#FFD54F'}"/>`; };
  const moon = (x, y, r) => `<path d="M${x} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + r * .25}A${r * .8} ${r * .8} 0 0 1 ${x} ${y - r}z" fill="#FFE082"/>`;
  const heart = (x, y, r, c) => `<path class="tw" d="M${x} ${y + r}C${x - r * 1.8} ${y - r * .3} ${x - r * .9} ${y - r * 1.4} ${x} ${y - r * .4}C${x + r * .9} ${y - r * 1.4} ${x + r * 1.8} ${y - r * .3} ${x} ${y + r}z" fill="${c || '#EF5350'}"/>`;
  /* গল্পের বই: রাতের আকাশ, নৌকা */
  const boat = (x, y, k) => at(x, y, `<path d="M-16 0H16L10 9H-10z" fill="#FF8A65"/><path d="M0 -2V-22L13 -4z" fill="#fff"/><path d="M-2 -2V-17L-11 -4z" fill="#FFCC80"/><path d="M-20 11q5 -5 10 0t10 0t10 0t10 0" stroke="#4FC3F7" stroke-width="3" fill="none"/>`, k);
  const storyIn = (w, h) => `${moon(-w * .12, -h * .24, w * .13)}${star(-w * .32, -h * .1, w * .07)}${star(w * .2, -h * .34, w * .06)}${boat(-w * .06, h * .2, w / 62)}`;
  const story = (x, y, w, h, o = {}) => book(x, y, w, h, '#3949AB', Object.assign({ in: storyIn(w, h) }, o));
  /* অভিধান: মোটা, অক্ষরের ট্যাব */
  const dict = (x, y, w, h, o = {}) => { const t = h * .2; let tabs = ''; ['#EF5350', '#FFB300', '#66BB6A', '#29B6F6'].forEach((c, i) => { tabs += `<rect x="${-w / 2 - t * .95}" y="${-h / 2 + 5 + i * (h - 8) / 4}" width="${t}" height="${(h - 14) / 4}" rx="2" fill="${c}"/>`; });
    return `<g transform="translate(${x} ${y})${o.rot ? ` rotate(${o.rot})` : ''}"><path d="M${-w / 2} ${h / 2}l${-t * .5} ${t * .55}h${w}l${t * .5} ${-t * .55}z" fill="#fff" stroke="#b0bec5"/><path d="M${-w / 2} ${h / 2 + t * .18}h${w}M${-w / 2 - t * .2} ${h / 2 + t * .36}h${w}" stroke="#cfd8dc"/>${tabs}<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="3" fill="#8E2F3C"/><rect x="${w / 2 - w * .16}" y="${-h / 2}" width="${w * .16}" height="${h}" rx="2" fill="#6b1f2b"/><rect x="${-w * .42}" y="${-h * .3}" width="${w * .72}" height="${h * .4}" rx="3" fill="#FFE9B8"/><text x="${-w * .06}" y="${-h * .05}" font-size="${h * .165}" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" font-weight="700" fill="#6b1f2b" direction="rtl">أ ب ت</text><path d="M${-w * .3} ${h * .27}h${w * .5}" stroke="#FFD54F" stroke-width="${h * .04}"/></g>`; };
  /* ম্যাগাজিন: পাতলা, চকচকে ছবি, বারকোড */
  const mag = (x, y, w, h, o = {}) => `<g transform="translate(${x} ${y})${o.rot ? ` rotate(${o.rot})` : ''}"><path d="M${-w / 2 - 2} ${-h / 2 + 3}h${w}v${h}q${-w / 2} -5 ${-w} 0z" fill="#fff" stroke="#cfd8dc"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="1.5" fill="#fff" stroke="#EC407A" stroke-width="1.5"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h * .17}" fill="#EC407A"/><path d="M${-w * .4} ${-h * .415}h${w * .5}" stroke="#fff" stroke-width="${h * .06}"/>${carPic(-w * .44, -h * .29, w * .88, h * .46)}<path d="M${w * .4} ${h * .26}h${-w * .42}M${w * .4} ${h * .36}h${-w * .3}" stroke="#7E57C2" stroke-width="${h * .045}" stroke-linecap="round"/><path d="M${-w * .38} ${h * .25}v${h * .17}M${-w * .33} ${h * .25}v${h * .17}M${-w * .26} ${h * .25}v${h * .17}M${-w * .22} ${h * .25}v${h * .17}" stroke="#263238" stroke-width="${w * .028}"/><circle cx="${-w * .3}" cy="${-h * .2}" r="${w * .13}" fill="#FFEB3B"/></g>`;
  const carPic = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#80DEEA"/><rect x="${x}" y="${y + h * .72}" width="${w}" height="${h * .28}" fill="#78909C"/><path d="M${x + w * .2} ${y + h * .74}v${-h * .2}h${w * .12}l${w * .1} ${-h * .2}h${w * .24}l${w * .1} ${h * .2}h${w * .1}v${h * .2}z" fill="#E53935"/><circle cx="${x + w * .34}" cy="${y + h * .76}" r="${h * .09}" fill="#263238"/><circle cx="${x + w * .7}" cy="${y + h * .76}" r="${h * .09}" fill="#263238"/>`;

  const table = (x, y, w, h) => `<path d="M${x + 8} ${y + 6}V${y + h}M${x + w - 8} ${y + 6}V${y + h}" stroke="${WOOD2}" stroke-width="8"/><rect x="${x}" y="${y}" width="${w}" height="9" rx="3" fill="${WOOD}"/>`;
  /* পাশ থেকে চেয়ার; d = 1 হলে সামনের দিক ডানে */
  const chair = (x, y, k, d = 1, c) => `<g transform="translate(${x} ${y}) scale(${k * d} ${k})"><path d="M-19 -72V0M19 -24V0" stroke="${c || WOOD2}" stroke-width="7" stroke-linecap="round"/><rect x="-23" y="-30" width="46" height="9" rx="3" fill="${c ? c : WOOD}"/><rect x="-23" y="-74" width="9" height="34" rx="3" fill="${c || WOOD}"/></g>`;
  const SP = ['#EF5350', '#FFB300', '#66BB6A', '#29B6F6', '#AB47BC', '#FF8A65', '#26A69A', '#EC407A'];
  /* দেয়ালের তাক */
  function shelf(x, y, w, o = {}) {
    const H = o.h || 34, n = Math.floor((w - 12) / 11); let s = '';
    for (let i = 0; i < n; i++) { if (o.gap && i >= o.gap[0] && i < o.gap[1]) continue; const hh = H - (i * 7 % 9); s += `<rect x="${x + 6 + i * 11}" y="${y - hh}" width="9.4" height="${hh}" rx="1.6" fill="${SP[(i + (o.seed || 0)) % 8]}"/><path d="M${x + 8 + i * 11} ${y - hh + 6}h5.4" stroke="#fff" stroke-width="1.6" opacity=".8"/>`; }
    if (o.glow) s += `<rect class="glow" x="${x - 5}" y="${y - 5}" width="${w + 10}" height="18" rx="6" fill="#FFD54F"/>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="8" rx="2" fill="${WOOD}"/><path d="M${x + 14} ${y + 8}v10l10 -10M${x + w - 14} ${y + 8}v10l-10 -10" stroke="${WOOD2}" stroke-width="3.4" fill="none"/>`;
    return s;
  }
  const slotX = (x, i) => x + 6 + i * 11;

  /* ---------- চিহ্ন ---------- */
  function arrow(x1, y1, x2, y2, bend = 0, c = '#E53935') {
    const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend, t = Math.atan2(y2 - my, x2 - mx), r = 11;
    const p = a => `${f(x2 - r * Math.cos(t + a))} ${f(y2 - r * Math.sin(t + a))}`;
    return `<g class="arr"><path d="M${x1} ${y1}Q${f(mx)} ${f(my)} ${f(x2 - 5 * Math.cos(t))} ${f(y2 - 5 * Math.sin(t))}" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${x1} ${y1}Q${f(mx)} ${f(my)} ${f(x2 - 5 * Math.cos(t))} ${f(y2 - 5 * Math.sin(t))}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x2} ${y2}L${p(.55)}L${p(-.55)}z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/></g>`;
  }
  const gaze = (x1, y1, x2, y2) => `<path class="gaze" d="M${x1} ${y1}L${x2} ${y2}" stroke="#7E57C2" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>`;
  const qm = (x, y, s, c) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="${c || '#E53935'}">؟</text>`;
  const ok = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#43A047" stroke="#fff" stroke-width="2"/><path d="M${x - r * .45} ${y}l${r * .32} ${r * .36}l${r * .58} ${-r * .7}" stroke="#fff" stroke-width="${r * .24}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const no = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E53935" stroke="#fff" stroke-width="2"/><path d="M${x - r * .38} ${y - r * .38}l${r * .76} ${r * .76}M${x + r * .38} ${y - r * .38}l${-r * .76} ${r * .76}" stroke="#fff" stroke-width="${r * .24}" stroke-linecap="round"/>`;
  /* নিষেধের গোল দাগ */
  const ban = (x, y, r) => `<g class="ban"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="11"/><path d="M${x - r * .7} ${y - r * .7}L${x + r * .7} ${y + r * .7}" stroke="#fff" stroke-width="11"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#E53935" stroke-width="6.4"/><path d="M${x - r * .7} ${y - r * .7}L${x + r * .7} ${y + r * .7}" stroke="#E53935" stroke-width="6.4"/></g>`;
  const bub = (x, y, w, h, tx, ty, inr) => { const cx = x + w / 2, bx = Math.max(x + 22, Math.min(x + w - 22, tx)); return `<path d="M${bx - 7} ${y + h - 2}L${tx} ${ty}L${bx + 7} ${y + h - 2}z" fill="#fff" stroke="#546E7A" stroke-width="2" stroke-linejoin="round"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(16, h / 2)}" fill="#fff" stroke="#546E7A" stroke-width="2"/><path d="M${bx - 5} ${y + h - .6}h10" stroke="#fff" stroke-width="3.4"/>${at(cx, y + h / 2, inr)}`; };
  const lens = (x, y, r, inr) => `<path d="M${x + r * .7} ${y + r * .7}l${r * .7} ${r * .7}" stroke="#5D4037" stroke-width="8" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r}" fill="${inr ? '#fff' : 'rgba(225,245,254,.42)'}" stroke="#455A64" stroke-width="5"/>${inr}`;
  const pen = (x, y, k, rot) => `<g transform="translate(${x} ${y}) scale(${k}) rotate(${rot || 0})"><path d="M0 0L5 -9V-40H-5V-9z" fill="#FFB300"/><path d="M0 0L5 -9H-5z" fill="#FFE0B2"/><path d="M0 0l2 -3.6h-4z" fill="#263238"/><rect x="-5" y="-45" width="10" height="7" rx="2" fill="#EF9A9A"/></g>`;
  /* সপ্তাহের পাতা: n টি টিক */
  const cal = (x, y, k, n) => { let s = `<rect x="-34" y="-28" width="68" height="58" rx="6" fill="#fff" stroke="#546E7A" stroke-width="2.4"/><path d="M-34 -22a6 6 0 0 1 6 -6h56a6 6 0 0 1 6 6v8h-68z" fill="#EF5350"/><path d="M-18 -34v11M18 -34v11" stroke="#546E7A" stroke-width="4" stroke-linecap="round"/>`; const pos = [[24, 0], [8, 0], [-8, 0], [-24, 0], [16, 17], [0, 17], [-16, 17]]; pos.forEach(([a, b], i) => { s += `<rect x="${a - 6.4}" y="${b - 7}" width="12.8" height="12.8" rx="3" fill="${i < n ? '#C8E6C9' : '#ECEFF1'}"/>`; if (i < n) s += `<path d="M${a - 3.4} ${b - .6}l2.6 3l4.6 -5.6" stroke="#2E7D32" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }); return at(x, y, s, k); };
  const face = (x, y, r, smile) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFD54F" stroke="#F9A825"/><circle cx="${x - r * .35}" cy="${y - r * .2}" r="${r * .13}" fill="#4E342E"/><circle cx="${x + r * .35}" cy="${y - r * .2}" r="${r * .13}" fill="#4E342E"/><path d="M${x - r * .45} ${y + r * (smile ? .25 : .5)}q${r * .45} ${smile ? r * .55 : -r * .45} ${r * .9} 0" stroke="#4E342E" stroke-width="${r * .15}" fill="none" stroke-linecap="round"/>`;
  const bulb = (x, y, k) => at(x, y, `<path class="tw" d="M-22 -6h-7M22 -6h7M-15 -22l-5 -5M15 -22l5 -5M0 -28v-7" stroke="#FBC02D" stroke-width="3" stroke-linecap="round"/><path d="M-13 -7a13 13 0 1 1 26 0c0 7 -6 9 -6 15h-14c0 -6 -6 -8 -6 -15z" fill="#FFF176" stroke="#F9A825" stroke-width="2"/><rect x="-7" y="9" width="14" height="7" rx="2" fill="#90A4AE"/>`, k);
  const wave = (x, y, k) => at(x, y, `<path d="M-9 6V-9M-3 4V-14M3 4V-13M9 6V-8" stroke="${SK}" stroke-width="5.4" stroke-linecap="round"/><path d="M-12 2h24v7a9 9 0 0 1 -9 9h-6a9 9 0 0 1 -9 -9z" fill="${SK}"/><path d="M12 8l7 -7" stroke="${SK}" stroke-width="5.4" stroke-linecap="round"/><path d="M-19 -8q-4 6 0 12M22 -14q5 3 5 9" stroke="#FB8C00" stroke-width="2.6" fill="none" stroke-linecap="round"/>`, k);
  /* আঙুল দিয়ে দেখানো হাত (ইশারা) */
  const point = (x, y, k, rot) => `<g class="pt" transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${k})"><path d="M0 0h26" stroke="${SK2}" stroke-width="11" stroke-linecap="round"/><path d="M0 0h26" stroke="${SK}" stroke-width="9" stroke-linecap="round"/><rect x="22" y="-9" width="24" height="25" rx="9" fill="${SK}" stroke="${SK2}"/><path d="M26 4h10M26 10h9" stroke="${SK2}" stroke-width="1.6" stroke-linecap="round"/><rect x="42" y="-9" width="18" height="24" rx="4" fill="${BLUE}"/></g>`;
  const thumb = (x, y, k) => at(x, y, `<path d="M-6 -2c4 -4 5 -9 5 -15a5 5 0 0 1 9 2c0 5 -2 9 -2 11h9a4.6 4.6 0 0 1 3 8a4.6 4.6 0 0 1 -2 7a4.4 4.4 0 0 1 -3 6c-7 2 -13 1 -19 -2z" fill="${SK}" stroke="${SK2}"/><rect x="-16" y="-3" width="10" height="20" rx="3" fill="${BLUE}"/>`, k);
  const lamp = `<path d="M0 0" />`;
  const door = (x, y) => `<rect x="${x}" y="${y - 96}" width="46" height="96" rx="3" fill="#8D6E63"/><rect x="${x + 6}" y="${y - 88}" width="34" height="36" rx="2" fill="#A1887F"/><rect x="${x + 6}" y="${y - 44}" width="34" height="36" rx="2" fill="#A1887F"/><circle cx="${x + 39}" cy="${y - 48}" r="3" fill="#FFD54F"/>`;
  const win = (x, y) => `<rect x="${x}" y="${y}" width="46" height="40" rx="4" fill="#B3E5FC" stroke="#fff" stroke-width="5"/><path d="M${x + 23} ${y}v40M${x} ${y + 20}h46" stroke="#fff" stroke-width="3.4"/>`;
  const mini = { book: k => at(0, 0, book(0, 0, 26, 32, '#26A69A'), k), open: k => at(0, -12 * (k || 1), open(0, 0, .34), k), dict: k => dict(2, -1, 22, 26), mag: () => mag(0, 0, 22, 29), pic: () => pictureOn(-16, -11, 32, 22), story: () => story(0, 0, 24, 30) };

  /* ---------- দৃশ্য ---------- */
  const COV = '#26A69A';
  const S = {
    /* ক. চিনি */
    k0: () => wrap('blue', shadow(120, 158, 52) + book(120, 92, 86, 112, COV, { in: `<rect x="-30" y="-38" width="46" height="18" rx="4" fill="#fff" opacity=".9"/><path d="M-24 -29h34" stroke="${COV}" stroke-width="4" stroke-linecap="round"/><circle cx="-7" cy="12" r="15" fill="#fff" opacity=".9"/><path d="M-7 3l2.6 6 6.4 .6 -4.8 4.4 1.4 6.4 -5.6 -3.4 -5.6 3.4 1.4 -6.4 -4.8 -4.4 6.4 -.6z" fill="#FFB300"/>` }), 0),
    k1: () => wrap('pch', shadow(112, 160, 74) + `<path d="M118 40L46 34V146L118 152z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/><path d="M118 44L50 38M118 148L50 142" stroke="#eceff1" stroke-width="2"/>` + lines(58, 58, 50, 7, 11.5, { c: '#CFD8DC' }) + `<path class="glowp" d="M118 40L190 22V134L118 152z" fill="#FF7043" stroke="#FFD54F" stroke-width="6" stroke-linejoin="round"/><path d="M132 60L176 50V66L132 76z" fill="#fff" opacity=".85"/><path d="M154 82l3 9 9 -1 -7 7 3 9 -8 -4 -8 6 2 -10 -7 -5 9 -2z" fill="#FFE082"/>` + arrow(224, 40, 196, 62, .15), 0),
    k2: () => wrap('mint', shadow(112, 166, 54) + book(112, 92, 104, 134, '#90A4AE', { in: `<rect class="glow" x="-46" y="-52" width="82" height="36" rx="8" fill="#FFD54F"/><rect x="-42" y="-48" width="74" height="28" rx="5" fill="#fff"/><text x="-5" y="-27" font-size="23" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="#C62828" direction="rtl">الْعَرَبِيَّةُ</text><circle cx="-6" cy="18" r="18" fill="#B0BEC5"/><path d="M-26 52h40" stroke="#B0BEC5" stroke-width="5" stroke-linecap="round"/>` }) + arrow(216, 90, 156, 62, .2), 0),
    k3: () => wrap('lil', shadow(120, 162, 84) + `<g transform="translate(5 0)"><path d="M203 45h14a4 4 0 0 1 4 4v18a4 4 0 0 1 -4 4h-14z" fill="#FB8C00"/><path d="M203 75h11a4 4 0 0 1 4 4v16a4 4 0 0 1 -4 4h-11zM203 103h11a4 4 0 0 1 4 4v16a4 4 0 0 1 -4 4h-11z" fill="#CFD8DC"/><g font-family="Amiri,'Noto Naskh Arabic',serif" font-weight="700" font-size="17" fill="#fff" text-anchor="middle"><text x="211" y="64">١</text><text x="210" y="93" fill="#78909C">٢</text><text x="210" y="121" fill="#78909C">٣</text></g></g>` + open(120, 44, 1.34, { c: '#7E57C2', rhl: 1, r: `<circle cx="32" cy="15" r="11" fill="#FB8C00"/><text x="32" y="21" font-size="18" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="#fff">١</text>` + lines(13, 34, 38, 3, 8.6, { c: '#8D6E63' }), l: lines(-52, 13, 42, 6, 8.6, { c: '#ECEFF1' }) }) + arrow(168, 18, 164, 44, 0), 0),
    k4: () => wrap('yel', `<rect x="46" y="14" width="148" height="152" rx="6" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>` + lines(62, 36, 116, 6, 22, { hl: 2, sw: 6 }) + arrow(226, 104, 190, 84, .2), 0),
    k5: () => { const p = person({ x: 48, y: 168, k: .82, shirt: '#8D6E63', hair: '#5D4037', R: [80, 116], L: [30, 124], look: [.6, .4] }); return wrap('mint', p.b + `<g>` + book(162, 88, 96, 126, '#90A4AE', { in: `<rect x="-38" y="-48" width="64" height="22" rx="5" fill="#B0BEC5"/><circle cx="-6" cy="-2" r="16" fill="#B0BEC5"/><rect class="glow" x="-41" y="27" width="72" height="31" rx="8" fill="#FFD54F"/><rect x="-37" y="31" width="64" height="23" rx="5" fill="#fff"/><text x="-5" y="49" font-size="20" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="#C62828" direction="rtl">عُمَرُ</text>` }) + `</g>` + pen(88, 124, .8, 28) + p.a + arrow(84, 142, 116, 134, -.1), 0); },
    k6: () => wrap('pch', shadow(116, 160, 66) + dict(118, 82, 92, 118) + lens(196, 118, 20, `<text x="196" y="126" font-size="24" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="#8E2F3C">ب</text>`), 0),
    k7: () => wrap('blue', shelf(34, 104, 172, { h: 46, gap: [3, 11], glow: 1 }) + arrow(120, 160, 120, 124, 0) + arrow(120, 46, 120, 92, 0), 0),
    k8: () => wrap('mint', shadow(120, 162, 48) + chair(120, 160, 1.75)),
    k9: () => wrap('pink', shadow(120, 156, 84) + open(120, 40, 1.42, { c: '#EC407A', rhl: 1, r: lines(10, 13, 42, 5, 8.6, { c: '#8D6E63' }) + `<text x="31" y="62" font-size="9" text-anchor="middle" font-family="Amiri,serif" fill="#8D6E63">٥</text>`, l: lines(-52, 13, 42, 6, 8.6, { c: '#ECEFF1' }) }) + arrow(196, 14, 172, 36, -.2), 0),
    k10: () => wrap('yel', `<rect x="24" y="16" width="192" height="148" rx="6" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>` + lines(40, 38, 160, 5, 27, { sw: 7, c: '#CFD8DC' }) + lens(112, 84, 42, `<rect class="glow" x="80" y="66" width="64" height="38" rx="8" fill="#FFE082"/><text x="112" y="95" font-size="32" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="#C62828" direction="rtl">قَلَمٌ</text>`), 0),
    k11: () => wrap('lil', shadow(120, 158, 84) + open(120, 40, 1.42, { c: '#5C6BC0', r: lines(10, 13, 42, 6, 8.6, { c: '#ECEFF1' }), l: pictureOn(-54, 10, 46, 42, 1) }) + arrow(24, 24, 52, 48, -.2), 0),
    k12: () => wrap('lil', `<rect width="240" height="180" fill="#283593"/>` + star(40, 34, 7) + star(196, 28, 8) + star(212, 74, 6) + star(28, 82, 5) + star(84, 22, 5) + moon(154, 40, 17) + shadow(120, 170, 70) + open(120, 104, .98, { c: '#FFB300', pg: '#FFF8E1' }) + `<path d="M66 104Q120 78 174 104Q150 112 120 116Q90 112 66 104z" fill="#4FC3F7"/>` + boat(116, 92, 1.7) , 0),
    k13: () => wrap('mint', shadow(120, 166, 50) + mag(120, 90, 102, 136, { rot: -5 }), 0),
    k14: () => wrap('yel', shadow(120, 160, 88) + table(32, 72, 176, 88)),

    /* খ. করি ও বলি */
    d0: () => { const p = ME({ x: 60, y: 166, k: 1.05, look: [1, -.8] }); return wrap('blue', shelf(120, 72, 106, { h: 38 }) + p.b + p.a + gaze(88, 74, 118, 60) + eye(106, 44)); },
    d1: () => { const p = ME({ x: 62, y: 166, k: 1.05, look: [1, -.4], R: [128, 84] }); return wrap('blue', shelf(128, 100, 100, { h: 42, gap: [0, 2] }) + p.b + book(128, 78, 22, 40, '#E53935', { rot: -8 }) + p.a + arrow(150, 44, 98, 46, .22)); },
    d2: () => { const p = ME({ x: 120, y: 204, k: 1.5, L: [88, 146], R: [152, 146] }); return wrap('mint', p.b + book(120, 144, 58, 70, '#E53935', { in: '<rect x="-20" y="-26" width="32" height="12" rx="3" fill="#fff" opacity=".9"/><circle cx="-4" cy="8" r="10" fill="#FFCDD2"/>' }) + p.a, 0); },
    d3: () => { const p = ME({ x: 104, y: 164, k: 1.12, sit: 1, look: [.4, 0], L: [112, 128], R: [130, 130] }); return wrap('yel', chair(104, 166, 1.2) + p.b + p.a + arrow(176, 72, 176, 124, 0)); },
    d4: () => { const p = ME({ x: 60, y: 166, k: 1.05, look: [.9, .6], R: [128, 92], L: [100, 98] }); return wrap('pink', table(116, 116, 112, 50) + p.b + `<g transform="translate(146 92)"><path d="M-28 4L24 -4L34 4L-18 13z" fill="#E53935"/><path d="M-18 13L34 4V9L-18 18z" fill="#fff" stroke="#cfd8dc"/><path d="M-28 4L-18 13V18L-28 9z" fill="#B71C1C"/></g>` + p.a + arrow(196, 62, 184, 108, .1)); },
    d5: () => { const p = ME({ x: 54, y: 168, k: 1.05, talk: 1, look: [1, .3], R: [118, 116], L: [96, 134] }); return wrap('mint', p.b + book(158, 118, 84, 104, '#E53935', { in: `<rect class="glow" x="-37" y="-41" width="64" height="30" rx="7" fill="#FFD54F"/><rect x="-33" y="-37" width="56" height="22" rx="4" fill="#fff"/><text x="-5" y="-20" font-size="17.5" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="#C62828" direction="rtl">الْعَرَبِيَّةُ</text><circle cx="-5" cy="18" r="15" fill="#EF9A9A"/>` }) + p.a + bub(82, 10, 78, 34, 82, 62, `<text x="0" y="8" font-size="21" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="#C62828" direction="rtl">الْعَرَبِيَّةُ</text>`)); },
    d6: () => wrap('pch', shadow(120, 160, 72) + `<path d="M176 40L92 40V150L176 150z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>` + lines(104, 58, 62, 7, 12) + `<path d="M176 40L118 22L118 134L176 150z" fill="#E53935" stroke="#B71C1C" stroke-width="2" stroke-linejoin="round" opacity=".96"/><path d="M164 56L132 46V62L164 72z" fill="#fff" opacity=".9"/><rect x="172" y="38" width="9" height="114" rx="3" fill="#B71C1C"/>` + bigHand(112, 98) + arrow(96, 30, 170, 16, .28), 0),
    d7: () => wrap('blue', open(120, 40, 1.5, { c: '#E53935', hl: 0 }) + bigHand(142, 82, 1) + bub(18, 6, 74, 30, 40, 46, `<circle cx="20" cy="0" r="10" fill="#FB8C00"/><text x="20" y="6" font-size="17" font-weight="700" text-anchor="middle" font-family="Amiri,serif" fill="#fff">١</text><path d="M4 0h-30" stroke="#4E342E" stroke-width="4" stroke-dasharray="11 5" stroke-linecap="round"/>`), 0),
    d8: () => { const p = ME({ x: 48, y: 168, k: 1.0, look: [1, .5] }); return wrap('lil', p.b + p.a + open(160, 70, 1.05, { c: '#5C6BC0', r: lines(10, 13, 42, 6, 8.6, { c: '#ECEFF1' }), l: pictureOn(-54, 10, 46, 42, 1) }) + gaze(74, 88, 102, 98) + eye(92, 62)); },
    d9: () => wrap('mint', open(120, 56, 1.42, { c: '#E53935' }) + `<path d="M120 62C112 30 84 18 62 26C72 50 92 92 120 154z" fill="#FFF8E1" stroke="#FB8C00" stroke-width="3" class="flip"/>` + `<path d="M108 58L84 44M110 74L88 58M112 90L94 76" stroke="#BCAAA4" stroke-width="3.4" stroke-linecap="round"/>` + bigHand(64, 42, 0) + arrow(196, 34, 128, 14, -.2), 0),
    d10: () => { const p = ME({ x: 120, y: 204, k: 1.5, L: [88, 148], R: [152, 148] }); return wrap('pink', p.b + story(120, 146, 58, 70) + p.a + heart(48, 52, 15) + heart(194, 44, 18) + heart(206, 108, 11, '#F06292') + heart(32, 112, 10, '#F06292'), 0); },
    d11: () => wrap('yel', shadow(120, 162, 70) + `<path d="M120 152L52 104V34L120 78z" fill="#E53935"/><path d="M120 152L188 104V34L120 78z" fill="#E53935"/><path d="M120 146L62 100V42L120 82z" fill="#fff" stroke="#cfd8dc"/><path d="M120 146L178 100V42L120 82z" fill="#fff" stroke="#cfd8dc"/><path d="M74 62l34 24M74 76l34 25M74 90l34 26M166 62l-34 24M166 76l-34 25M166 90l-34 26" stroke="#CFD8DC" stroke-width="3" stroke-linecap="round"/><path d="M120 78V152" stroke="#90A4AE" stroke-width="3"/>` + bigHand(46, 74, 1, 1) + bigHand(194, 74) + arrow(60, 22, 106, 34, -.2) + arrow(180, 22, 134, 34, .2), 0),
    d12: () => { const p = ME({ x: 60, y: 166, k: 1.05, look: [1, -.4], R: [112, 88] }); return wrap('blue', shelf(126, 100, 102, { h: 42, gap: [2, 5] }) + p.b + book(112, 82, 22, 40, '#E53935', { rot: 6 }) + p.a + arrow(112, 48, 165, 62, -.35, '#43A047')); },

    /* গ. প্রশ্ন ও উত্তর: ক = প্রশ্ন, খ = উত্তর */
    q0a: () => { const a = AH({ x: 48, y: 168, talk: 1, look: [1, .3], R: [104, 116] }); return wrap('yel', table(118, 122, 112, 46) + dict(176, 92, 40, 50) + a.b + a.a + bub(70, 12, 46, 40, 66, 68, qm(0, 12, 38))); },
    q0b: () => { const y = YU({ x: 60, y: 168, talk: 1, look: [1, .2], R: [116, 104] }); return wrap('yel', table(118, 122, 112, 46) + `<circle class="glow" cx="176" cy="92" r="44" fill="#FFE082"/>` + dict(176, 92, 46, 58) + y.b + y.a + ok(212, 48, 12)); },
    q1a: () => { const a = AH({ x: 48, y: 168, talk: 1, look: [1, .3], R: [104, 116] }); return wrap('pink', table(118, 128, 112, 40) + mag(178, 88, 52, 70) + a.b + a.a + bub(68, 8, 70, 46, 66, 68, at(-14, 0, mini.book(.95)) + qm(18, 11, 32))); },
    q1b: () => { const y = YU({ x: 52, y: 168, talk: 1, look: [1, .1], R: [108, 104] }); return wrap('pink', `<circle class="glow" cx="180" cy="98" r="50" fill="#FFE082"/>` + mag(180, 98, 60, 80) + ok(214, 52, 13) + y.b + y.a + bub(62, 8, 66, 46, 70, 68, at(-6, 0, mini.book(.95)) + no(16, 8, 11))); },
    q2a: () => { const a = AH({ x: 74, y: 168, k: 1.08, wow: 1, look: [-1, -.4], L: [44, 126], R: [104, 126] }); return wrap('mint', a.b + a.a + bub(116, 10, 100, 62, 104, 78, dict(-20, -2, 32, 40) + qm(24, 13, 40)) + win(178, 100)); },
    q2b: () => { const y = YU({ x: 54, y: 168, talk: 1, look: [1, -.6], R: [104, 78] }); return wrap('mint', shelf(118, 98, 112, { h: 34, gap: [3, 7] }) + `<circle class="glow" cx="180" cy="72" r="32" fill="#FFE082"/>` + dict(180, 70, 36, 44) + `<rect x="118" y="98" width="112" height="8" rx="2" fill="${WOOD}"/>` + y.b + y.a + arrow(180, 10, 180, 40, 0)); },
    q3a: () => two({ A: { talk: 1, look: [1, .1], R: [104, 116] }, Y: { look: [-.3, .8], read: 'plain' }, ab: at(-13, 0, mini.open(.74)) + qm(24, 12, 34) }),
    q3b: () => two({ A: { look: [1, .1] }, Y: { talk: 1, look: [-1, 0], read: 'story' }, yb: storyBub }),
    q4a: () => two({ c: 'pch', A: { talk: 1, look: [1, 0], R: [98, 120] }, Y: { look: [-1, 0], read: 'plain' }, ab: clock(-14, 0, 15) + qm(20, 12, 34) }),
    q4b: () => two({ c: 'pch', A: { look: [1, 0] }, Y: { talk: 1, look: [-1, 0], read: 'plain' }, yb: cal(0, 1, .72, 7), ybw: 74, ybh: 58 }),
    q5a: () => two({ c: 'pink', A: { talk: 1, look: [1, 0], R: [98, 120] }, Y: { look: [-1, 0] }, ab: at(-16, 0, mini.book(.9)) + heart(6, -2, 8) + qm(27, 11, 30), abw: 82 }),
    q5b: P => { const y = (P || YU)({ x: 120, y: 206, k: 1.4, look: [0, .5], talk: 1, L: [84, 150], R: [156, 150] }); return wrap('pink', y.b + story(96, 140, 40, 52, { rot: -10 }) + book(146, 140, 40, 52, '#6D4C41', { rot: 10, in: `${star(-2, -14, 7)}<path d="M-14 16v-14l6 -6 6 6v14zM0 16V6l6 -6 5 6v10z" fill="#FFCC80"/>` }) + story(120, 146, 42, 56) + y.a + heart(44, 60, 14) + heart(196, 56, 16) + heart(208, 116, 10, '#F06292'), 0); },
    q6a: () => two({ c: 'lil', A: { talk: 1, look: [1, 0], R: [98, 120] }, Y: { look: [-1, 0], hold: 'book' }, ab: face(-30, 0, 11, 1) + face(-4, 0, 11, 0) + qm(26, 11, 32), abw: 92 }),
    q6b: () => wrap('lil', shadow(104, 166, 44) + book(104, 106, 78, 100, COV, { in: `<circle cx="-5" cy="6" r="19" fill="#fff" opacity=".9"/>${heart(-5, 8, 10, '#EC407A')}<path d="M-28 -34h40" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` }) + star(40, 40, 13) + star(26, 92, 9) + star(66, 22, 8) + bulb(196, 74, 1.3), 0),

    /* ঘ. করো / কোরো না */
    c0a: () => cmd('ok', openingBook(150, 100, .92)),
    c0b: () => cmd('no', closingBook(156, 104, .86)),
    c1a: () => cmd('ok', at(158, 0, open(0, 66, .98, { c: '#E53935' }) + `<path d="M0 70C-6 46 -26 36 -42 42C-34 60 -20 90 0 134z" fill="#FFF8E1" stroke="#FB8C00" stroke-width="2.6"/>` + arrow(40, 52, -14, 32, -.22))),
    c1b: () => cmd('no', at(158, 0, open(0, 66, .98, { c: '#E53935', l: '' }) + `<path d="M-4 72L-60 66V132L-10 134L-16 122L-6 112L-15 102L-5 92L-13 82z" fill="${BG.pink[1]}"/><path d="M-26 50L-74 42L-70 104L-34 110L-40 98L-28 90L-38 80L-26 70L-34 60z" fill="#fff" stroke="#90A4AE" stroke-width="1.6"/>` + lines(-64, 58, 26, 4, 11)), 1),
    c2a: () => { const p = YU({ x: 158, y: 166, k: .98, sit: -1, look: [-.6, 0], L: [136, 134], R: [152, 136] }); return cmd('ok', chair(158, 168, 1.05, -1) + p.b + p.a); },
    c2b: () => { const p = YU({ x: 164, y: 138, k: .86, sit: -1, look: [-.6, 0], L: [144, 112], R: [184, 110] }); return cmd('no', table(110, 114, 118, 54) + p.b + p.a, 1); },
    c3a: () => { const p = YU({ x: 190, y: 168, k: .95, look: [-1, .4], L: [152, 104] }); return cmd('ok', table(102, 126, 60, 42) + p.b + dict(138, 100, 32, 40) + p.a + arrow(130, 66, 172, 54, -.3)); },
    c3b: () => cmd('no', chair(160, 168, 1.35, -1) + dict(160, 104, 38, 46), 1),
    c4a: () => { const p = YU({ x: 122, y: 168, k: .92, look: [1, -.3], R: [152, 94] }); return cmd('ok', shelf(152, 96, 80, { h: 36, gap: [2, 5], seed: 2 }) + p.b + mag(154, 78, 26, 36) + p.a + arrow(152, 46, 192, 58, -.4, '#43A047')); },
    c4b: () => { const p = YU({ x: 124, y: 168, k: .92, look: [1, -.3], R: [166, 92] }); return cmd('no', shelf(152, 96, 80, { h: 36, gap: [0, 3], seed: 2 }) + p.b + mag(170, 78, 26, 36) + p.a + arrow(186, 52, 146, 52, .25), 1); },

    /* ঙ. ভদ্রভাবে বলি */
    r0a: () => two({ c: 'sky', A: { talk: 1, look: [1, 0], R: [96, 78] }, Y: { look: [-1, 0] }, ab: wave(0, 0, .85) }),
    r0b: () => two({ c: 'sky', A: { look: [1, 0] }, Y: { talk: 1, look: [-1, 0], L: [146, 78] }, yb: wave(0, 0, .85) }),
    r1a: () => two({ c: 'pch', A: { talk: 1, look: [1, .2], R: [104, 112] }, Y: { look: [-1, 0], hold: 'dict' }, ab: dict(-2, -1, 24, 28) }),
    r1b: () => two({ c: 'pch', A: { look: [1, .2], R: [100, 112] }, Y: { talk: 1, look: [-1, .2], L: [136, 112] }, mid: dict(120, 106, 30, 36), over: arrow(150, 72, 98, 72, .25) }),
    r2a: () => two({ c: 'mint', A: { talk: 1, look: [1, .2], R: [100, 114] }, Y: { look: [-1, 0], hold: 'book' }, ab: at(0, 1, mini.open(.95)) }),
    r2b: () => two({ c: 'mint', A: { look: [1, .2] }, Y: { talk: 1, look: [-1, 0], read: 'plain' }, yb: thumb(0, -2, .95) }),
    r3a: () => two({ c: 'lil', A: { talk: 1, look: [1, .2], R: [92, 116] }, Y: { look: [-1, .5] }, mid: pictureOn(98, 86, 46, 34, 1), over: '' , ab: eyeIn }),
    r3b: () => two({ c: 'lil', A: { look: [1, .2] }, Y: { wow: 1, look: [-1, .5], L: [152, 116] }, mid: pictureOn(98, 86, 46, 34, 1), over: star(94, 66, 9) + star(122, 58, 11) + star(150, 68, 8), yb: star(-12, 0, 9) + heart(10, 0, 9) }),
    r4a: () => two({ c: 'yel', A: { talk: 1, look: [1, 0], hold: 'dict' }, Y: { look: [-1, 0] }, ab: heart(0, 0, 12) }),
    r4b: () => two({ c: 'yel', A: { look: [1, 0], hold: 'dict' }, Y: { talk: 1, look: [-1, 0], L: [142, 118] }, yb: face(0, 0, 14, 1) }),


    /* ছ. বড়দের গল্প: كِتَابِي (বইয়ের পাঠ «পড়ি») */
    p0: () => wrap('blue', shelf(34, 112, 172, { h: 56, gap: [4, 10] }) + arrow(120, 40, 120, 100, 0)),
    p1: () => wrap('blue', shelf(20, 122, 200, { h: 60, gap: [4, 16], seed: 1 }) + mag(92, 90, 40, 56, { rot: -6 }) + mag(126, 90, 40, 56, { rot: 5 }) + dict(180, 86, 42, 56) + `<rect x="20" y="122" width="200" height="8" rx="2" fill="${WOOD}"/>`),
    p2: () => { const p = ME({ x: 56, y: 166, k: 1.02, look: [1, .2], R: [112, 100] }); return wrap('mint', shelf(142, 66, 88, { h: 34, gap: [0, 2] }) + p.b + book(124, 92, 40, 54, COV, { in: `<circle cx="-3" cy="4" r="9" fill="#fff" opacity=".9"/>` }) + p.a + arrow(156, 24, 128, 58, -.3) + eye(82, 38)); },
    p3: () => wrap('pink', shadow(120, 164, 48) + book(120, 98, 84, 112, COV, { in: `<circle cx="-5" cy="8" r="20" fill="#fff" opacity=".9"/>${heart(-5, 10, 11, '#EC407A')}<path d="M-30 -38h44" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` }) + star(44, 50, 15) + star(196, 44, 13) + star(34, 112, 10) + star(208, 106, 12) + star(70, 20, 8), 0),
    p4: () => wrap('mint', shadow(120, 168, 54) + book(120, 92, 104, 138, '#90A4AE', { in: `<rect class="glow" x="-46" y="-56" width="82" height="36" rx="8" fill="#FFD54F"/><rect x="-42" y="-52" width="74" height="28" rx="5" fill="#fff"/><text x="-5" y="-31" font-size="23" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="#C62828" direction="rtl">الْعَرَبِيَّةُ</text><circle cx="-6" cy="4" r="15" fill="#B0BEC5"/><rect class="glow" x="-41" y="28" width="72" height="31" rx="8" fill="#FFD54F"/><rect x="-37" y="32" width="64" height="23" rx="5" fill="#fff"/><text x="-5" y="50" font-size="20" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="#C62828" direction="rtl">عُمَرُ</text>` }) + arrow(222, 60, 168, 54, .15) + arrow(222, 128, 166, 134, -.1), 0),
    p5: () => { const p = ME({ x: 62, y: 164, k: 1.05, sit: 1, look: [1, .5], R: [132, 100], L: [104, 108] }); return wrap('yel', chair(62, 166, 1.1) + table(122, 112, 106, 54) + p.b + `<g transform="translate(156 96)"><path d="M-28 4L24 -4L34 4L-18 13z" fill="#E53935"/><path d="M-18 13L34 4V9L-18 18z" fill="#fff" stroke="#cfd8dc"/><path d="M-28 4L-18 13V18L-28 9z" fill="#B71C1C"/></g>` + p.a + arrow(184, 44, 176, 84, .1)); },
    p6: () => wrap('lil', shadow(120, 162, 84) + open(120, 44, 1.34, { c: '#7E57C2', rhl: 1, r: `<circle cx="32" cy="15" r="11" fill="#FB8C00"/><text x="32" y="21" font-size="18" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="#fff">١</text>` + lines(13, 34, 38, 3, 8.6, { c: '#8D6E63' }) }) + bigHand(150, 112, 1) + arrow(40, 30, 96, 22, .25) + eye(204, 26), 0),
    p7: () => wrap('lil', shadow(120, 160, 84) + open(120, 42, 1.42, { c: '#7E57C2', r: `<rect x="8" y="9" width="46" height="46" rx="5" fill="#3949AB"/>` + at(31, 32, storyIn(44, 44)), l: pictureOn(-54, 10, 46, 42, 1) }), 0),
    p8: () => wrap('mint', open(120, 56, 1.42, { c: '#E53935', hl: 0 }) + `<path d="M120 62C112 30 84 18 62 26C72 50 92 92 120 154z" fill="#FFF8E1" stroke="#FB8C00" stroke-width="3"/><path d="M108 58L84 44M110 74L88 58M112 90L94 76" stroke="#BCAAA4" stroke-width="3.4" stroke-linecap="round"/>` + `<g font-family="Amiri,serif" font-weight="700" font-size="17" fill="#fff" text-anchor="middle"><circle cx="220" cy="60" r="11" fill="#FB8C00"/><text x="220" y="66">١</text><circle cx="40" cy="26" r="11" fill="#FB8C00"/><text x="40" y="32">٢</text></g>` + arrow(196, 34, 128, 14, -.2), 0),
    p9: () => wrap('yel', `<rect x="24" y="16" width="192" height="148" rx="6" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>` + lines(40, 38, 160, 5, 27, { sw: 7, c: '#CFD8DC' }) + lens(100, 88, 40, `<rect class="glow" x="70" y="70" width="60" height="36" rx="8" fill="#FFE082"/><path d="M80 88h40" stroke="#C62828" stroke-width="8" stroke-dasharray="14 6" stroke-linecap="round"/>`) + qm(184, 96, 84), 0),
    p10: () => { const p = ME({ x: 54, y: 168, k: 1.02, talk: 1, look: [1, .4], R: [116, 108], L: [92, 126] }); return wrap('pch', p.b + dict(150, 112, 66, 84) + lens(204, 70, 20, `<path d="M193 70h22" stroke="#C62828" stroke-width="7" stroke-linecap="round"/>`) + p.a + bulb(118, 38, .8)); },
    p11: () => { const p = ME({ x: 56, y: 166, k: 1.02, look: [1, -.3], R: [104, 90] }); return wrap('blue', shelf(128, 104, 100, { h: 42, gap: [3, 7] }) + p.b + dict(108, 72, 30, 38) + p.a + arrow(112, 38, 180, 60, -.35, '#43A047')); },
    p12: () => wrap('pink', shadow(66, 158, 36) + shadow(176, 158, 36) + story(66, 104, 72, 94) + dict(178, 106, 56, 78) + star(26, 40, 11) + star(66, 26, 12) + star(106, 42, 9) + bulb(182, 38, .95), 0),
    p13: () => { const p = ME({ x: 68, y: 168, k: 1.05, look: [0, .7], L: [50, 122], R: [86, 122] }); return wrap('mint', p.b + readBook('story', 68, 120) + p.a + cal(130, 44, .92, 7) + at(196, 112, `<path d="M-22 -26H-2L-8 -12L2 -2L-8 10L0 26H-22zM8 -26H22V26H10L0 10L10 -2L0 -12z" fill="#fff" stroke="#78909C" stroke-width="2"/>`) + ban(196, 112, 32)); },
    p14: () => S.q5b(ME),
    p15: () => { const p = ME({ x: 84, y: 200, k: 1.35, talk: 1, L: [54, 150], R: [128, 128] }); return wrap('sky', p.b + p.a + bub(134, 8, 96, 60, 118, 88, at(-20, 0, mini.open(1.0)) + qm(27, 15, 44)) + point(150, 132, .01, 0)); },

    /* চ. সংলাপ */
    g0: () => dl({ A: { talk: 1, look: [1, .1], R: [92, 78] }, Y: { read: 'story', look: [0, .8] }, ab: wave(0, 0, .85) }, 1),
    g1: () => dl({ A: { look: [1, .1] }, Y: { talk: 1, look: [-1, -.1], L: [148, 84] }, yb: wave(0, 0, .85) }, 1),
    g2: () => dl({ A: { talk: 1, look: [1, .2], R: [104, 112] }, Y: { read: 'plain', look: [-1, 0] }, ab: at(-13, 0, mini.open(.74)) + qm(24, 12, 34) }),
    g3: () => dl({ A: { look: [1, .2] }, Y: { talk: 1, read: 'story', look: [-1, 0] }, yb: storyBub }),
    g4: () => dl({ A: { talk: 1, look: [1, .2], R: [100, 116] }, Y: { read: 'story', look: [-1, 0] }, ab: face(-30, 0, 11, 1) + face(-4, 0, 11, 0) + qm(26, 11, 32), abw: 92 }),
    g5: () => dl({ A: { look: [1, .5] }, Y: { talk: 1, look: [-1, .3], L: [146, 122] }, mid: pictureOn(94, 98, 46, 34, 1), over: star(90, 78, 8) + star(116, 72, 9), yb: at(-22, 0, face(0, 0, 12, 1)) + bulb(18, 5, .6), ybw: 86 }),
    g6: () => dl({ A: { wow: 1, look: [1, .5], R: [90, 120] }, Y: { look: [-1, 0], L: [146, 122] }, mid: pictureOn(94, 98, 46, 34, 1), ab: star(-24, 0, 9) + pen(0, 16, .72, 20) + qm(24, 11, 30), abw: 84 }),
    g7: () => dl({ A: { look: [1, .5] }, Y: { talk: 1, look: [-1, .5], L: [140, 126] }, mid: book(112, 112, 50, 64, '#3949AB', { in: `${moon(-6, -16, 8)}<rect class="glow" x="-22" y="9" width="38" height="18" rx="5" fill="#FFD54F"/><rect x="-20" y="11" width="34" height="14" rx="3" fill="#fff"/><text x="-3" y="22" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Amiri,'Noto Naskh Arabic',serif" fill="#C62828" direction="rtl">عُمَرُ</text>` }), yb: pen(-10, 17, .8, 32) }),
    g8: () => dl({ A: { talk: 1, look: [1, .2], R: [100, 118] }, Y: { read: 'story', look: [-1, 0] }, ab: cal(-16, 1, .62, 7) + qm(27, 11, 32), abw: 90, abh: 50 }),
    g9: () => dl({ A: { look: [1, .2] }, Y: { talk: 1, look: [-1, .2], L: [128, 112] }, yb: cal(14, 1, .62, 7) + qm(-29, 11, 30, '#26A69A'), ybw: 94, ybh: 50 }),
    g10: () => dl({ A: { talk: 1, look: [.4, .1], hold: 'mag' }, Y: { look: [-1, .2] }, ab: cal(-18, 1, .62, 1) + heart(24, 0, 10), abw: 88, abh: 50 }),
    g11: () => dl({ A: { look: [1, .4], R: [98, 118] }, Y: { talk: 1, look: [-1, .3], L: [138, 116] }, mid: story(118, 110, 32, 42), over: arrow(146, 78, 98, 80, .25), yb: `<path d="M-16 -15H-1L-5 -8L1 -2L-6 5L0 15H-16zM5 -15H16V15H6L0 6L7 -1L1 -8z" fill="#fff" stroke="#78909C" stroke-width="1.6"/>` + ban(0, 0, 15).replace(/stroke-width="11"/g, 'stroke-width="5"').replace(/stroke-width="6.4"/g, 'stroke-width="3.6"') }),
    g12: () => dl({ A: { talk: 1, look: [1, .1], hold: 'story' }, Y: { look: [-1, 0] }, ab: heart(0, 0, 12) }),
    g13: () => dl({ A: { look: [1, .1], hold: 'story' }, Y: { talk: 1, look: [-1, 0], L: [144, 118] }, yb: face(0, 0, 14, 1) })
  };
  function eye(x, y) { return `<g class="tw"><path d="M${x - 15} ${y}q15 -14 30 0q-15 14 -30 0z" fill="#fff" stroke="#5E35B1" stroke-width="2.6"/><circle cx="${x}" cy="${y}" r="5.4" fill="#5E35B1"/><circle cx="${x + 1.6}" cy="${y - 1.8}" r="1.6" fill="#fff"/></g>`; }
  const eyeIn = eye(0, 0);
  const storyBub = `<rect x="-19" y="-16" width="38" height="32" rx="6" fill="#3949AB"/>${moon(7, -5, 6)}${star(-11, -8, 3.6)}${boat(-3, 6, .72)}`;
  function clock(x, y, r) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#3F6E94" stroke-width="3"/><path d="M${x} ${y - r * .6}V${y}l${r * .45} ${r * .3}" stroke="#3F6E94" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
  function bigHand(x, y, mode, flip) { // আঙুল (x,y)-তে; mode 1 = নিচ থেকে ইশারা
    const s = mode === 1 && !flip ? 'rotate(52)' : flip ? 'scale(-1 1)' : 'rotate(0)';
    return `<g transform="translate(${x} ${y}) ${s}"><path d="M2 0h22" stroke="${SK2}" stroke-width="13" stroke-linecap="round"/><path d="M2 0h22" stroke="${SK}" stroke-width="11" stroke-linecap="round"/><rect x="18" y="-11" width="32" height="30" rx="11" fill="${SK}" stroke="${SK2}"/><path d="M22 5h13M22 12h12" stroke="${SK2}" stroke-width="1.8" stroke-linecap="round"/><rect x="45" y="-12" width="26" height="31" rx="5" fill="${G.PIC && G.PIC.me === 'g' ? '#CE93D8' : BLUE}"/></g>`;
  }
  function openingBook(x, y, k) { return at(x, y, `<path d="M36 -50L-36 -50V50H36z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>${lines(-26, -34, 52, 7, 11)}<path d="M36 -50L-12 -66V34L36 50z" fill="#E53935" stroke="#B71C1C" stroke-width="2" stroke-linejoin="round"/><path d="M26 -34L0 -42V-28L26 -20z" fill="#fff" opacity=".9"/><rect x="32" y="-52" width="8" height="104" rx="3" fill="#B71C1C"/>${arrow(-34, -60, 30, -72, .3)}`, k); }
  function closingBook(x, y, k) { return at(x, y, `<path d="M0 60L-56 18V-46L0 -8zM0 60L56 18V-46L0 -8z" fill="#E53935"/><path d="M0 54L-48 15V-39L0 -4zM0 54L48 15V-39L0 -4z" fill="#fff" stroke="#cfd8dc"/><path d="M-38 -22l28 20M-38 -8l28 21M-38 6l28 22M38 -22l-28 20M38 -8l-28 21M38 6l-28 22" stroke="#CFD8DC" stroke-width="3" stroke-linecap="round"/><path d="M0 -8V60" stroke="#90A4AE" stroke-width="3"/>${arrow(-52, -58, -12, -44, -.2)}${arrow(52, -58, 12, -44, .2)}`, k); }
  /* আদেশ-নিষেধ: বাঁয়ে যে বলছে, ডানে কাজ */
  function cmd(kind, action, stop) {
    const a = AH({ x: 40, y: 172, k: .92, talk: 1, look: [1, 0], R: kind === 'ok' ? [70, 92] : [66, 84] });
    return wrap(kind === 'ok' ? 'mint' : 'pink', action + (stop || kind === 'no' ? ban(168, 104, 54) : '') + a.b + a.a + (kind === 'ok' ? ok(222, 20, 13) : no(222, 20, 13)));
  }
  function held(what, x, y) { return what === 'dict' ? dict(x, y, 28, 34) : what === 'story' ? story(x, y, 30, 38) : what === 'mag' ? mag(x - 5, y, 26, 35, { rot: -10 }) + mag(x + 6, y, 26, 35, { rot: 8 }) : book(x, y, 30, 38, COV); }
  function readBook(what, x, y) { // মলাট আমাদের দিকে
    const c = what === 'story' ? '#3949AB' : COV; return at(x, y, `<path d="M0 -15C-10 -19 -20 -19 -27 -16V14C-20 11 -10 11 0 15C10 11 20 11 27 14V-16C20 -19 10 -19 0 -15z" fill="${c}" stroke="#fff" stroke-width="1.6"/><path d="M0 -15V15" stroke="rgba(0,0,0,.25)" stroke-width="3"/>${what === 'story' ? moon(13, -4, 5.4) + star(-9, -8, 3) + star(-19, -2, 2.6) + boat(-13, 5, .5) : ''}`);
  }
  function two(o, sitY) {
    const mk = (d, x, fn, seated) => { const q = Object.assign({ x, y: 168, k: 1 }, d); const by = seated ? 126 : 118; if (seated) q.sit = -1; if (d.read || d.hold) { q.L = q.L || [x - 17, by]; q.R = q.R || [x + 17, by]; } const p = fn(q); return p.b + (d.read ? readBook(d.read, x, by - 1) : d.hold ? held(d.hold, x, by + 1) : '') + p.a; };
    const X1 = 58, X2 = 184;
    const aw = o.abw || 70, ah = o.abh || 44, yw = o.ybw || 58, yh = o.ybh || 44;
    let s = o.back || '';
    s += (sitY ? chair(X2, 170, 1.05, -1) : '') + mk(o.A, X1, AH) + mk(o.Y, X2, YU, sitY) ;
    if (o.mid) s += o.mid;
    // হাত মাঝের জিনিসের ওপরে
    if (o.mid) { const h = (d, x, fn) => { const q = Object.assign({ x, y: 168, k: 1 }, d); return d.L || d.R ? fn(q).a : ''; }; s += h(o.A, X1, AH) + h(o.Y, X2, YU); }
    if (o.over) s += o.over;
    if (o.ab) s += bub(Math.max(6, X1 + 14), 6, aw, ah, X1 + 14, 62, o.ab);
    if (o.yb) s += bub(Math.min(234 - yw, X2 - 14 - yw), 6, yw, ah > yh ? yh : yh, X2 - 14, 62, o.yb);
    return wrap(o.c || 'blue', s);
  }
  /* সংলাপ: ইউসুফ চেয়ারে বসা, পেছনে দরজা-তাক */
  function dl(o) { return two(Object.assign({ c: 'yel', back: at(0, 0, door(4, 150)) + shelf(178, 42, 58, { h: 22, seed: 3 }) }, o), 1); }

  const pointer = id => S[id]().replace('</svg>', point(168, 128, .98, 24) + '</svg>');
  G.PIC = { me: 'b', ids: Object.keys(S), draw: id => S[id](), pointer };
})(typeof window !== 'undefined' ? window : globalThis);

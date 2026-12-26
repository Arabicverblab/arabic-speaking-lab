  /* ---------- মানুষ ---------- পা (x,y)-তে; হাত L,R = [x,y] বিশ্ব-স্থানাঙ্ক।
     girl = হিজাবের রং; dress = লম্বা পোশাক; thobe = লম্বা জামা; beard, cap, ghutra, glasses, coat, bag; f = মুখের ভাব */
  function person(o) {
    const k = o.k || 1, x = o.x, y = o.y, sh = o.shirt || BLUE, girl = o.girl, look = o.look || [0, 0], sit = o.sit, F = o.f || (o.wow ? 'wow' : o.talk ? 'talk' : '');
    const L = (px, py) => [f((px - x) / k), f((py - y) / k)];
    const hy = -84, sk = o.skin || SK, sk2 = o.skin ? 'rgba(0,0,0,.18)' : SK2, long = o.thobe || o.dress;
    let b = '', a = '';
    if (o.pack) b += `<path d="M-23 -60h46v36a8 8 0 0 1 -8 8h-30a8 8 0 0 1 -8 -8z" fill="${o.pack}"/>`;
    if (sit && long) { const d = sit; b += `<path d="M-10 -34H${20 * d}Q${31 * d} -33 ${31 * d} -22V-4H${14 * d}V-19H-10z" fill="${long}"/><ellipse cx="${26 * d}" cy="-1" rx="9" ry="4.5" fill="#4E342E"/>`; }
    else if (sit) { const d = sit;
      b += `<path d="M0 -30H${22 * d}V-4" stroke="${girl ? '#7E57C2' : o.pants || '#37474F'}" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="${25 * d}" cy="0" rx="9" ry="4.5" fill="#4E342E"/>`;
    } else if (long) b += `<ellipse cx="-8" cy="-1" rx="8" ry="4" fill="#4E342E"/><ellipse cx="8" cy="-1" rx="8" ry="4" fill="#4E342E"/><path d="M-17 -40L-21 -4Q0 1 21 -4L17 -40z" fill="${long}"/>`;
    else if (o.walk) { const d = o.walk; b += `<path d="M-3 -30L${-14 * d} -5M3 -30L${14 * d} -5" stroke="${girl ? '#7E57C2' : o.pants || '#37474F'}" stroke-width="10" stroke-linecap="round"/><ellipse cx="${-12 * d}" cy="-2" rx="8" ry="4" fill="#4E342E"/><ellipse cx="${18 * d}" cy="-2" rx="8" ry="4" fill="#4E342E"/>`; }
    else if (girl) b += `<path d="M-15 -34L-19 -5H19L15 -34z" fill="#7E57C2"/><ellipse cx="-7" cy="-2" rx="7" ry="3.6" fill="#4E342E"/><ellipse cx="7" cy="-2" rx="7" ry="3.6" fill="#4E342E"/>`;
    else b += `<path d="M-7 -30V-4M7 -30V-4" stroke="${o.pants || '#37474F'}" stroke-width="10"/><ellipse cx="-8" cy="-1" rx="8" ry="4" fill="${o.barefoot ? sk : '#4E342E'}"/><ellipse cx="8" cy="-1" rx="8" ry="4" fill="${o.barefoot ? sk : '#4E342E'}"/>`;
    b += `<path d="M-19 -26C-19 -54 -13 -64 0 -64S19 -54 19 -26z" fill="${long || sh}"/>`;
    if (o.coat) b += `<path d="M-19 -26C-19 -54 -13 -64 -5 -64L-2 -14H-21zM19 -26C19 -54 13 -64 5 -64L2 -14H21z" fill="#fff" stroke="#CFD8DC"/>`;
    if (o.apron) b += `<path d="M-9 -58H9V-44Q15 -40 15 -18H-15Q-15 -40 -9 -44z" fill="${o.apron}"/>`;
    if (o.pack) b += `<path d="M-11 -61Q-15 -46 -12 -30M11 -61Q15 -46 12 -30" stroke="${o.pack}" stroke-width="4.5" fill="none"/>`;
    b += `<rect x="-5" y="-70" width="10" height="9" fill="${SK2}"/>`;
    const lx = look[0] * 2.4, ly = look[1] * 1.8, fx = look[0] * 2;
    if (girl) {
      b += `<path d="M-21 -82C-21 -100 -12 -106 0 -106S21 -100 21 -82C21 -68 17 -60 14 -56Q0 -48 -14 -56C-17 -60 -21 -68 -21 -82z" fill="${girl}"/><ellipse cx="${fx}" cy="${hy + 1}" rx="14.5" ry="16" fill="${sk}"/>`;
    } else {
      b += `<ellipse cx="-17.5" cy="${hy + 2}" rx="3.2" ry="4.6" fill="${sk}"/><ellipse cx="17.5" cy="${hy + 2}" rx="3.2" ry="4.6" fill="${sk}"/><ellipse cx="0" cy="${hy}" rx="18" ry="18.8" fill="${sk}"/>`;
      if (o.beard) b += `<path d="M-18 ${hy - 1}Q-17 ${hy + 5} -9 ${hy + 5.5}Q0 ${hy + 3} 9 ${hy + 5.5}Q17 ${hy + 5} 18 ${hy - 1}Q19 ${hy + 21} 0 ${hy + 25}Q-19 ${hy + 21} -18 ${hy - 1}z" fill="${o.beard}"/>`;
      if (!o.bald) b += `<path d="M-18.4 ${hy + 1}A18.4 20 0 0 1 18.4 ${hy + 1}Q16.2 ${hy - 9} 6.3 ${hy - 11}Q-3.6 ${hy - 6} -13.5 ${hy - 9}Q-17 ${hy - 5.5} -18.4 ${hy + 1}z" fill="${o.hair || HAIR}"/>`;
      if (o.cap) b += `<path d="M-17.5 ${hy - 6}Q-17 ${hy - 22} 0 ${hy - 22}T17.5 ${hy - 6}Q0 ${hy - 11} -17.5 ${hy - 6}z" fill="${o.cap === 1 ? '#fff' : o.cap}" stroke="#CFD8DC"/>`;
      if (o.ghutra) b += `<path d="M-19 ${hy - 4}Q-19 ${hy - 23} 0 ${hy - 23}T19 ${hy - 4}Q24 ${hy + 14} 25 ${hy + 32}L14 ${hy + 28}Q18 ${hy + 6} 15 ${hy - 7}Q0 ${hy - 13} -15 ${hy - 7}Q-18 ${hy + 6} -14 ${hy + 28}L-25 ${hy + 32}Q-24 ${hy + 14} -19 ${hy - 4}z" fill="#fff" stroke="#E57373" stroke-width="1.6"/><path d="M-18 ${hy - 12}Q0 ${hy - 19} 18 ${hy - 12}" stroke="#212121" stroke-width="3.4" fill="none"/>`;
      if (o.helmet) b += `<path d="M-20 ${hy - 5}Q-19 ${hy - 25} 0 ${hy - 25}T20 ${hy - 5}z" fill="${o.helmet}"/><rect x="-23" y="${hy - 8}" width="46" height="5" rx="2.5" fill="${o.helmet}"/>`;
    }
    const ex = 6.4, ey = hy + (girl ? 1 : 0), R0 = F === 'wow' ? 3.1 : 2.5;
    for (const s of [-1, 1]) {
      if (F === 'sleep' || F === 'yawn' || F === 'laugh') b += `<path d="M${s * ex + lx - 3.4} ${ey + ly}q3.4 ${F === 'laugh' ? -4 : 3.4} 6.8 0" stroke="#3E2723" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;
      else b += `<circle cx="${s * ex + lx}" cy="${ey + ly}" r="${R0}" fill="#3E2723"/><circle cx="${s * ex + lx + .9}" cy="${ey + ly - 1}" r=".9" fill="#fff"/>`;
      if (F === 'sad' || F === 'pain' || F === 'worry') b += `<path d="M${s * 3 + lx} ${ey - 7.5}l${s * 6} 2.6" stroke="#3E2723" stroke-width="1.7" stroke-linecap="round"/>`;
      if (F === 'angry') b += `<path d="M${s * 2.6 + lx} ${ey - 4.6}l${s * 6.5} -3" stroke="#3E2723" stroke-width="2" stroke-linecap="round"/>`;
      b += `<circle cx="${s * 9.6 + fx}" cy="${ey + 6}" r="${o.hot ? 4 : 2.8}" fill="${o.hot ? '#F44336' : '#FF7B7B'}" opacity="${o.hot ? .55 : .42}"/>`;
    }
    if (o.glasses) b += `<g fill="none" stroke="#37474F" stroke-width="1.7"><circle cx="${-ex + lx}" cy="${ey + ly}" r="5"/><circle cx="${ex + lx}" cy="${ey + ly}" r="5"/><path d="M${-1.4 + lx} ${ey + ly}h2.8"/></g>`;
    if (F === 'wow') b += `<ellipse cx="${fx}" cy="${ey + 9.4}" rx="3" ry="3.8" fill="#A0453A"/>`;
    else if (F === 'yawn') b += `<ellipse cx="${fx}" cy="${ey + 9.6}" rx="4.6" ry="5.6" fill="#7B2D26"/>`;
    else if (F === 'talk') b += `<path d="M${-5 + fx} ${ey + 7}h10q-1 6.5 -5 6.5t-5 -6.5z" fill="#A0453A"/>`;
    else if (F === 'laugh') b += `<path d="M${-7 + fx} ${ey + 6}h14q-1 9 -7 9t-7 -9z" fill="#A0453A"/><path d="M${-5.5 + fx} ${ey + 6.5}h11v2h-11z" fill="#fff"/>`;
    else if (F === 'sad' || F === 'worry') b += `<path d="M${-4.5 + fx} ${ey + 11.5}q4.5 -4.8 9 0" stroke="#A0453A" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    else if (F === 'angry' || F === 'flat') b += `<path d="M${-4.5 + fx} ${ey + 10}h9" stroke="#A0453A" stroke-width="2" stroke-linecap="round"/>`;
    else if (F === 'pain') b += `<path d="M${-6 + fx} ${ey + 10}l3 -2.6 3 2.6 3 -2.6 3 2.6" stroke="#A0453A" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    else if (F === 'sleep') b += `<path d="M${-3 + fx} ${ey + 9}q3 2 6 0" stroke="#A0453A" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    else b += `<path d="M${-5 + fx} ${ey + 7.6}q5 4.8 10 0" stroke="#A0453A" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const sl = o.sleeve || (o.coat ? '#fff' : long || sh);
    const arm = (sx, h) => { const [hx, hy2] = h, mx = (sx + hx) / 2 + (Math.sign(sx) * 4), my = (-56 + hy2) / 2 + 7; return `<path d="M${sx} -56Q${f(mx)} ${f(my)} ${hx} ${hy2}" stroke="${sl}" stroke-width="9.5" fill="none" stroke-linecap="round"/>${o.coat ? `<path d="M${sx} -56Q${f(mx)} ${f(my)} ${hx} ${hy2}" stroke="#B0BEC5" stroke-width=".8" fill="none"/>` : ''}<circle cx="${hx}" cy="${hy2}" r="5.4" fill="${sk}"${sk2 && o.skin ? ` stroke="${sk2}"` : ''}/>`; };
    const down = s => [s * 20, -30];
    const la = arm(-13, o.L ? L(...o.L) : down(-1)), ra = arm(13, o.R ? L(...o.R) : down(1));
    if (o.armsBack) b = la + ra + b; else a = la + ra;
    const T = `translate(${x} ${y})${o.rot ? ` rotate(${o.rot})` : ''} scale(${k})`;
    return { b: g(T, b), a: a ? g(T, a) : '' };
  }

/* Arabic Speaking Lab: অ্যাকাউন্ট, লগইন, অনুমোদন, অগ্রগতি জমা, শিক্ষক-পাতা।
   Firebase-এর নিজের ঠিকানায় সরাসরি কথা বলে (আলাদা লাইব্রেরি লাগে না)। নিচের CFG গোপন কিছু নয়: কে কী পড়তে পারবে তা
   ঠিক করে ডেটাবেসের নিয়ম (tools/firestore.rules)। তালা দেওয়া পাঠ lab/x/NN.bin-এ সাংকেতিক করা; চাবি থাকে ডেটাবেসের app/key-তে,
   শুধু অনুমোদিত শিক্ষার্থী পায়। কোন ইউনিট খোলা: index.html-এর window.FREE (tools/build.py বসায়)। */
(function () {
'use strict';
const CFG = { k: 'AIzaSyDCpqHsWRSCgmTb9DFTZW1z8FpOM5h4C9U', p: 'arabic-speaking-lab' }, WA = '8801518918666';
const IDT = 'https://identitytoolkit.googleapis.com/v1/accounts:', STS = 'https://securetoken.googleapis.com/v1/token', DB = `projects/${CFG.p}/databases/(default)/documents`, FS = 'https://firestore.googleapis.com/v1/' + DB;
const AK = 'asl-acc-v1', PK = 'asl-pic-v2', FREE = window.FREE || [1], DIR = window.DIR || '';
const rd = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const wr = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
let U = rd(AK), APP = null; if (!U || !U.uid || !U.rt) U = null;
const keep = o => { U = Object.assign(U || {}, o); wr(AK, U); };
const pkey = () => PK + (U ? '~' + U.uid : '');

/* ---------- সার্ভারের সঙ্গে কথা ---------- */
const Er = (c, st) => Object.assign(new Error(c), { code: c, st });
async function call(url, o) {
  const ac = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 25000); let r, j;
  try { r = await fetch(url, Object.assign({ signal: ac ? ac.signal : undefined }, o)); j = await r.json().catch(() => null); } catch (e) { throw Er('net'); } finally { clearTimeout(tm); }
  if (!r.ok) { const e = Array.isArray(j) ? j[0] : j, x = e && e.error; throw Er(String(x && (x.status && x.status !== 'INVALID_ARGUMENT' ? x.status : x.message) || x || r.status).split(' ')[0], r.status); }
  return j;
}
const idt = (m, b) => call(`${IDT}${m}?key=${CFG.k}`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Firebase-Locale': lang() }, body: JSON.stringify(b) });
let tok = '', exp = 0, tP = null;
/* এই অ্যাকাউন্ট আর নেই বা পাসওয়ার্ড বদলেছে: আবার লগইন লাগবে */
const GONE = /^(TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|INVALID_GRANT_TYPE|MISSING_REFRESH_TOKEN|gone)/;
function token() {
  if (tok && Date.now() < exp) return Promise.resolve(tok); if (!U) return Promise.reject(Er('gone'));
  return tP || (tP = call(`${STS}?key=${CFG.k}`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(U.rt) })
    .then(j => { tP = null; tok = j.id_token; exp = Date.now() + (+j.expires_in - 120) * 1000; if (U && j.refresh_token !== U.rt) keep({ rt: j.refresh_token }); return tok; }, e => { tP = null; throw e; }));
}
const fs = async (path, o) => { const t = await token(); return call(FS + path, Object.assign({}, o, { headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' } })); };
const enc = o => { const f = {}; for (const k in o) f[k] = { stringValue: String(o[k]) }; return f; };
const dec = d => { const o = {}; for (const k in d.fields || {}) o[k] = Object.values(d.fields[k])[0]; o.id = d.name.split('/').pop(); return o; };
const none = e => { if (e.st === 404) return null; throw e; };
const getU = () => fs('/users/' + U.uid).then(dec, none);
const commit = w => fs(':commit', { method: 'POST', body: JSON.stringify({ writes: [w] }) });
const now = f => [{ fieldPath: f, setToServerValue: 'REQUEST_TIME' }];
const mkU = o => commit({ update: { name: `${DB}/users/${U.uid}`, fields: enc({ name: o.name, phone: o.phone, email: o.email, st: 'pending' }) }, updateTransforms: now('at'), currentDocument: { exists: false } });

/* ---------- অগ্রগতি: দুই জায়গারটা মিলিয়ে, কিছু না হারিয়ে ---------- */
const PF = ['done', 'box', 'days', 'last', 'rd', 'rs', 't', 'me', 'lvl', 'ar', 'lang'];
const only = s => { const o = {}; for (const k of PF) if (s && s[k] != null) o[k] = s[k]; return o; };
function merge(a, b) {
  if (!a || !b) return only(a || b); const n = (a.t || 0) >= (b.t || 0) ? a : b, o = n === a ? b : a, m = only(Object.assign({}, only(o), only(n))), ra = a.rs || 0, rb = b.rs || 0;
  /* «সব মুছে নতুন করে» চাপলে তার আগের হিসাব আর ফেরে না */
  const w = ra === rb ? null : ra > rb ? a : b; if (w) { for (const k of ['done', 'box', 'days', 'last']) m[k] = w[k]; m.rd = w.rd || {}; m.rs = w.rs; return m; }
  m.done = Object.assign({}, a.done, b.done); m.box = Object.assign({}, a.box);
  for (const k in b.box || {}) { const x = m.box[k], y = b.box[k]; if (!x || (y.t || 0) > (x.t || 0) || ((y.t || 0) === (x.t || 0) && y.d > x.d)) m.box[k] = y; }
  /* কোন লাইন পড়া হয়েছে (১) আর কোন রূপ দেখা হয়েছে (২): দুই ফোনের বেশিটা থাকে */
  m.rd = JSON.parse(JSON.stringify(a.rd || {})); for (const n in b.rd || {}) { const q = m.rd[n] = m.rd[n] || {}; for (const i in b.rd[n]) q[i] = Math.max(q[i] || 0, b.rd[n][i]); }
  m.days = [...new Set([...(a.days || []), ...(b.days || [])])].sort((x, y) => x - y).slice(-60); m.last = n.last || o.last || 0; return m;
}
const stable = v => v && typeof v === 'object' && !Array.isArray(v) ? '{' + Object.keys(v).sort().map(k => k + ':' + stable(v[k])).join(',') + '}' : JSON.stringify(v);
const same = (a, b) => { const f = s => stable(Object.assign({}, only(s), { t: 0 })); return f(a) === f(b); };
const steps = s => Object.keys(s && s.done || {}).length;
let up = null, sB = 0, sA = 0, sT = 0, last = 0, dirt = 0;
const getP = () => fs('/progress/' + U.uid).then(d => { up = d.updateTime; const o = dec(d); try { return JSON.parse(o.s); } catch (e) { return {}; } }, e => { up = ''; return none(e); });
const putP = s => { const b = JSON.stringify({ writes: [{ update: { name: `${DB}/progress/${U.uid}`, fields: enc({ s: JSON.stringify(only(s)) }) }, currentDocument: up ? { updateTime: up } : { exists: false } }] }); return fs(':commit', { method: 'POST', body: b, keepalive: b.length < 60000 }).then(d => { up = d.writeResults[0].updateTime; }); };
/* আগে শেষ জানা অবস্থার ওপর লেখে; মাঝখানে অন্য ফোন লিখে থাকলে সেটা এনে মিলিয়ে আবার লেখে */
async function sync(first) {
  if (!U || !APP) return; if (sB) { sA = 1; return; } sB = 1; clearTimeout(sT); sT = 0; const uid = U.uid;
  try {
    for (let i = 0; i < 4; i++) {
      const d0 = dirt; let r;
      if (first || up == null || i) { r = await getP(); if (!U || U.uid !== uid) return; const m = merge(APP.S, r); if (!same(m, APP.S)) APP.take(m); first = 0; if (r && same(r, APP.S)) { dirt -= d0; break; } }
      try { await putP(APP.S); dirt -= d0; break; } catch (e) { if (!/^(FAILED_PRECONDITION|ALREADY_EXISTS|NOT_FOUND|ABORTED)$/.test(e.code) && e.st !== 409 && e.st !== 412) throw e; }
    }
    last = Date.now(); wr('asl-dirty', dirt ? uid : null);
  } catch (e) { if (GONE.test(e.code)) lost(); } finally { sB = 0; if (sA) { sA = 0; dirty(1); } }
}
/* পড়ার সময় বারবার না: দেড় মিনিটে একবার, আর অ্যাপ ছেড়ে গেলে তখনই */
function dirty(soft) { if (!U) return; if (!soft) { dirt++; if (dirt === 1) wr('asl-dirty', U.uid); } if (!sT) sT = setTimeout(() => { sT = 0; sync(); }, Math.max(12000, last + 90000 - Date.now())); }

/* ---------- চাবি ও তালা দেওয়া পাঠ ---------- */
const unb = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const getK = async () => { const o = dec(await fs('/app/key')); keep({ key: o.k }); return o.k; };
/* deflate খোলা: পুরোনো ফোনেও চলে */
function inflate(b) {
  let p = 0, bb = 0, bc = 0, o = new Uint8Array(b.length * 5), n = 0;
  const bit = c => { while (bc < c) { bb |= b[p++] << bc; bc += 8; } const v = bb & ((1 << c) - 1); bb >>>= c; bc -= c; return v; };
  const put = v => { if (n === o.length) { const q = new Uint8Array(n * 2); q.set(o); o = q; } o[n++] = v; };
  const tree = L => { const c = new Uint16Array(16), f = new Uint16Array(16), s = []; L.forEach(l => c[l]++); c[0] = 0; for (let i = 1; i < 16; i++) f[i] = f[i - 1] + c[i - 1]; L.forEach((l, i) => { if (l) s[f[l]++] = i; }); return { c, s }; };
  const sym = t => { let k = 0, i = 0, l = 0; do { if (++l > 15) throw Er('bad'); k = 2 * k + bit(1) - t.c[l]; i += t.c[l]; } while (k >= 0); return t.s[i + k]; };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  const DB_ = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  let fin; do {
    fin = bit(1); const ty = bit(2); let lt, dt;
    if (!ty) { bb = bc = 0; const l = b[p] | b[p + 1] << 8; p += 4; for (let i = 0; i < l; i++) put(b[p++]); continue; }
    if (ty === 1) { const L = []; for (let i = 0; i < 288; i++) L.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8); lt = tree(L); dt = tree(Array(30).fill(5)); }
    else { const hl = bit(5) + 257, hd = bit(5) + 1, hc = bit(4) + 4, C = Array(19).fill(0); [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15].slice(0, hc).forEach(i => { C[i] = bit(3); }); const ct = tree(C), L = []; while (L.length < hl + hd) { const s = sym(ct); if (s < 16) L.push(s); else { const v = s === 16 ? L[L.length - 1] : 0; let r = s === 16 ? 3 + bit(2) : s === 17 ? 3 + bit(3) : 11 + bit(7); while (r--) L.push(v); } } lt = tree(L.slice(0, hl)); dt = tree(L.slice(hl)); }
    for (;;) { let s = sym(lt); if (s < 256) put(s); else if (s === 256) break; else { s -= 257; let l = LB[s] + bit(LX[s]); const d = sym(dt), q = DB_[d] + bit(DX[d]); while (l--) put(o[n - q]); } }
  } while (!fin);
  return o.subarray(0, n);
}
async function plain(buf, k) { const K = await crypto.subtle.importKey('raw', unb(k), 'AES-GCM', false, ['decrypt']), b = new Uint8Array(buf); return new TextDecoder().decode(inflate(new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, K, b.subarray(12))))); }
async function get(n) {
  const r = await fetch(`${DIR}x/${String(n).padStart(2, '0')}.bin`); if (!r.ok) throw Er('net'); const b = await r.arrayBuffer();
  if (U.key) try { return await plain(b, U.key); } catch (e) {} return plain(b, await getK());
}

/* ---------- ঢোকা, বের হওয়া, অবস্থা ---------- */
const act = () => !!U && (U.st === 'active' || U.role === 'teacher'), tea = () => !!U && U.role === 'teacher';
const can = u => FREE.includes(u) || act();
const stOf = d => ({ name: d.name || '', phone: d.phone || '', st: d.st || 'pending', role: d.role || '' });
async function enter(r, o) {
  tok = r.idToken; exp = Date.now() + (+r.expiresIn - 120) * 1000; const anon = APP && !U ? JSON.parse(JSON.stringify(APP.S)) : rd(PK); U = null; keep({ uid: r.localId, rt: r.refreshToken, email: r.email, st: 'pending' });
  try {
    let d = await getU(); if (!d) { const z = { name: (o && o.name) || r.displayName || r.email.split('@')[0], phone: (o && o.phone) || '', email: r.email }; await mkU(z); d = z; }
    keep(stOf(d)); if (act()) await getK();
  } catch (e) { U = null; tok = ''; wr(AK, null); throw e; }
  /* এই ফোনে লগইনের আগে যা পড়া হয়েছে তা অ্যাকাউন্টে যায়, আর ফোনের খোলা খাতাটা খালি হয় (পরের জনের কাছে যেন না যায়) */
  const mine = rd(pkey()); let rem = null; try { rem = await getP(); } catch (e) {}
  const m = merge(merge(anon && steps(anon) || !mine && !rem ? anon : null, mine), rem), base = Object.assign({}, anon, mine, m); if (!m.t) base.t = 0; wr(pkey(), base); wr('asl-dirty', U.uid);
  if (anon) wr(PK, Object.assign({}, anon, { done: {}, box: {}, days: [], last: 0, rd: {}, me: null, rs: 0, t: 0 }));
}
function out() { U = null; tok = ''; up = null; clearTimeout(sT); sT = 0; wr(AK, null); wr('asl-dirty', null); }
/* সার্ভার বলল এই লগইন আর চলে না: ফোনের অগ্রগতি থেকে যায়, আবার লগইন করলে মিলে যায় */
function lost() { if (!U) return; const m = U.email; out(); wr('asl-note', 'gone'); wr('asl-mail', m); location.reload(); }
let chk = 0;
async function refresh(quiet) {
  if (!U) return ''; chk = Date.now(); const w = act(), r0 = tea();
  try {
    const d = await getU(); if (!U) return ''; if (!d) { await mkU({ name: U.name || U.email.split('@')[0], phone: U.phone || '', email: U.email }); return 'pending'; } keep(stOf(d));
    if (act()) { if (!U.key || !w) await getK(); } else if (U.key) keep({ key: undefined });
    if (act() !== w || tea() !== r0) { APP.home(); if (act() && !w && !APP.busy()) show('ok'); }
    return act() ? 'active' : U.st;
  } catch (e) { if (GONE.test(e.code)) { lost(); return ''; } if (!quiet) throw e; return ''; }
}

/* ---------- ভাষা ---------- */
const lang = () => (APP && APP.S.lang) || (rd(pkey()) || {}).lang || 'bn', li = () => ({ bn: 0, en: 1, nl: 2 })[lang()] || 0;
const X = {
  acc: ['অ্যাকাউন্ট', 'Account', 'Account'], in: ['লগইন', 'Log in', 'Inloggen'], new: ['নতুন অ্যাকাউন্ট', 'New account', 'Nieuw account'], x: ['বন্ধ করি', 'Close', 'Sluiten'],
  card: ['সব ইউনিট খুলতে অ্যাকাউন্ট লাগবে', 'You need an account for all units', 'Voor alle units is een account nodig'], cardp: ['ইউনিট {f} এখনই খোলা।', 'Unit {f} is open now.', 'Unit {f} is nu al open.'],
  wall: ['এই পাঠ অ্যাকাউন্ট দিয়ে খোলে', 'This lesson opens with an account', 'Deze les opent met een account'], wallp: ['অ্যাকাউন্ট খুলুন। শিক্ষক অনুমোদন দিলেই সব পাঠ খুলে যাবে।', 'Make an account. When the teacher approves it, all lessons open.', 'Maak een account. Als de docent het goedkeurt, gaan alle lessen open.'],
  have: ['আগেই অ্যাকাউন্ট আছে?', 'Already have an account?', 'Heeft u al een account?'], nohave: ['নতুন এসেছেন?', 'New here?', 'Nieuw hier?'],
  hi: ['স্বাগতম', 'Welcome', 'Welkom'], hip: ['নাম আর ইমেইল দিয়ে অ্যাকাউন্ট খুলুন। এই ফোনে যা পড়েছেন, তা অ্যাকাউন্টে জমা হবে।', 'Make an account with your name and email. What you studied on this phone goes into it.', 'Maak een account met uw naam en e-mail. Wat u op deze telefoon leerde, komt erin.'],
  back: ['আবার স্বাগতম', 'Welcome back', 'Welkom terug'], backp: ['যেখানে ছিলেন, সেখান থেকেই শুরু হবে।', 'You go on where you stopped.', 'U gaat verder waar u was.'],
  name: ['আপনার নাম', 'Your name', 'Uw naam'], namep: ['পূর্ণ নাম', 'Full name', 'Volledige naam'], ph: ['WhatsApp নম্বর (ইচ্ছা হলে)', 'WhatsApp number (optional)', 'WhatsApp-nummer (niet verplicht)'], em: ['ইমেইল', 'Email', 'E-mail'], pw: ['পাসওয়ার্ড', 'Password', 'Wachtwoord'], pw6: ['পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)', 'Password (6 characters or more)', 'Wachtwoord (minstens 6 tekens)'],
  see: ['পাসওয়ার্ড দেখুন', 'Show password', 'Toon wachtwoord'], hide: ['পাসওয়ার্ড লুকান', 'Hide password', 'Verberg wachtwoord'],
  who: ['আপনার নাম, নম্বর ও ইমেইল শুধু শিক্ষক দেখবেন।', 'Only the teacher sees your name, number and email.', 'Alleen de docent ziet uw naam, nummer en e-mail.'],
  mk: ['অ্যাকাউন্ট খুলুন', 'Make the account', 'Account maken'], wait: ['অপেক্ষা করুন…', 'Please wait…', 'Even geduld…'], fg: ['পাসওয়ার্ড ভুলে গেছেন?', 'Forgot your password?', 'Wachtwoord vergeten?'],
  rs: ['নতুন পাসওয়ার্ড', 'New password', 'Nieuw wachtwoord'], rsp: ['ইমেইল দিন। পাসওয়ার্ড বদলানোর একটা লিংক যাবে।', 'Give your email. A link to change the password will come.', 'Geef uw e-mail. U krijgt een link om het wachtwoord te wijzigen.'], snd: ['লিংক পাঠান', 'Send the link', 'Stuur de link'], bk: ['লগইনে ফিরি', 'Back to log in', 'Terug naar inloggen'],
  sent: ['ইমেইল দেখুন', 'Check your email', 'Kijk in uw e-mail'], sentp: ['এই ইমেইলে অ্যাকাউন্ট থাকলে পাসওয়ার্ড বদলানোর লিংক গেছে। না পেলে স্প্যাম ফোল্ডারেও দেখুন।', 'If this email has an account, the link is on its way. Look in the spam folder too.', 'Als dit e-mailadres een account heeft, is de link verstuurd. Kijk ook bij spam.'],
  pend: ['অনুমোদনের অপেক্ষায়', 'Waiting for approval', 'Wacht op goedkeuring'], pendp: ['শিক্ষক অনুমোদন দিলেই সব পাঠ খুলবে, আর কিছু করতে হবে না। ততক্ষণ ইউনিট {f} পড়ুন।', 'When the teacher approves, all lessons open by themselves. Until then, study unit {f}.', 'Als de docent goedkeurt, gaan alle lessen vanzelf open. Leer tot dan unit {f}.'],
  s1: ['অ্যাকাউন্ট', 'Account', 'Account'], s2: ['অনুমোদন', 'Approval', 'Goedkeuring'], s3: ['সব পাঠ', 'All lessons', 'Alle lessen'], wa: ['শিক্ষককে WhatsApp-এ জানাই', 'Tell the teacher on WhatsApp', 'Zeg het de docent via WhatsApp'], ck: ['অনুমোদন হয়েছে কি না দেখি', 'See if it is approved', 'Kijk of het goedgekeurd is'], notyet: ['এখনো অনুমোদন হয়নি। একটু পরে আবার দেখুন।', 'Not approved yet. Please look again later.', 'Nog niet goedgekeurd. Kijk later nog eens.'],
  more: ['বিস্তারিত', 'Details', 'Meer'], blk: ['অ্যাকাউন্টটি বন্ধ আছে', 'This account is closed', 'Dit account is gesloten'], blkp: ['ইউনিট {f} খোলা আছে। বাকি পাঠের জন্য শিক্ষকের সঙ্গে কথা বলুন।', 'Unit {f} is open. Talk to the teacher about the other lessons.', 'Unit {f} is open. Vraag de docent naar de andere lessen.'],
  on: ['সব পাঠ খোলা', 'All lessons open', 'Alle lessen open'], me: ['আমার অ্যাকাউন্ট', 'My account', 'Mijn account'], sv: ['অগ্রগতি অ্যাকাউন্টে জমা থাকে। অন্য ফোনে লগইন করলেও পাবেন।', 'Your progress is kept in the account, also on another phone.', 'Uw voortgang staat in het account, ook op een andere telefoon.'], ed: ['নাম ও নম্বর বদলাই', 'Change name and number', 'Naam en nummer wijzigen'], save: ['রেখে দিই', 'Save', 'Opslaan'], lo: ['লগআউট', 'Log out', 'Uitloggen'],
  f0: ['লগইন না করলে অগ্রগতি শুধু এই যন্ত্রে থাকে।', 'Without an account, progress stays on this device.', 'Zonder account blijft uw voortgang op dit apparaat.'], f1: ['অগ্রগতি আপনার অ্যাকাউন্টে জমা থাকে।', 'Progress is kept in your account.', 'Uw voortgang staat in uw account.'],
  tp: ['শিক্ষক-পাতা', "Teacher's page", 'Docentenpagina'], ok: ['ঠিক আছে', 'OK', 'Oké'], yes: ['আলহামদুলিল্লাহ, সব পাঠ খুলেছে', 'Alhamdulillah, all lessons are open', 'Alhamdulillah, alle lessen zijn open'], yesp: ['শিক্ষক আপনার অ্যাকাউন্টে অনুমোদন দিয়েছেন। ইন্টারনেট না থাকলেও এই ফোনে পাঠগুলো চলবে।', 'The teacher approved your account. The lessons also work on this phone without internet.', 'De docent heeft uw account goedgekeurd. De lessen werken op deze telefoon ook zonder internet.'],
  gone: ['আবার লগইন করুন', 'Please log in again', 'Log opnieuw in'], gonep: ['এই ফোনের লগইন আর চলছে না। আপনার অগ্রগতি হারায়নি।', 'The log-in on this phone has ended. Your progress is not lost.', 'Het inloggen op deze telefoon is verlopen. Uw voortgang is niet weg.'],
  eName: ['আপনার নাম লিখুন।', 'Write your name.', 'Schrijf uw naam.'], ePh: ['নম্বরটা ঠিক নেই, আবার দেখুন।', 'This number is not right.', 'Dit nummer klopt niet.'], eEm: ['ইমেইল ঠিকানাটা ঠিক নেই।', 'This email address is not right.', 'Dit e-mailadres klopt niet.'], eTy: ['ইমেইলের শেষটা কি {d} হবে? ঠিক করে আবার চাপুন।', 'Should the email end in {d}? Correct it and try again.', 'Moet het e-mailadres eindigen op {d}? Verbeter het en probeer opnieuw.'], ePw: ['পাসওয়ার্ড লিখুন।', 'Write the password.', 'Schrijf het wachtwoord.'], ePw6: ['পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের দিন।', 'Use 6 characters or more.', 'Gebruik minstens 6 tekens.'],
  eNo: ['ইমেইল বা পাসওয়ার্ড মেলেনি।', 'Email or password is wrong.', 'E-mail of wachtwoord klopt niet.'], eDup: ['এই ইমেইলে আগেই অ্যাকাউন্ট আছে। নিচে «লগইন» চাপুন।', 'This email already has an account. Press Log in below.', 'Dit e-mailadres heeft al een account. Tik hieronder op Inloggen.'], eMany: ['অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার করুন।', 'Too many tries. Please wait a while.', 'Te vaak geprobeerd. Wacht even.'], eNet: ['ইন্টারনেট পাওয়া যাচ্ছে না। সংযোগ দেখে আবার চেষ্টা করুন।', 'No internet. Check the connection and try again.', 'Geen internet. Controleer de verbinding en probeer opnieuw.'], eDis: ['অ্যাকাউন্টটি বন্ধ আছে। শিক্ষককে জানান।', 'This account is closed. Tell the teacher.', 'Dit account is gesloten. Zeg het de docent.'], eOth: ['কাজটা হলো না ({c})। একটু পরে আবার চেষ্টা করুন।', 'That did not work ({c}). Please try again later.', 'Dat lukte niet ({c}). Probeer het later opnieuw.']
};
const T = (k, o) => { let v = X[k][li()] || X[k][0]; for (const z in o) v = v.replace('{' + z + '}', o[z]); return v; };
const D = n => lang() === 'bn' ? String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]) : String(n), fr = () => ({ f: FREE.map(D).join(', ') });
const es = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const say = e => { const c = e.code || ''; return /^(INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND)/.test(c) ? T('eNo') : /^EMAIL_EXISTS/.test(c) ? T('eDup') : /^WEAK_PASSWORD/.test(c) ? T('ePw6') : /^(INVALID_EMAIL|MISSING_EMAIL)/.test(c) ? T('eEm') : /^(TOO_MANY|QUOTA|RESOURCE_EXHAUSTED)/.test(c) ? T('eMany') : /^USER_DISABLED/.test(c) ? T('eDis') : c === 'net' ? T('eNet') : T('eOth', { c: es(c || '?') }); };

/* ---------- চেহারা ---------- */
const sv = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  user: sv('<circle cx="12" cy="8.300" r="3.900"/><path d="M4.500 20.200c1.200-3.700 4-5.400 7.500-5.400s6.300 1.700 7.500 5.400"/>'), lock: sv('<rect x="5" y="10.500" width="14" height="9.700" rx="2.600"/><path d="M8.200 10.500V7.800a3.800 3.800 0 0 1 7.600 0v2.700"/>'),
  mail: sv('<rect x="3" y="5.500" width="18" height="13" rx="2.600"/><path d="M3.800 7.200l8.200 6 8.200-6"/>'), phone: sv('<rect x="6.500" y="2.800" width="11" height="18.400" rx="2.600"/><path d="M10.500 18h3"/>'), eye: sv('<path d="M2.500 12s3.500-6.500 9.500-6.500 9.500 6.500 9.500 6.500-3.500 6.500-9.500 6.500S2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>'),
  x: sv('<path d="M6 6l12 12M18 6L6 18"/>'), ok: sv('<path d="M5 12.500l4.500 4.500L19 7.500"/>'), clk: sv('<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>'), grp: sv('<circle cx="9" cy="8.500" r="3.300"/><path d="M2.800 19.500c.9-3.200 3.200-4.700 6.200-4.700s5.300 1.500 6.200 4.700M15.500 5.500a3.300 3.300 0 0 1 0 6M17.300 14.900c2 .6 3.300 2 3.900 4.600"/>'), bk: sv('<path d="M15 5l-7 7 7 7"/>')
};
let box = null, V = '', MSG = '', BUSY = 0, WHY = 0, prev = null;
const hero = (t, p, ic) => `<div class="ach"><span class="ar" aria-hidden="true">${ic || 'ع'}</span><b>${t}</b><p>${p}</p></div>`;
const fld = (n, l, ic, a, v) => `<label for="af-${n}">${l}</label><div class="acf">${I[ic]}<input id="af-${n}" name="${n}" ${a} value="${es(v || '')}"${MSG ? ' aria-describedby="acm"' : ''}>${n === 'pw' ? `<button type="button" class="eye" data-a="eye" aria-label="${T('see')}" aria-pressed="false">${I.eye}</button>` : ''}</div>`;
const EM = 'type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="you@example.com" maxlength="120"', PH = 'type="tel" inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX" maxlength="22"', NM = p => `autocomplete="name" maxlength="60" placeholder="${p}"`;
const msg = () => MSG ? `<div class="acm" id="acm" role="alert">${MSG}</div>` : '';
const btn = (t, a, c) => `<button type="button" class="${c || 'alt'}" data-a="${a}">${t}</button>`, sub = t => `<button class="go"${BUSY ? ' disabled' : ''}>${BUSY ? `<span class="spn" aria-hidden="true"></span>${T('wait')}` : t}</button>`, or = t => `<div class="aco"><span>${t}</span></div>`;
const trk = k => `<div class="act">${['s1', 's2', 's3'].map((s, i) => `<div class="${i < k ? 'dn' : i === k ? 'on' : ''}"><i>${i < k ? I.ok : D(i + 1)}</i>${T(s)}</div>`).join('')}</div>`;
const waL = () => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(`আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ।\nআমি Arabic Speaking Lab-এ অ্যাকাউন্ট খুলেছি। অনুগ্রহ করে অনুমোদন দিন।\nনাম: ${U.name}\nইমেইল: ${U.email}`);
const who = () => `<div class="acw"><span class="av">${es((U.name || U.email)[0] || '')}</span><div><b>${es(U.name)}</b><small>${es(U.email)}</small><span class="st ${act() ? 'a' : U.st === 'blocked' ? 'b' : 'p'}">${T(tea() ? 'tp' : act() ? 'on' : U.st === 'blocked' ? 'blk' : 'pend')}</span></div></div>`;
const VW = {
  wall: () => hero(T('wall'), T('wallp'), I.lock) + btn(T('new'), 'signup', 'go') + or(T('have')) + btn(T('in'), 'login'),
  signup: f => hero(T('hi'), T('hip')) + `<form data-f="signup" novalidate>${fld('name', T('name'), 'user', NM(T('namep')), f.name)}${fld('phone', T('ph'), 'phone', PH, f.phone)}${fld('email', T('em'), 'mail', EM, f.email)}${fld('pw', T('pw6'), 'lock', 'type="password" autocomplete="new-password" maxlength="100"', f.pw)}${msg()}<p class="sub">${T('who')}</p>${sub(T('mk'))}</form>` + or(T('have')) + btn(T('in'), 'login'),
  login: f => hero(T('back'), T('backp')) + `<form data-f="login" novalidate>${fld('email', T('em'), 'mail', EM, f.email)}${fld('pw', T('pw'), 'lock', 'type="password" autocomplete="current-password" maxlength="100"', f.pw)}<button type="button" class="lnk fg" data-a="reset">${T('fg')}</button>${msg()}${sub(T('in'))}</form>` + or(T('nohave')) + btn(T('new'), 'signup'),
  reset: f => hero(T('rs'), T('rsp')) + `<form data-f="reset" novalidate>${fld('email', T('em'), 'mail', EM, f.email)}${msg()}${sub(T('snd'))}</form>` + btn(T('bk'), 'login'),
  sent: () => hero(T('sent'), T('sentp'), I.mail) + btn(T('bk'), 'login', 'go'),
  pend: () => hero(T('pend'), T('pendp', fr()), I.clk) + trk(1) + msg() + `<a class="go wa" href="${es(waL())}" target="_blank" rel="noopener">${T('wa')}</a>` + `<button type="button" class="alt" data-a="check"${BUSY ? ' disabled' : ''}>${BUSY ? T('wait') : T('ck')}</button>` + btn(T('me'), 'me', 'lnk'),
  blk: () => hero(T('blk'), T('blkp', fr()), I.lock) + btn(T('me'), 'me', 'lnk'),
  me: () => who() + `<p class="sub">${T('sv')}</p>` + msg() + (tea() ? btn(T('tp'), 'teach', 'go') : act() || U.st === 'blocked' ? '' : btn(T('ck'), 'pend', 'go')) + btn(T('ed'), 'edit') + btn(T('lo'), 'out', 'lnk'),
  edit: f => `<h2>${T('ed')}</h2><form data-f="edit" novalidate>${fld('name', T('name'), 'user', NM(T('namep')), f.name == null ? U.name : f.name)}${fld('phone', T('ph'), 'phone', PH, f.phone == null ? U.phone : f.phone)}${msg()}${sub(T('save'))}</form>` + btn(T('me'), 'me', 'lnk'),
  ok: () => hero(T('yes'), T('yesp'), I.ok) + btn(T('ok'), 'x', 'go'), gone: () => hero(T('gone'), T('gonep'), I.lock) + btn(T('in'), 'login', 'go')
};
const vals = () => { const o = {}; if (box) box.querySelectorAll('input').forEach(i => { o[i.name] = i.value; }); return o; };
function draw(f) {
  if (!box) { prev = document.activeElement; box = document.createElement('div'); box.className = 'sh acs'; document.body.append(box); }
  f = f || vals(); if (!f.email) { const m = rd('asl-mail'); if (m) f.email = m; }
  box.innerHTML = `<div role="dialog" aria-modal="true" aria-label="${T('acc')}"><button type="button" class="ic cx" data-a="x" aria-label="${T('x')}">${I.x}</button>${VW[V](f)}</div>`;
  box.onclick = e => { if (e.target === box && !['signup', 'edit'].includes(V)) return shut(); const b = e.target.closest('[data-a]'); if (b) press(b.dataset.a, b); };
  const F = box.querySelector('form'); if (F) F.onsubmit = e => { e.preventDefault(); if (!BUSY) send(F.dataset.f, vals()); };
  const t = MSG && F ? box.querySelector('[name=pw]') || F.querySelector('input') : F ? [...F.querySelectorAll('input')].find(i => !i.value) || F.querySelector('input') : box.querySelector('.go, .alt'); if (t && !BUSY) t.focus({ preventScroll: true });
}
function show(v, f) { V = v === 'auto' ? (!U ? 'wall' : act() ? 'me' : U.st === 'blocked' ? 'blk' : 'pend') : v; if (!U && ['me', 'edit', 'pend', 'blk'].includes(V)) V = 'login'; MSG = ''; BUSY = 0; draw(f); }
function shut() { if (!box) return; box.remove(); box = null; MSG = ''; if (prev && prev.isConnected) prev.focus({ preventScroll: true }); }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && box) shut(); });
async function press(a, b) {
  if (a === 'x') return shut();
  if (a === 'eye') { const i = b.parentNode.querySelector('input'), s = i.type === 'password'; i.type = s ? 'text' : 'password'; b.setAttribute('aria-pressed', s); b.setAttribute('aria-label', T(s ? 'hide' : 'see')); return; }
  if (BUSY) return; if (a === 'teach') { shut(); return APP.go('teacher'); }
  if (a === 'check') { BUSY = 1; MSG = ''; draw(); try { const s = await refresh(); if (s === 'pending') MSG = T('notyet'); else if (s === 'blocked') V = 'blk'; else if (s) V = 'ok'; } catch (e) { MSG = say(e); } BUSY = 0; if (box && U) draw(); return; }
  if (a === 'out') { BUSY = 1; b.disabled = true; try { if (dirt || rd('asl-dirty')) await Promise.race([sync(), new Promise(r => setTimeout(r, 6000))]); } catch (e) {} out(); return location.reload(); }
  const f = vals(); show(a, { email: f.email, name: f.name, phone: f.phone });
}
const TY = { 'gmail.com': /^(gmial|gmal|gamil|gnail|gmai|gmil|gmaill|gemail|gimail)\.com$|^gmail\.(con|co|cm|om|comm|cim|vom)$/, 'yahoo.com': /^(yaho|yahooo|yhoo|yaoo)\.com$|^yahoo\.(con|cm|co)$/, 'hotmail.com': /^(hotmial|hotmal|hotmai)\.com$|^hotmail\.(con|cm|co)$/, 'outlook.com': /^(outlok|outloook)\.com$|^outlook\.(con|cm)$/ };
const num = s => (s || '').replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d+]/g, '');
function wrong(k, f) {
  if (k === 'signup' || k === 'edit') { if ((f.name || '').trim().length < 2) return T('eName'); const p = num(f.phone); if (p && !/^\+?\d{8,15}$/.test(p) || /^01/.test(p) && p.length !== 11) return T('ePh'); if (k === 'edit') return ''; }
  const m = (f.email || '').trim().toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(m)) return T('eEm'); if (k === 'signup') for (const d in TY) if (TY[d].test(m.split('@')[1])) return T('eTy', { d });
  if (k === 'reset') return ''; return !f.pw ? T('ePw') : k === 'signup' && f.pw.length < 6 ? T('ePw6') : '';
}
async function send(k, f) {
  MSG = wrong(k, f); if (MSG) return draw(f); BUSY = 1; draw(f); const email = (f.email || '').trim().toLowerCase(), name = (f.name || '').replace(/\s+/g, ' ').trim().slice(0, 60), phone = num(f.phone);
  try {
    if (k === 'reset') { await idt('sendOobCode', { requestType: 'PASSWORD_RESET', email }); wr('asl-mail', email); return show('sent'); }
    if (k === 'edit') { await commit({ update: { name: `${DB}/users/${U.uid}`, fields: enc({ name, phone }) }, updateMask: { fieldPaths: ['name', 'phone'] }, currentDocument: { exists: true } }); keep({ name, phone }); return show('me'); }
    const r = await idt(k === 'signup' ? 'signUp' : 'signInWithPassword', Object.assign({ email, password: f.pw, returnSecureToken: true }, k === 'signup' ? { displayName: name } : {}));
    await enter(Object.assign({ email }, r), { name, phone }); wr('asl-mail', null); wr('asl-note', act() ? '' : 'pend'); location.reload();
  } catch (e) { BUSY = 0; MSG = say(e); if (e.code === 'EMAIL_NOT_FOUND' && k === 'reset') { return show('sent'); } if (box) draw(f); }
}

/* ---------- শিক্ষক-পাতা: ডেটাবেসও শুধু শিক্ষককেই তালিকা দেয় ---------- */
let L = null, TB = 'pending', Q = '', PN = 0, tm = '', all = 0;
const cntP = async () => { const j = await fs(':runAggregationQuery', { method: 'POST', body: JSON.stringify({ structuredAggregationQuery: { structuredQuery: { from: [{ collectionId: 'users' }], where: { fieldFilter: { field: { fieldPath: 'st' }, op: 'EQUAL', value: { stringValue: 'pending' } } } }, aggregations: [{ alias: 'n', count: {} }] } }) }); return +j[0].result.aggregateFields.n.integerValue - (U.st === 'pending' ? 1 : 0); };
async function list() { const o = []; let p = ''; do { const j = await fs('/users?pageSize=300' + (p ? '&pageToken=' + encodeURIComponent(p) : '')); (j.documents || []).forEach(d => o.push(dec(d))); p = j.nextPageToken || ''; } while (p); return o.sort((a, b) => String(b.at).localeCompare(String(a.at))); }
const B = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]), dt = s => { const d = new Date(s); return isNaN(d) ? '' : `${B(d.getDate())} ${['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'][d.getMonth()]} ${B(d.getFullYear())}, ${B(d.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(/ ?(am|pm)/i, ''))} ${d.getHours() < 12 ? 'AM' : 'PM'}`; };
const setSt = (u, st) => commit({ update: { name: `${DB}/users/${u.id}`, fields: enc({ st }) }, updateMask: { fieldPaths: ['st'] }, updateTransforms: now('ok'), currentDocument: { exists: true } });
const waS = u => { let p = num(u.phone).replace(/^\+|^00/, ''); if (/^01\d{9}$/.test(p)) p = '88' + p; return p ? 'https://wa.me/' + p + '?text=' + encodeURIComponent(`আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ।\nArabic Speaking Lab-এ আপনার অ্যাকাউন্ট চালু হয়েছে, আলহামদুলিল্লাহ। অ্যাপটি খুললেই সব পাঠ পাবেন।`) : ''; };
function teach(A) {
  const S2 = { pending: 'অপেক্ষায়', active: 'চালু', blocked: 'বন্ধ' }, st = u => u.role === 'teacher' ? 'active' : u.st;
  const card = u => { const s = st(u), w = u._ok && waS(u); return `<div class="tc" data-u="${es(u.id)}"><b>${es(u.name)}</b><small>${es(u.email)}${u.phone ? ' · ' + es(u.phone) : ''}</small><small>${dt(u.at)}</small>${u._e ? `<div class="acm" role="alert">${u._e}</div>` : ''}<div class="tb">${u.role === 'teacher' ? '<span class="st a">শিক্ষক</span>' : u._b ? '<span class="sub">অপেক্ষা করুন…</span>' : s === 'active' ? `${w ? `<a class="alt" href="${es(w)}" target="_blank" rel="noopener">WhatsApp-এ জানাই</a>` : ''}<button class="alt" data-s="blocked">${u._q ? 'সত্যি বন্ধ করব?' : 'বন্ধ করি'}</button>` : `<button class="go g" data-s="active">${s === 'blocked' ? 'আবার চালু করি' : 'অনুমোদন দিই'}</button>${s === 'pending' ? `<button class="alt" data-s="blocked">${u._q ? 'সত্যি ফিরিয়ে দেব?' : 'ফিরিয়ে দিই'}</button>` : ''}`}</div></div>`; };
  const paint = () => {
    const N = { pending: 0, active: 0, blocked: 0 }; (L || []).forEach(u => { N[st(u)] = (N[st(u)] || 0) + 1; }); PN = N.pending;
    const q = Q.trim().toLowerCase(), R = (L || []).filter(u => q ? `${u.name} ${u.email} ${u.phone}`.toLowerCase().includes(q) : st(u) === TB || u._ok === TB);
    A.querySelector('#tl').innerHTML = `<div class="sg2" role="group">${Object.keys(S2).map(k => `<button data-t="${k}" class="${TB === k && !q ? 'on' : ''}" aria-pressed="${TB === k && !q}">${S2[k]} ${B(N[k])}</button>`).join('')}</div>${tm ? `<div class="acm" role="alert">${tm}</div>` : ''}${!q && TB === 'pending' && N.pending > 1 ? `<button class="alt al" data-all>${all ? `সত্যি ${B(N.pending)} জনকেই অনুমোদন দেব?` : `সবাইকে অনুমোদন (${B(N.pending)} জন)`}</button>` : ''}${R.map(card).join('') || `<p class="sub mt0">${q ? 'এই নামে কেউ নেই।' : TB === 'pending' ? 'এখন কেউ অপেক্ষায় নেই।' : 'এখানে কেউ নেই।'}</p>`}`;
  };
  const one = async (u, s) => { u._b = 1; u._e = ''; u._q = 0; paint(); try { await setSt(u, s); u._ok = s === 'active' ? st(u) : ''; u.st = s; } catch (e) { u._e = say(e); } u._b = 0; paint(); };
  A.innerHTML = `<div class="hero un"><nav><button class="ic" id="bk" aria-label="ফিরে যাই">${I.bk}</button><b>Arabic Speaking Lab</b><button class="ic" id="rf" aria-label="আবার আনি">${sv('<path d="M19.500 12a7.500 7.500 0 1 1-2.200-5.300M19.500 4v4.200h-4.200"/>')}</button></nav><h1>শিক্ষক-পাতা</h1></div><main class="hm tp"><input id="tq" type="search" placeholder="নাম, ইমেইল বা নম্বর দিয়ে খুঁজুন" aria-label="খুঁজুন" value="${es(Q)}"><div id="tl"><p class="sub">আনছি…</p></div></main>`;
  A.querySelector('#bk').onclick = () => APP.go(''); A.querySelector('#rf').onclick = load; A.querySelector('#tq').oninput = e => { Q = e.target.value; if (L) paint(); };
  A.querySelector('#tl').onclick = async e => {
    const t = e.target.closest('[data-t]'); if (t) { TB = t.dataset.t; Q = ''; all = 0; A.querySelector('#tq').value = ''; L.forEach(u => { u._ok = ''; u._q = 0; }); return paint(); }
    if (e.target.closest('[data-all]')) { if (!all) { all = 1; return paint(); } all = 0; for (const u of L.filter(u => st(u) === 'pending')) await one(u, 'active'); return; }
    const s = e.target.closest('[data-s]'); if (!s) return; const u = L.find(z => z.id === s.closest('.tc').dataset.u); if (s.dataset.s === 'blocked' && !u._q) { u._q = 1; return paint(); } one(u, s.dataset.s);
  };
  async function load() { tm = ''; try { const n = await list(); if (!A.querySelector('#tl')) return; L = n; paint(); } catch (e) { tm = say(e); if (A.querySelector('#tl')) paint(); } }
  if (L) paint(); load();
}

/* ---------- অ্যাপের সঙ্গে জোড়া ---------- */
const badge = () => `<span class="lk" aria-hidden="true">${I.lock}</span>`;
window.ACC = {
  key: pkey(), can, dirty: () => dirty(), get, show, merge, inflate, isT: tea, teach, badge, foot: t => t.replace(/([।.]) .*$/, '$1 ') + T(U ? 'f1' : 'f0'),
  head: () => `<button class="ic ab0" data-acc="auto" aria-label="${T(U ? 'me' : 'in')}">${I.user}${tea() && PN ? `<i>${B(PN)}</i>` : ''}</button>`,
  card: () => tea() ? `<button class="acd" data-acc="teach"><span class="ci">${I.grp}</span><span><b>${T('tp')}</b><small>${PN ? `${B(PN)} জন অনুমোদনের অপেক্ষায়` : 'এখন কেউ অপেক্ষায় নেই'}</small></span></button>` : act() ? '' : U ? `<button class="acd" data-acc="auto"><span class="ci">${U.st === 'blocked' ? I.lock : I.clk}</span><span><b>${T(U.st === 'blocked' ? 'blk' : 'pend')}</b><small>${T('more')}</small></span></button>`
    : `<div class="acd"><span class="ci">${I.lock}</span><span><b>${T('card')}</b><small>${T('cardp', fr())}</small><span class="cb"><button class="go" data-acc="signup">${T('new')}</button><button class="alt" data-acc="login">${T('in')}</button></span></span></div>`,
  wire: r => r.querySelectorAll('[data-acc]').forEach(b => { b.onclick = () => b.dataset.acc === 'teach' ? APP.go('teacher') : show(b.dataset.acc === 'auto' && !U ? 'login' : b.dataset.acc); }),
  boot(app) {
    APP = app; const n = rd('asl-note'); wr('asl-note', null); if (n && VW[n] && (n !== 'pend' || U && !act())) setTimeout(() => show(n), 300);
    if (!U) return; if (rd('asl-dirty') === U.uid) dirt = 1;
    refresh(1).then(() => { if (U) sync(1); if (tea()) cntP().then(c => { if (c !== PN) { PN = c; APP.home(); } }, () => {}); });
    window.addEventListener('online', () => { if (U && dirt) sync(); });
    document.addEventListener('visibilitychange', () => { if (!U) return; if (document.visibilityState === 'hidden') { if (dirt) sync(); } else if (Date.now() - chk > (act() ? 6e5 : 15000)) refresh(1); });
  }
};
})();

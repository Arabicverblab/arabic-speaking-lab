/* Arabic Speaking Lab — ইউনিট ১ নমুনা */
{
const B = window.BOOK, E = window.EX, $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bnNum = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const IC = {
  spk: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M15.5 8.5a4.5 4.5 0 010 7" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>',
  rep: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12a8 8 0 0114-5l2 2"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 01-14 5l-2-2"/><path d="M4 20v-5h5"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  lock: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5M8 7h7"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12l5 5L20 7"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M15 5l-7 7 7 7"/></svg>',
  flag: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 11l2 2 4-4"/><rect x="4" y="3" width="16" height="18" rx="2"/></svg>',
  loop: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12a8 8 0 0114-5l2 2"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 01-14 5l-2-2"/><path d="M4 20v-5h5"/></svg>'
};

/* ---------- storage ---------- */
const KEY = 'asl-v2';
let S = null;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!S) { S = { it: {} }; try { const o = JSON.parse(localStorage.getItem('asl-u1-v1')); if (o) { (o.les || []).forEach((l, i) => { S.it[i] = l; }); if (o.test && o.test.res) S.it[3] = { t: o.test, done: 1, score: [o.test.res.total, 60] }; S.rate = o.rate; S.voice = o.voice; S.open = o.open; } } catch (e) {} }
S.it = S.it || {}; S.rate = S.rate || 0.85; S.drill = S.drill || {}; S.days = S.days || [];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const IS = n => { const l = S.it[n] = S.it[n] || {}; l.ex = l.ex || {}; l.seen = l.seen || {}; l.tick = l.tick || {}; l.txt = l.txt || {}; return l; };
const LS = IS;
const T1 = () => { const s = IS(3); s.t = s.t || {}; return s.t; };
let cur = { les: -1, sec: 0 };
/* ---------- speech ---------- */
const syn = window.speechSynthesis;
let voices = [], arVoices = [], playing = null;
function loadVoices() {
  if (!syn) return;
  voices = syn.getVoices(); arVoices = voices.filter(v => /^ar/i.test(v.lang));
}
if (syn) { loadVoices(); syn.onvoiceschanged = () => { loadVoices(); fillVoices(); renderNotice(); }; }
const voiceOK = () => !!syn && arVoices.length > 0;
const FV = /female|woman|zariyah|salma|laila|layla|hoda|mariam|amina|fatima|sana|reem|amira|zeina|hala|noura|ar-xa-x-arc|ar-xa-x-arz/i, MV = /\bmale\b|hamed|naayf|shakir|tarik|maged|hamdan|omar|ahmed|bassel|moaz|taim|ar-xa-x-ard|ar-xa-x-are/i;
const REGN = { SA: 'সৌদি আরব', EG: 'মিশর', AE: 'আমিরাত', XA: 'আরবি (সাধারণ)', JO: 'জর্ডান', KW: 'কুয়েত', QA: 'কাতার', BH: 'বাহরাইন', OM: 'ওমান', MA: 'মরক্কো', DZ: 'আলজেরিয়া', TN: 'তিউনিসিয়া', LB: 'লেবানন', SY: 'সিরিয়া', IQ: 'ইরাক', LY: 'লিবিয়া', YE: 'ইয়েমেন', '': 'আরবি (অঞ্চল উল্লেখ নেই)' };
const regOf = v => ((v.lang || '').split(/[-_]/)[1] || '').toUpperCase();
const regs = () => [...new Set(arVoices.map(regOf))];
const curReg = () => { const R = regs(); if (S.reg === 'all') return 'all'; if (S.reg && R.includes(S.reg)) return S.reg; return R.includes('SA') ? 'SA' : 'all'; };
const rv = () => { const g = curReg(); const L = g === 'all' ? arVoices : arVoices.filter(v => regOf(v) === g); return L.length ? L : arVoices; };
function baseVoice() { const L = rv(); return L.find(v => v.voiceURI === S.voice) || L[0]; }
function pickVoice(g) {
  const L = rv();
  if (g === 'f') return L.find(v => v.voiceURI === S.voiceF) || L.find(v => FV.test(v.name + ' ' + v.voiceURI) && !/\bmale\b/i.test(v.name)) || baseVoice();
  return L.find(v => v.voiceURI === (S.voiceM || S.voice)) || L.find(v => MV.test(v.name + ' ' + v.voiceURI) && !/female/i.test(v.name)) || baseVoice();
}
const twoVoices = () => { const a = pickVoice('m'), b = pickVoice('f'); return !!(a && b && a !== b); };
const FEMRE = /مَرْيَمُ|الْأُمُّ|الْجَدَّةُ|أُمِّي|الْبَائِعَةُ|الْمُوَظَّفَةُ|الصَّيْدَلَانِيَّةُ|فَاطِمَةُ|خَدِيجَةُ|عَائِشَةُ|زَيْنَبُ|سَارَةُ|الْأُخْتُ|الطَّبِيبَةُ|الْخَالَةُ|الْعَمَّةُ|الْجَارَةُ|الْمُعَلِّمَةُ/;
const gOf = nm => FEMRE.test(nm) ? 'f' : 'm';
const clean = t => t.replace(/[…]/g, ' ').replace(/\s*\([٠-٩][٠-٩،\s]*\)/g, '').replace(/\s+—\s+/g, '، ').trim();
function say(text, o = {}) {
  return new Promise(res => {
    if (!syn) { toast('এই ব্রাউজারে কথা বলার সুবিধা নেই। Chrome-এ খুলুন।'); return res(false); }
    if (!voiceOK()) { toast('ফোনে আরবি কণ্ঠ পাওয়া যায়নি। ওপরের সাউন্ড বোতাম দেখুন।'); }
    if (window.SAUDI) text = SAUDI.sayText(text);
    const u = new SpeechSynthesisUtterance(clean(text));
    const g = o.g || S.gdef || 'm', v = pickVoice(g); if (v) u.voice = v;
    let p = o.pitch || 1; if (g === 'f' && twoVoices()) p = Math.min(p, 1.05);
    u.lang = v ? v.lang : 'ar-SA'; u.rate = o.rate || S.rate; u.pitch = p;
    let done = false; const fin = ok => { if (!done) { done = true; res(ok); } };
    u.onend = () => fin(true); u.onerror = () => fin(false);
    setTimeout(() => fin(true), 4000 + text.length * 250);
    syn.speak(u);
  });
}
function speak(text, o) { stopAll(); return say(text, o); }
function stopAll() { if (playing) playing.stop = true; playing = null; if (syn) syn.cancel(); $('#stopb').classList.remove('on'); document.querySelectorAll('.playing').forEach(e => e.classList.remove('playing')); }
const wait = ms => new Promise(r => setTimeout(r, ms));
/* seq: [{text, el, pitch, pause}] ; shadow = leave time to repeat */
async function playSeq(seq, shadow) {
  stopAll(); const run = { stop: false }; playing = run; $('#stopb').classList.add('on');
  for (const it of seq) {
    if (run.stop) break;
    if (it.el) { it.el.classList.add('playing'); it.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    if (it.before) await it.before();
    if (run.stop) break;
    if (it.text) await say(it.text, { pitch: it.pitch, g: it.g });
    if (it.el) it.el.classList.remove('playing');
    if (run.stop) break;
    await wait(shadow ? 900 + clean(it.text || '').length * 85 : (it.pause || 350));
  }
  if (playing === run) { playing = null; $('#stopb').classList.remove('on'); }
}
$('#stopb').onclick = stopAll;
const PITCH = { 'مَرْيَمُ': 1.2 };
const pitchOf = n => PITCH[n] || 0.92;

/* ---------- small helpers ---------- */
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200); }
function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
function shuf(arr, seed) { const a = arr.map((x, i) => [x, i]); let h = hash(seed); for (let i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const spkBtn = (t, sm) => `<button class="spk${sm ? ' sm' : ''}" data-say="${esc(t)}" aria-label="শুনুন">${IC.spk}</button>`;
const arDiv = (t, c = '') => `<div class="ar ${c}" lang="ar" data-say="${esc(t)}">${esc(t)}</div>`;
const bnSplit = s => s.split(/\s+—\s+/);
app.addEventListener('click', e => {
  if (e.target.closest('[data-next]')) { $('#nextb').click(); scrollTo(0, 0); return; }
  const s = e.target.closest('[data-say]'), w = e.target.closest('.w');
  if (s && s.classList.contains('hid')) { s.classList.remove('hid'); return; }
  const blur = s && document.body.classList.contains('noar') && !s.classList.contains('peek');
  if (w && !blur && window.WGL) { WGL.show(w, s && !s.classList.contains('spk') ? s : null); return; }
  if (!s) return;
  if (document.body.classList.contains('noar')) s.classList.add('peek');
  const el = s.closest('.line,.bub,.snt'); stopAll(); if (el) el.classList.add('playing');
  say(s.dataset.say, { pitch: s.dataset.pitch ? +s.dataset.pitch : 1, g: s.dataset.g }).then(() => el && el.classList.remove('playing'));
});

/* ---------- notice ---------- */
function noticeHTML() {
  if (voiceOK()) return '';
  return `<div class="notice" id="vnote"><b>ফোনে আরবি কণ্ঠ পাওয়া যায়নি।</b> অ্যাপের সব বাক্য ফোনের নিজস্ব আরবি কণ্ঠে শোনা যায়। চালু করতে:
  <ol><li>Android-এ: Settings → System → Languages &amp; input → Text-to-speech output।</li><li>Preferred engine: Speech Services by Google। এর পাশের সেটিং থেকে Install voice data → العربية (Arabic) নামিয়ে নিন।</li><li>পাতাটি Chrome ব্রাউজারে খুলুন এবং একবার রিলোড করুন।</li></ol>
  <span class="small">Claude অ্যাপের ভেতরের দর্শক অনেক সময় শব্দ চালায় না। তখন লিংকটি Chrome-এ খুলুন।</span></div>`;
}
function renderNotice() { const n = $('#vnote'); if (n && voiceOK()) n.remove(); }

/* ---------- settings ---------- */
function fillVoices() {
  const rg = $('#vreg'); if (rg) { const R = regs(); rg.innerHTML = (R.length > 1 ? '<option value="all">সব অঞ্চল</option>' : '') + R.map(x => `<option value="${x}">${REGN[x] || x}${x ? ' (ar-' + x + ')' : ''}</option>`).join('') || '<option>আরবি কণ্ঠ নেই</option>'; rg.value = curReg() === 'all' && R.length === 1 ? R[0] : curReg(); }
  ['m', 'f'].forEach(g => { const sel = $('#vsel' + g); if (!sel) return;
    sel.innerHTML = rv().length ? rv().map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('') : '<option>আরবি কণ্ঠ নেই</option>';
    const v = pickVoice(g); if (v) sel.value = v.voiceURI; });
  document.querySelectorAll('[name=gdef]').forEach(r => r.checked = r.value === (S.gdef || 'm'));
  $('#vinfo').textContent = !syn ? 'এই ব্রাউজারে কথা বলার সুবিধা নেই।' : !arVoices.length ? 'ফোনে কোনো আরবি কণ্ঠ পাওয়া যায়নি। প্রথম পাতার লাল বক্সের ধাপগুলো দেখুন।'
    : `ফোনে ${bnNum(arVoices.length)}টি আরবি কণ্ঠ পাওয়া গেছে।` + (twoVoices() ? ' সংলাপে পুরুষ চরিত্র পুরুষ কণ্ঠে, নারী চরিত্র নারী কণ্ঠে বলবে।' : ' পুরুষ ও নারী কণ্ঠে একই কণ্ঠ বাছাই করা আছে; তাই নারী চরিত্রের গলা একটু উঁচু করে বাজবে। আলাদা কণ্ঠ থাকলে নিচে বেছে নিন।');
}
$('#setb').onclick = () => { fillVoices(); $('#rate').value = S.rate; $('#ratev').textContent = S.rate; $('#openall').checked = !!S.open; $('#resetb').textContent = 'সব অগ্রগতি মুছুন'; $('#setd').showModal(); };
$('#setx').onclick = () => $('#setd').close();
$('#vreg').onchange = e => { S.reg = e.target.value; S.voiceM = S.voiceF = ''; save(); fillVoices(); speak('السَّلَامُ عَلَيْكُمْ. كَيْفَ حَالُكَ؟', { g: 'm' }); };
document.querySelectorAll('[name=lang]').forEach(r => { r.checked = r.value === (S.lang || 'bn'); r.onchange = () => { S.lang = r.value; save(); toast('ভাষা বদলাতে পাতাটি আবার খুলছে…'); setTimeout(() => location.reload(), 400); }; });
document.querySelectorAll('[name=armode]').forEach(r => { r.checked = r.value === (S.armode || 'fusha'); r.onchange = () => { S.armode = r.value; save(); if (window.SAUDI) SAUDI.apply(); else route(); }; });
document.querySelectorAll('[name=fs]').forEach(r => r.onchange = () => { S.fs = +r.value; save(); applyFs(); });
function applyFs() { document.documentElement.style.setProperty('--z', S.fs || 1.15); document.querySelectorAll('[name=fs]').forEach(r => r.checked = +r.value === (S.fs || 1.15)); }
applyFs();
$('#vselm').onchange = e => { S.voiceM = e.target.value; save(); fillVoices(); };
$('#vself').onchange = e => { S.voiceF = e.target.value; save(); fillVoices(); };
document.querySelectorAll('[name=gdef]').forEach(r => r.onchange = () => { S.gdef = r.value; save(); });
$('#rate').oninput = e => { S.rate = +e.target.value; $('#ratev').textContent = S.rate; save(); };
$('#vtestm').onclick = () => speak('السَّلَامُ عَلَيْكُمْ. أَنَا أَحْمَدُ. هَذَا كِتَابِي.', { g: 'm', pitch: 0.95 });
$('#vtestf').onclick = () => speak('وَعَلَيْكُمُ السَّلَامُ. أَنَا مَرْيَمُ. هَذِهِ حَقِيبَتِي.', { g: 'f', pitch: 1.2 });
$('#openall').onchange = e => { S.open = e.target.checked; save(); route(); };
$('#resetb').onclick = e => { const b = e.target; if (b.dataset.sure) { S = { it: {}, rate: S.rate, voice: S.voice, voiceM: S.voiceM, voiceF: S.voiceF, gdef: S.gdef, reg: S.reg, fs: S.fs, lang: S.lang, armode: S.armode, hideAr: S.hideAr, hideBn: S.hideBn, drill: {}, days: [] }; save(); $('#setd').close(); route(); toast('অগ্রগতি মুছে ফেলা হয়েছে।'); } else { b.dataset.sure = 1; b.textContent = 'নিশ্চিত? আবার চাপুন'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'সব অগ্রগতি মুছুন'; }, 4000); } };
$('#homeb').onclick = () => { location.hash = 'home'; };

/* ---------- lesson structure ---------- */
const GRAM = ['هَذَا / هَذِهِ; মাফউল বিহি', 'أَنَا / أَنْتَ / أَنْتِ', "ই'রাবের তিন অবস্থা; হরফে জার"];
const SECS = [
  ['goals', 'أَهْدَافُ الدَّرْسِ', 'লক্ষ্য', 'শুরুতে পড়ুন; শেষে আত্মমূল্যায়নের সঙ্গে মিলিয়ে দেখুন।'],
  ['remember', 'أَتَذَكَّرُ', 'মনে করি', 'বাংলা দেখে মুখে আরবিতে বলুন, তারপর উত্তর দেখে ও শুনে মিলিয়ে নিন।'],
  ['know', 'أَتَعَرَّفُ', 'পরিচিত হই', 'সম্ভব হলে আসল জিনিসটি দেখিয়ে বা ধরে বলুন। প্রতিটি বাক্য শুনে জোরে বলুন।'],
  ['do', 'أَفْعَلُ وَأَقُولُ', 'করি ও বলি', 'কাজটি সত্যিই করুন, আর করার সময় বাক্যটি জোরে বলুন। «শুনি ও বলি» চাপলে প্রতিটি বাক্যের পরে বলার সময় দেওয়া হবে।'],
  ['qa', 'أَسْأَلُ وَأُجِيبُ', 'প্রশ্নোত্তর', 'প্রশ্ন শুনুন, আগে নিজে উত্তর বলুন, তারপর নমুনা উত্তর দেখুন। শেষে নিজের জীবন থেকে উত্তর দিন।'],
  ['cmd', 'الْأَمْرُ وَالنَّهْيُ', 'আদেশ-নিষেধ', 'কাউকে (বা কল্পনায়) নির্দেশ দিন; পুরুষ ও নারী দুই রূপই বলুন।'],
  ['req', 'الطَّلَبُ وَالِاسْتِجَابَةُ', 'অনুরোধ', 'একবার অনুরোধকারী, একবার উত্তরদাতা হয়ে বলুন। একটি পাশ লুকিয়ে নিজে বলুন।'],
  ['dlg', 'الْحِوَارُ', 'সংলাপ', 'দুই চরিত্রের অংশই জোরে পড়ুন। তারপর একটি চরিত্র বেছে নিন: অন্য চরিত্রের লাইন অ্যাপ বলবে, আপনার লাইন আপনি বলবেন।'],
  ['read', 'أَقْرَأُ', 'পড়ি', 'জোরে পড়ুন। কোনো শব্দ ছুঁলে তার অর্থ আসবে, বাক্য চেপে ধরলে পুরো বাক্যের অর্থ। তারপর প্রশ্নের উত্তর দিন ও «নিজের কথা বলি» মুখে করুন।'],
  ['rule', 'قَاعِدَةٌ صَغِيرَةٌ', 'ব্যাকরণ', 'সারণি দেখে নিজে তিনটি উদাহরণ বানিয়ে জোরে বলুন।'],
  ['vocab', 'جَدْوَلُ الْمُفْرَدَاتِ وَالْأَفْعَالِ', 'শব্দছক', 'প্রতিদিন একবার জোরে পড়ুন; ক্রিয়া হরফে জারসহ মুখস্থ করুন।'],
  ['ex', 'التَّدْرِيبَاتُ', 'অনুশীলনী', 'আগে নিজে করুন। প্রতিটি উত্তরে ছোঁয়ার সঙ্গে সঙ্গে ঠিক-ভুল দেখা যাবে; প্রথম চেষ্টাই নম্বরে গোনা হয়।'],
  ['write', 'أَكْتُبُ', 'লিখি', 'নমুনা না দেখে আগে নিজে লিখুন; লেখা জোরে পড়ে শুধরে নিন, তারপর নমুনার সঙ্গে মেলান।'],
  ['apply', 'أُطَبِّقُ فِي حَيَاتِي', 'প্রয়োগ', 'পাঠ শেষের পরের দিনগুলোতে কাজগুলো সত্যিই করুন, তারপর টিক দিন।'],
  ['self', 'أَقِيسُ نَفْسِي', 'আত্মমূল্যায়ন', 'যা পারেন তাতে টিক দিন; বাকিগুলোর অংশ আবার পড়ুন।'],
  ['extra', 'حِوَارَاتٌ إِضَافِيَّةٌ', 'বাড়তি সংলাপ', 'বইয়ের বাইরের নতুন সংলাপ, এই পাঠের শব্দ ও ব্যাকরণ দিয়ে লেখা। পুরোটা শুনুন, তারপর একটি চরিত্র বেছে নিজে বলুন।'],
  ['drill', 'نَتَكَلَّمُ', 'বলার ল্যাব', 'পাঠের সব বাক্য দিয়ে বলার চর্চা। বাংলা দেখে আরবিতে বলুন, অথবা শুনে হুবহু বলুন; তারপর মিলিয়ে নিন। না পারা বাক্য দফার শেষে আবার আসবে।']
];
const secsOf = i => SECS.filter(s => (s[0] !== 'remember' || B.lessons[i].remember) && (s[0] !== 'extra' || (window.EXTRA || {})[i]));
const unlocked = i => S.open || i === 0 || !!LS(i - 1).done;
const testUnlocked = () => S.open || !!LS(2).done;
function autoBlocks(i) { /* keys of auto-graded blocks in a lesson */
  const X = E.L[i], k = ['know-q', 'read-a', 'read-b'];
  X.ex.forEach((b, j) => { if (b.k !== 'open') k.push('ex' + j); });
  X.write.ord.forEach((_, j) => k.push('w' + j)); return k;
}
function lessonProgress(i) {
  const l = LS(i), secs = secsOf(i), seen = secs.filter(s => l.seen[s[0]]).length;
  return l.done ? 1 : seen / secs.length * 0.9;
}
function lessonScore(i) { const l = LS(i); let a = 0, m = 0; Object.values(l.ex).forEach(x => { a += x.s; m += x.m; }); return [a, m]; }

/* ---------- home ---------- */

/* ---------- instructions as a popup ---------- */
function popTips(id) {
  const sec = app.querySelector('section.sec'), body = $('#body'); if (!sec || !body) return;
  const parts = [], isGoals = !!body.querySelector(':scope > .ghero');
  const d = sec.querySelector('details.how'); if (d) { const c = d.querySelector('div'); if (c && c.textContent.trim() && !isGoals) parts.push(`<div class="tipp">${c.innerHTML}</div>`); d.remove(); }
  body.querySelectorAll(':scope > .ghero, :scope > .goals').forEach(e => { parts.push(e.outerHTML); }); /* লক্ষ্য পাতাতেও থাকে, নইলে বার্তা বন্ধ করলে পাতা ফাঁকা দেখায় */
  body.querySelectorAll(':scope > p.cue, :scope > div.how, :scope > p.how').forEach(e => { parts.push(`<div class="tipp">${e.querySelector('span') && e.classList.contains('cue') ? e.querySelector('span').innerHTML : e.innerHTML}</div>`); e.remove(); });
  if (!parts.length) return;
  const sh = sec.querySelector('.sh');
  if (sh) sh.insertAdjacentHTML('beforeend', `<button class="tipb" type="button">${IC.info}<span>${isGoals ? 'লক্ষ্য' : 'নির্দেশনা'}</span></button>`);
  const ov = document.createElement('div'); ov.className = 'tipov'; ov.hidden = true;
  ov.innerHTML = `<div class="tipm" role="dialog" aria-modal="true"><div class="tipt">${IC.info}<b>${isGoals ? 'এই পাঠ শেষে আমি পারব' : 'নির্দেশনা'}</b></div><div class="tipc">${parts.join('')}</div><button class="btn p tipok" type="button">ঠিক আছে</button></div>`;
  app.appendChild(ov);
  const open = () => { ov.hidden = false; }, close = () => { ov.hidden = true; S.tips = S.tips || {}; S.tips[id] = 1; save(); };
  ov.querySelector('.tipok').onclick = close;
  ov.onclick = e => { if (e.target === ov) close(); };
  const tb = sec.querySelector('.tipb'); if (tb) tb.onclick = open;
  if (!(S.tips || {})[id]) open();
}
/* ---------- lesson ---------- */
function renderLesson() {
  const i = cur.les, l = B.lessons[i], secs = secsOf(i);
  if (cur.sec >= secs.length) cur.sec = 0;
  const st = LS(i); st.last = cur.sec; st.seen[secs[cur.sec][0]] = 1; save();
  const s = secs[cur.sec];
  app.innerHTML = `<div class="lhead"><div class="ar" lang="ar">${esc(l.ar)}</div><p>${esc(l.bn)}</p></div>
  ${stepsNav(secs.map(x => [x[0], x[2]]), cur.sec, st.seen)}
  ${cur.sec === 0 ? noticeHTML() : ''}
  <section class="sec" id="sec">${secHead(s[0], s[1], s[2], s[3])}<div id="body"></div></section>${nextCard(secs[cur.sec + 1] && [secs[cur.sec + 1][0], secs[cur.sec + 1][2]])}`;
  app.querySelectorAll('#steps button').forEach(b => b.onclick = () => { stopAll(); cur.sec = +b.dataset.k; renderLesson(); });
  const on = app.querySelector('#steps .on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  R[s[0]]($('#body'), i, l, E.L[i]);
  popTips('L' + i + '-' + s[0]);
  $('#navb').hidden = false;
  $('#prevb').disabled = cur.sec === 0; $('#navt').textContent = `${bnNum(cur.sec + 1)}/${bnNum(secs.length)}`;
  $('#nextb').textContent = cur.sec === secs.length - 1 ? 'ইউনিটে ফিরুন' : 'পরের অংশ';
  $('#prevb').onclick = () => { stopAll(); cur.sec--; renderLesson(); };
  $('#nextb').onclick = () => { stopAll(); if (cur.sec === secs.length - 1) location.hash = 'unit-0'; else { cur.sec++; renderLesson(); } };
  decorate(location.hash.slice(1));
  scrollTo(0, 0);
}
const stepsNav = (L, c, seen) => `<nav class="steps" id="steps">${L.map(([key, lab], k) => `<button data-k="${k}" class="${k === c ? 'on' : ''} ${seen[key] ? 'seen' : ''}"><span class="si">${ART.sec(key, 22)}${seen[key] && k !== c ? `<i class="ck">${IC.check}</i>` : ''}</span><span class="sl">${bnNum(k + 1)}. ${lab}</span></button>`).join('')}</nav><div class="stepbar"><i style="width:${Math.round(L.filter(([key]) => seen[key]).length / L.length * 100)}%"></i></div>`;
const secHead = (key, ar, bn, how) => `<div class="sh"><span class="shi">${ART.sec(key, 30)}</span><div class="sht"><span class="ar" lang="ar">${ar}</span><b>${bn}</b></div></div>${how ? `<details class="how"><summary><span class="hi">${IC.info}</span>কীভাবে অনুশীলন করব</summary><div>${how}</div></details>` : ''}`;
const GI = t => /শুন/.test(t) ? 'know' : /প্রশ্ন|জিজ্ঞেস|উত্তর/.test(t) ? 'qa' : /সংলাপ|কথোপকথন/.test(t) ? 'dlg' : /আদেশ|নিষেধ|অনুরোধ/.test(t) ? 'cmd' : /পড়/.test(t) ? 'read' : /লিখ/.test(t) ? 'write' : /নাম|শব্দ/.test(t) ? 'vocab' : /করতে করতে|কাজ/.test(t) ? 'do' : /বল/.test(t) ? 'drill' : 'goals';
const goalsHTML = (n, list) => `<div class="ghero"><span class="gart">${ART.icon(n, 'lesson', 52)}</span><div><b>এই পাঠ শেষে আমি পারব</b><small>${bnNum(list.length)}টি লক্ষ্য · শেষে «আত্মমূল্যায়ন»-এ মিলিয়ে দেখুন</small></div></div><div class="goals">${list.map((t, k) => `<div class="goal"><span class="gi">${ART.sec(GI(t), 26)}</span><span class="gn">${bnNum(k + 1)}</span><div class="gt">${t}</div></div>`).join('')}</div>`;
const lineHTML = (n, ar, bn, cls = '') => `<div class="line"><span class="num">${n}</span><div>${arDiv(ar, cls)}<div class="bn">${esc(bn)}</div></div>${spkBtn(ar, 1)}</div>`;
const playBar = (id, extra = '') => `<div class="row" style="margin:6px 0"><button class="btn p" data-play="${id}">${IC.play} সব শুনি</button><button class="btn" data-shadow="${id}">${IC.rep} শুনি ও বলি</button>${extra}</div>`;
function wirePlay(root) {
  const go = (id, sh) => { const els = [...root.querySelectorAll(`[data-grp="${id}"] .line`)]; playSeq(els.map(e => ({ el: e, text: e.querySelector('[data-say]').dataset.say })), sh); };
  root.querySelectorAll('[data-play]').forEach(b => b.onclick = () => go(b.dataset.play, false));
  root.querySelectorAll('[data-shadow]').forEach(b => b.onclick = () => go(b.dataset.shadow, true));
}
const tickHTML = (i, key, text) => `<label class="chk"><input type="checkbox" data-tick="${key}" ${LS(i).tick[key] ? 'checked' : ''}><span>${text}</span></label>`;
function wireTicks(root, i) { root.querySelectorAll('[data-tick]').forEach(c => c.onchange = () => { LS(i).tick[c.dataset.tick] = c.checked; save(); }); }
function setScore(i, key, s, m) { const l = LS(i); l.ex[key] = { s, m }; save(); }

const R = {};
R.goals = (el, i, l) => {
  el.innerHTML = `${goalsHTML(i, l.goals.map(g => esc(g.replace(/^[১-৯]+\.\s*/, ''))))}
  <h4>এই পাঠের ব্যাকরণ</h4><div class="box"><span class="ar" lang="ar" style="font-size:22px">${esc(GRAM[i])}</span></div>
  <h4>সপ্তাহের রুটিন (বই অনুযায়ী)</h4>
  <table class="tbl"><tr><th>দিন</th><th>কাজ</th></tr>
  <tr><td>১</td><td>লক্ষ্য, মনে করি, পরিচিত হই; শব্দছক একবার জোরে পড়া।</td></tr>
  <tr><td>২</td><td>করি ও বলি, তারপর প্রশ্নোত্তর।</td></tr>
  <tr><td>৩</td><td>আদেশ-নিষেধ, অনুরোধ ও সংলাপ।</td></tr>
  <tr><td>৪</td><td>পড়ি ও ব্যাকরণ; তারপর অনুশীলনী।</td></tr>
  <tr><td>৫</td><td>লিখি; উত্তর মিলানো, ভুলের খাতা হালনাগাদ।</td></tr>
  <tr><td>৬–৭</td><td>বাস্তব প্রয়োগ, আত্মমূল্যায়ন, পরের পাঠের প্রস্তুতি।</td></tr></table>`;
};
R.remember = (el, i, l) => {
  const ans = bnSplit(l.ans['মনে করি']);
  el.innerHTML = l.remember.map((b, k) => `<div class="qa"><div class="q"><div><b>${bnNum(k + 1)}.</b> ${esc(b)}</div><button class="btn" data-rv="${k}">${IC.eye} উত্তর</button></div>
    <div class="a reveal" id="rv${k}"><div class="q">${arDiv(ans[k])}${spkBtn(ans[k])}</div></div></div>`).join('') +
    `<p class="small">আগে মুখে বলুন, তারপর «উত্তর» চাপুন।</p>`;
  el.querySelectorAll('[data-rv]').forEach(b => b.onclick = () => { const r = $('#rv' + b.dataset.rv); r.classList.add('on'); speak(r.querySelector('[data-say]').dataset.say); });
};
R.know = (el, i, l, X) => {
  const m = l.know.filter(x => x[0].startsWith('هَذَا')), f = l.know.filter(x => x[0].startsWith('هَذِهِ'));
  const grp = (id, h, arr) => `<h4 class="ar" lang="ar" style="font-size:26px;color:var(--teal2)">${h}</h4><div data-grp="${id}">${arr.map((x, k) => lineHTML(bnNum(k + 1), x[0], x[1])).join('')}</div>`;
  el.innerHTML = `<p class="small">${esc(l.know_intro)}</p>${playBar('kn')}<div data-grp="kn">${grp('m', 'هَذَا', m)}${grp('f', 'هَذِهِ', f)}</div>
  <div class="exb"><div class="eh"><b>ঝটপট যাচাই: هَذَا না هَذِهِ?</b><span class="score" id="kqs"></span></div><div class="eb" id="kq"></div></div>`;
  wirePlay(el);
  const items = shuf(l.know, 'know' + i).map(([x]) => { const isM = x[0].startsWith('هَذَا'); return { rest: x[0].replace(/^هَذَا |^هَذِهِ /, ''), full: x[0], o: isM ? ['هَذَا', 'هَذِهِ'] : ['هَذِهِ', 'هَذَا'] }; });
  mcqBlock($('#kq'), items.map(it => ({ q: '………… ' + it.rest, o: it.o, after: it.full })), { i, key: 'know-q', seed: 'kq', ar: true, scoreEl: $('#kqs') });
};
R.do = (el, i, l) => {
  el.innerHTML = `<p class="small">${esc(l.do_intro)}</p>${playBar('all', `<label class="switch"><input type="checkbox" id="hideA"> বই না দেখে বলি</label>`)}
  <div data-grp="all">${l.do.map(g => `<h4>${esc(g.h)}</h4>${g.rows.map(r => lineHTML('', r[0], r[1])).join('')}`).join('')}</div>`;
  let n = 0; el.querySelectorAll('.line .num').forEach(x => x.textContent = bnNum(++n));
  wirePlay(el);
  $('#hideA').onchange = e => el.querySelectorAll('.line .ar').forEach(a => a.classList.toggle('hid', e.target.checked));
};
R.qa = (el, i, l) => {
  el.innerHTML = `<div class="row"><button class="btn p" id="quiz">${IC.play} আমাকে প্রশ্ন করো</button></div>` +
    l.qa.map((r, k) => `<div class="qa" data-qa="${k}"><div class="q">${arDiv(r[0])}<div class="row">${spkBtn(r[0], 1)}<button class="btn" data-ans="${k}">${IC.eye} উত্তর</button></div></div>
    <div class="a reveal" id="qa${k}"><div class="q">${arDiv(r[1])}${spkBtn(r[1], 1)}</div><div class="small bn-t">${esc(r[2])}</div></div></div>`).join('') +
    `<p class="small">শেষে প্রতিটি প্রশ্নের উত্তর নিজের জীবন থেকে দিন।</p>`;
  el.querySelectorAll('[data-ans]').forEach(b => b.onclick = () => { const r = $('#qa' + b.dataset.ans); r.classList.add('on'); speak(r.querySelector('[data-say]').dataset.say); });
  $('#quiz').onclick = () => playSeq(l.qa.flatMap((r, k) => { const box = el.querySelector(`[data-qa="${k}"]`); return [{ el: box, text: r[0], pause: 3500 }, { before: async () => $('#qa' + k).classList.add('on'), text: r[1], pause: 1200 }]; }));
};
R.cmd = (el, i, l, X) => {
  let g = 'm';
  const draw = () => {
    const rows = l.cmd.map((r, k) => g === 'm' ? [r[0], r[1], r[2]] : [X.cmdF[k][0], X.cmdF[k][1], r[2]]);
    el.querySelector('#cmdl').innerHTML = rows.map((r, k) => `<div class="qa"><div class="q">${arDiv(r[0])}${spkBtn(r[0], 1)}</div><div class="q">${arDiv(r[1])}${spkBtn(r[1], 1)}</div><div class="small bn-t">${esc(r[2])}</div></div>`).join('');
    el.querySelectorAll('.seg button').forEach(b => b.classList.toggle('on', b.dataset.g === g));
  };
  el.innerHTML = `<div class="row"><div class="seg"><button data-g="m">পুরুষকে (أَنْتَ)</button><button data-g="f">নারীকে (أَنْتِ)</button></div><button class="btn p" id="cmdp">${IC.play} সব শুনি</button></div>
  <div id="cmdl"></div><div class="box">${X.cmdNote.map(n => `<div>${fmtMixed(n)}</div>`).join('')}</div>
  <p class="small">নারীকে বলার পুরো তালিকাটি বইয়ের বক্সের নিয়ম মেনে অ্যাপে সাজানো হয়েছে; বইয়ে প্রথম উদাহরণটি দেওয়া আছে।</p>`;
  el.querySelectorAll('.seg button').forEach(b => b.onclick = () => { g = b.dataset.g; draw(); });
  $('#cmdp').onclick = () => playSeq([...el.querySelectorAll('#cmdl [data-say].ar')].map(a => ({ el: a.closest('.qa'), text: a.dataset.say })));
  draw();
};
function fmtMixed(s) { /* wrap Arabic runs */ return esc(s).replace(/([\u0600-\u06FF][\u0600-\u06FF\u064B-\u065F\u0670\s،؟«»ـ]*[\u0600-\u06FF\u064B-\u065F\u0670؟])/g, '<span lang="ar" class="ar" style="font-size:1.3em;display:inline">$1</span>'); }
R.req = (el, i, l) => {
  let hide = 0;
  const draw = () => {
    el.querySelector('#rql').innerHTML = l.req.map((r, k) => `<div class="qa"><div class="small">অনুরোধ</div><div class="q">${arDiv(r[0], hide === 1 ? 'hid' : '')}${spkBtn(r[0], 1)}</div>
      <div class="small">সাড়া</div><div class="q">${arDiv(r[1], hide === 2 ? 'hid' : '')}${spkBtn(r[1], 1)}</div><div class="small bn-t">${esc(r[2])}</div></div>`).join('');
    el.querySelectorAll('.seg button').forEach(b => b.classList.toggle('on', +b.dataset.h === hide));
  };
  el.innerHTML = `<div class="row"><div class="seg"><button data-h="0">দুই পাশ দেখি</button><button data-h="1">আমি অনুরোধ করি</button><button data-h="2">আমি সাড়া দিই</button></div></div>
  <p class="small">যে পাশ ঝাপসা, সেটি আপনি বলবেন; তারপর ছুঁয়ে দেখুন ও শুনুন।</p><div id="rql"></div>`;
  el.querySelectorAll('.seg button').forEach(b => b.onclick = () => { hide = +b.dataset.h; draw(); });
  draw();
};
const AV = { m: c => `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="23" fill="${c}"/><circle cx="24" cy="19" r="8" fill="#FBF6E9"/><path d="M15 15a9 6 0 0118 0z" fill="#fff"/><path d="M11 40c2-9 7-12 13-12s11 3 13 12" fill="#FBF6E9"/></svg>`,
  f: c => `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="23" fill="${c}"/><path d="M12 40c1-14 4-26 12-26s11 12 12 26z" fill="#FBF6E9"/><path d="M17 22a7 7 0 0114 0v4H17z" fill="${c}" opacity=".35"/></svg>` };
R.dlg = (el, i, l) => {
  const names = [...new Set(l.dlg.map(r => r[0]))], col = ['#2E6B5E', '#3F6E94'];
  const fem = n => n === 'مَرْيَمُ';
  el.innerHTML = `${ART.scene(i, 'lesson', names.map(n => `<div class="who">${ART.person(n, gOf(n), 60)}<span class="ar" lang="ar">${esc(n)}</span></div>`).join(''), esc(l.dlg_intro))}
  <div class="row"><button class="btn p" id="dall">${IC.play} পুরো সংলাপ</button>${names.map(n => `<button class="btn b" data-role="${esc(n)}">${IC.mic}<span class="ar" lang="ar">${esc(n)}</span></button>`).join('')}</div>
  <div id="dl">${l.dlg.map((r, k) => `<div class="bub ${names.indexOf(r[0]) ? 'r' : ''}" data-k="${k}"><div class="nm">${ART.person(r[0], gOf(r[0]), 30)}<span class="ar" lang="ar">${esc(r[0])}</span>${spkBtn(r[1], 1)}</div>${arDiv(r[1])}<div class="bn">${esc(r[2])}</div></div>`).join('')}</div>
  <div id="rolebar" class="box" style="display:none"></div>`;
  el.querySelectorAll('#dl .bub').forEach((b, k) => b.querySelectorAll('[data-say]').forEach(a => { a.dataset.pitch = pitchOf(l.dlg[k][0]); a.dataset.g = gOf(l.dlg[k][0]); }));
  const bubs = [...el.querySelectorAll('.bub')];
  $('#dall').onclick = () => playSeq(l.dlg.map((r, k) => ({ el: bubs[k], text: r[1], pitch: pitchOf(r[0]), g: gOf(r[0]), pause: 500 })));
  el.querySelectorAll('[data-role]').forEach(b => b.onclick = () => rolePlay(b.dataset.role));
  async function rolePlay(me) {
    stopAll(); const run = { stop: false }; playing = run; $('#stopb').classList.add('on');
    bubs.forEach((b, k) => { b.classList.toggle('me', l.dlg[k][0] === me); const a = b.querySelector('.ar[data-say]'); a.classList.toggle('hid', l.dlg[k][0] === me); });
    const bar = $('#rolebar'); bar.style.display = 'block';
    for (let k = 0; k < l.dlg.length && !run.stop; k++) {
      const r = l.dlg[k], b = bubs[k]; b.scrollIntoView({ block: 'center', behavior: 'smooth' }); b.classList.add('playing');
      if (r[0] === me) {
        bar.innerHTML = `<b>আপনার পালা:</b> «${esc(r[2])}» আরবিতে বলুন।<div class="row" style="margin-top:8px"><button class="btn p" id="rgo">বলেছি, মিলিয়ে দেখি</button></div>`;
        await new Promise(res => { $('#rgo').onclick = res; const iv = setInterval(() => { if (run.stop) { clearInterval(iv); res(); } }, 300); });
        if (run.stop) break;
        b.querySelector('.ar[data-say]').classList.remove('hid'); bar.innerHTML = 'সঠিক বাক্য শুনুন…';
        await say(r[1], { pitch: pitchOf(r[0]), g: gOf(r[0]) }); await wait(500);
      } else { bar.innerHTML = `<span class="ar" lang="ar">${esc(r[0])}</span> বলছে…`; await say(r[1], { pitch: pitchOf(r[0]), g: gOf(r[0]) }); await wait(400); }
      b.classList.remove('playing');
    }
    bar.innerHTML = run.stop ? 'থামানো হয়েছে।' : 'শেষ! এবার অন্য চরিত্র নিয়ে আবার করুন।';
    bubs.forEach(b => b.classList.remove('me', 'playing'));
    if (playing === run) { playing = null; $('#stopb').classList.remove('on'); }
  }
};
R.read = (el, i, l, X) => {
  const sents = arSents;
  el.innerHTML = `<div class="passage"><h4>${esc(l.read_title)}</h4>${l.read.map(p => `<p>${sents(p).map(s => `<span class="snt" data-say="${esc(s)}">${esc(s)}</span>`).join(' ')}</p>`).join('')}</div>
  <div class="row" style="margin:10px 0"><button class="btn p" id="rall">${IC.play} পুরোটা শুনি</button><button class="btn" id="rtr">বাংলা অনুবাদ</button></div>
  <div class="trans reveal bn-t" id="trn">${esc(l.ans['অনুবাদ'])}</div>
  <p class="small">${fmtMixed(l.read_help)}</p>
  <div class="exb"><div class="eh"><b>${X.readTF ? 'ক. ঠিক না ভুল?' : 'ক. অনুচ্ছেদ দেখে শূন্যস্থান পূরণ করুন'}</b><span class="score" id="ras"></span></div><div class="eb" id="ra"></div></div>
  <div class="exb"><div class="eh"><b>খ. অনুচ্ছেদ থেকে উত্তর দিন</b><span class="score" id="rbs"></span></div><div class="eb" id="rb"></div></div>
  <div class="exb"><div class="eh"><b>গ. নিজের কথা বলি</b></div><div class="eb"><p>${fmtMixed(l.read_self[0])}</p><p>${fmtMixed(l.read_self[1] || '')}</p>${tickHTML(i, 'readself', 'মুখে বলেছি')}</div></div>`;
  $('#rall').onclick = () => playSeq([...el.querySelectorAll('.snt')].map(s => ({ el: s, text: s.dataset.say, pause: 250 })));
  setTr(el, l.ans['অনুবাদ']);
  $('#rtr').onclick = () => $('#trn').classList.toggle('on');
  if (X.readTF) mcqBlock($('#ra'), X.readTF.map(([q, a]) => ({ q, o: a ? ['ঠিক', 'ভুল'] : ['ভুল', 'ঠিক'], fixed: ['ঠিক', 'ভুল'] })), { i, key: 'read-a', seed: 'rtf' + i, scoreEl: $('#ras'), bnOpts: true });
  else mcqBlock($('#ra'), X.readFill, { i, key: 'read-a', seed: 'rf' + i, ar: true, scoreEl: $('#ras') });
  mcqBlock($('#rb'), X.readQ, { i, key: 'read-b', seed: 'rq' + i, ar: true, scoreEl: $('#rbs') });
  wireTicks(el, i);
};
R.rule = (el, i, l, X) => {
  const t = l.rule; const nC = t[0].length;
  el.innerHTML = l.rule_intro.map(p => `<p>${fmtMixed(p)}</p>`).join('').replace(/<p>(<span[^>]*>[^<]*<\/span>(\s+—\s+<span[^>]*>[^<]*<\/span>)*)<\/p>/, '<p style="font-size:20px">$1</p>') +
    `<div class="scroll"><table class="tbl blue"><tr>${t[0].map(h => `<th>${fmtMixed(h)}</th>`).join('')}</tr>${t.slice(1).map(r => `<tr>${r.map((c, k) => /[\u0600-\u06FF]/.test(c) && !/[\u0980-\u09FF]/.test(c) ? `<td class="ar" lang="ar" data-say="${esc(c)}">${esc(c)}</td>` : `<td>${fmtMixed(c)}</td>`).join('')}</tr>`).join('')}</table></div>
    <div class="box">${X.ruleNote.map(n => `<div>${fmtMixed(n)}</div>`).join('')}</div>`;
};
R.vocab = (el, i, l) => {
  let tab = 'n';
  const T = {
    n: () => `<div class="row"><button class="btn" id="fc">ফ্ল্যাশকার্ড</button></div>${nounCards(l.nouns.map(r => ({ sg: r[0], pl: r[1], bn: r[2] })))}<div id="fcb"></div>`,
    v: () => `${verbCards(l.verbs.map(r => ({ p: r[0], m: r[1], a: r[2], s: r[3], bn: r[4] })))}
      <p class="small">«—» মানে এই ক্রিয়ার আমর স্বাভাবিক ব্যবহারে প্রায় নেই।</p>${l.vnotes.map(n => `<div class="box">${fmtMixed(n)}</div>`).join('')}`,
    p: () => phraseCards(l.phr.map(r => ({ ar: r[0], bn: r[1] }))),
    q: () => qaCards(l.useq.map(r => ({ q: r[0], a: r[1], bn: r[2] })))
  };
  const draw = () => { el.querySelector('#vb').innerHTML = T[tab](); el.querySelectorAll('.seg button').forEach(b => b.classList.toggle('on', b.dataset.t === tab)); const f = $('#fc'); if (f) f.onclick = flash; };
  el.innerHTML = `<div class="seg" style="flex-wrap:wrap"><button data-t="n">বিশেষ্য</button><button data-t="v">ক্রিয়া</button><button data-t="p">অভিব্যক্তি</button><button data-t="q">কাজের প্রশ্ন</button></div><div id="vb"></div>`;
  el.querySelectorAll('.seg button').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
  draw();
  function flash() {
    const deck = shuf(l.nouns, 'fc' + Date.now()).map(x => x[0]); let k = 0, show = false;
    const box = $('#fcb'); box.scrollIntoView({ block: 'center' });
    const d = () => { const c = deck[k]; box.innerHTML = `<div class="exb"><div class="eh"><b>ফ্ল্যাশকার্ড ${bnNum(k + 1)}/${bnNum(deck.length)}</b></div><div class="eb" style="text-align:center">
      <div class="ar" lang="ar" style="font-size:40px" data-say="${esc(c[0])}">${esc(c[0])}</div>${show ? `<div class="ar" lang="ar" style="font-size:24px">${esc(c[1])}</div><div style="font-size:20px">${esc(c[2])}</div>` : '<p class="small">মনে মনে অর্থ বলুন, তারপর উল্টান।</p>'}
      <div class="row" style="justify-content:center;margin-top:8px">${show ? `<button class="btn p" id="fn">পরেরটি</button>` : `<button class="btn p" id="fs">উল্টাই</button>`}</div></div></div>`;
      if (show) $('#fn').onclick = () => { k = (k + 1) % deck.length; show = false; d(); }; else $('#fs').onclick = () => { show = true; d(); speak(c[0]); }; };
    d();
  }
};
R.ex = (el, i, l, X) => {
  el.innerHTML = X.ex.map((b, j) => `<div class="exb"><div class="eh"><b>${esc(b.h)}</b><span class="score" id="es${j}"></span></div><div class="eb" id="eb${j}"></div></div>`).join('');
  X.ex.forEach((b, j) => {
    const box = $('#eb' + j), o = { i, key: 'ex' + j, seed: 'ex' + i + j, scoreEl: $('#es' + j) };
    if (b.k === 'fill' || b.k === 'fix') mcqBlock(box, b.items, { ...o, ar: true });
    else if (b.k === 'tr') mcqBlock(box, b.items, { ...o, bnOpts: true });
    else if (b.k === 'ord') ordBlock(box, b.items, { ...o, note: b.note });
    else if (b.k === 'match') matchBlock(box, b.pairs, o);
    else if (b.k === 'irab') irabBlock(box, b, o);
    else if (b.k === 'open') openBlock(box, b, i, 'ex' + j);
  });
};
R.write = (el, i, l, X) => {
  const W = X.write;
  el.innerHTML = `<div class="exb"><div class="eh"><b>ক. হরকত বসিয়ে খাতায় লিখুন</b></div><div class="eb">${W.vow.map((v, k) => `<div class="item"><div class="ar" lang="ar" style="font-size:26px">${esc(v[0])}</div>
    <div class="row"><button class="btn" data-vw="${k}">${IC.eye} মিলিয়ে দেখি</button></div><div class="reveal" id="vw${k}"><div class="qq">${arDiv(v[1])}${spkBtn(v[1], 1)}</div>${tickHTML(i, 'vow' + k, 'আমার লেখা মিলেছে')}</div></div>`).join('')}</div></div>
  <div class="exb"><div class="eh"><b>খ. শব্দগুলো সাজিয়ে বাক্য লিখুন</b><span class="score" id="wos"></span></div><div class="eb" id="wo"></div></div>
  <div class="exb"><div class="eh"><b>গ. অনুচ্ছেদ লিখুন</b></div><div class="eb"><p>${esc(W.para.prompt)}</p><p class="ar" lang="ar" style="font-size:22px">${esc(W.para.start)}</p>
    <textarea id="wp" lang="ar" dir="rtl" placeholder="এখানে আরবিতে লিখুন (খাতায় লিখলেও চলবে)"></textarea>
    <p class="small">লিখে মিলিয়ে নিন:</p>${tickHTML(i, 'wp1', 'প্রতিটি ক্রিয়ার রূপ কর্তার সঙ্গে মিলেছে')}${tickHTML(i, 'wp2', 'শব্দের শেষের হরকত ঠিক আছে')}${tickHTML(i, 'wp3', 'জোরে পড়ে স্বাভাবিক শোনায়')}
    <div class="row"><button class="btn" id="wps">${IC.eye} নমুনা দেখি</button><button class="btn" id="wpr">${IC.spk} আমার লেখা শুনি</button></div><div class="reveal" id="wpsr"><div class="qq">${arDiv(l.ans['লিখি (গ) নমুনা'])}${spkBtn(l.ans['লিখি (গ) নমুনা'], 1)}</div></div>
    <p class="small">অনুচ্ছেদ অ্যাপ নিজে যাচাই করে না; শিক্ষককে দেখান।</p></div></div>`;
  el.querySelectorAll('[data-vw]').forEach(b => b.onclick = () => $('#vw' + b.dataset.vw).classList.add('on'));
  ordBlock($('#wo'), W.ord.map(x => ({ ...x, bn: '' })), { i, key: 'w', seed: 'wo' + i, scoreEl: $('#wos'), each: true });
  const ta = $('#wp'); ta.value = LS(i).txt.wp || ''; ta.oninput = () => { LS(i).txt.wp = ta.value; save(); };
  $('#wps').onclick = () => $('#wpsr').classList.add('on');
  $('#wpr').onclick = () => ta.value.trim() ? speak(ta.value) : toast('আগে কিছু লিখুন।');
  wireTicks(el, i);
};
R.apply = (el, i, l) => { el.innerHTML = l.apply.map((a, k) => tickHTML(i, 'ap' + k, fmtMixed(a))).join(''); wireTicks(el, i); };
R.self = (el, i, l) => {
  const keys = autoBlocks(i), st = LS(i), doneK = keys.filter(k => st.ex[k]), [a, m] = lessonScore(i);
  const ready = doneK.length === keys.length;
  el.innerHTML = l.check.map((c, k) => tickHTML(i, 'ck' + k, fmtMixed(c))).join('') +
    `<div class="result"><div>যাচাই-করা অনুশীলনী: ${bnNum(doneK.length)}/${bnNum(keys.length)} অংশ</div><div class="big">${bnNum(a)}/${bnNum(m)}</div><div class="small">পরিচিত হই, পড়ি, অনুশীলনী ও লিখি অংশের স্বয়ংক্রিয় নম্বর</div></div>
    ${st.done ? `<p class="fb ok">এই পাঠ সম্পন্ন। ${i < 2 ? 'পরের পাঠ খুলে গেছে।' : 'ইউনিট পরীক্ষা খুলে গেছে।'}</p><div class="row"><button class="btn p" id="gon">${i < 2 ? 'পরের পাঠে যাই' : 'ইউনিট পরীক্ষায় যাই'}</button></div>`
      : `<div class="row"><button class="btn p" id="fin" ${ready ? '' : 'disabled'}>পাঠ সম্পন্ন</button></div>${ready ? '' : `<p class="small"><span>«পাঠ সম্পন্ন» চালু হবে সব স্বয়ংক্রিয় অনুশীলনী একবার করার পরে।</span> <span>বাকি:</span> ${keys.filter(k => !st.ex[k]).map(k => '<span>' + (KN[k.replace(/\d+$/, '')] || k) + '</span>').join(', ')}</p>`}`}`;
  wireTicks(el, i);
  const f = $('#fin'); if (f) f.onclick = () => { st.done = 1; save(); toast('মাশাআল্লাহ! পাঠ সম্পন্ন।'); renderLesson(); };
  const g = $('#gon'); if (g) g.onclick = () => { location.hash = 'item-' + (i + 1); };
};
R.drill = (el, i) => drillView(el, [i]);
R.extra = (el, i) => extraView(el, i);
const KN = { 'know-q': 'পরিচিত হই (যাচাই)', 'read-a': 'পড়ি (ক)', 'read-b': 'পড়ি (খ)', ex: 'অনুশীলনী', w: 'লিখি (খ)' };

/* ---------- exercise widgets ---------- */
function mcqBlock(box, items, o) {
  const st = o.test ? null : LS(o.i);
  const prev = o.test ? (T1().ans || {}) : null;
  const res = new Array(items.length).fill(null);
  box.innerHTML = items.map((it, k) => {
    const opts = it.fixed ? it.fixed.map(x => [x, it.o.indexOf(x)]) : shuf(it.o, o.seed + k + it.q);
    return `<div class="item" data-k="${k}"><div class="qq"><b>${bnNum(k + 1)}.</b>${o.bnQ ? esc(it.q) : arDiv(it.q)}${o.bnQ ? '' : spkBtn(it.q.replace(/\(?…+\)?/g, ' '), 1)}</div>
    <div class="opts">${opts.map(([x, idx]) => `<button class="opt ${o.ar && !o.bnOpts ? 'ar' : ''}" ${o.ar && !o.bnOpts ? 'lang="ar"' : ''} data-i="${idx}">${esc(x)}</button>`).join('')}</div><div class="fb"></div></div>`;
  }).join('') + (o.test ? '' : `<div class="row" style="margin-top:8px"><button class="btn" data-reset>আবার করি</button></div>`);
  const upd = () => {
    if (o.test) return;
    const done = res.filter(x => x !== null).length, ok = res.filter(x => x === true).length;
    if (o.scoreEl) o.scoreEl.textContent = done ? `${bnNum(ok)}/${bnNum(items.length)}` : '';
    if (done === items.length) setScore(o.i, o.key, ok, items.length);
  };
  box.querySelectorAll('.item').forEach(row => {
    const k = +row.dataset.k, it = items[k], fb = row.querySelector('.fb');
    row.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (o.test) { if (T1().res) return; row.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); o.onPick(k, +b.dataset.i); return; }
      if (res[k] !== null) return;
      const good = +b.dataset.i === 0; res[k] = good;
      b.classList.add(good ? 'ok' : 'bad'); if (!good) row.querySelector('.opt[data-i="0"]').classList.add('ok');
      fb.className = 'fb ' + (good ? 'ok' : 'bad'); fb.textContent = good ? 'সঠিক!' : 'ভুল। সবুজটি সঠিক উত্তর।';
      const full = it.after || (it.q.includes('…') ? it.q.replace(/\(?…+\)?/, it.o[0]).replace(/\s+([.؟!،])/g, '$1') : (o.ar && !o.bnOpts ? it.o[0] : null));
      if (full && good) say(full);
      upd();
    });
    if (o.test && prev && prev[o.key + '-' + k] !== undefined) { const b = row.querySelector(`.opt[data-i="${prev[o.key + '-' + k]}"]`); if (b) b.classList.add('sel'); }
  });
  const rb = box.querySelector('[data-reset]'); if (rb) rb.onclick = () => mcqBlock(box, items, o);
  upd();
}
function ordBlock(box, items, o) {
  box.innerHTML = (o.note ? `<p class="small">${esc(o.note)}</p>` : '') + items.map((it, k) => `<div class="item" data-k="${k}">${it.bn ? `<div><b>${bnNum(k + 1)}.</b> ${esc(it.bn)}</div>` : `<div><b>${bnNum(k + 1)}.</b></div>`}
    <div class="ansl" data-ans></div><div class="tiles">${shuf(it.t, o.seed + k).map(([w, idx]) => `<button class="tile" data-t="${idx}">${esc(w)}</button>`).join('')}</div>
    <div class="row" style="margin-top:8px"><button class="btn p" data-chk>মিলাই</button><button class="btn" data-clr>মুছি</button></div><div class="fb"></div></div>`).join('');
  const res = new Array(items.length).fill(null);
  const upd = () => { if (o.test) return; const done = res.filter(x => x !== null).length, ok = res.filter(Boolean).length; if (o.scoreEl) o.scoreEl.textContent = done ? `${bnNum(ok)}/${bnNum(items.length)}` : ''; if (o.each) { items.forEach((_, k) => res[k] !== null && setScore(o.i, o.key + k, res[k] ? 1 : 0, 1)); } else if (done === items.length) { if (o.onDone) o.onDone(ok, items.length); else setScore(o.i, o.key, ok, items.length); } };
  box.querySelectorAll('.item').forEach(row => {
    const k = +row.dataset.k, it = items[k], ans = row.querySelector('[data-ans]'), fb = row.querySelector('.fb'); let seq = [];
    const draw = () => { ans.innerHTML = seq.map((t, p) => `<button class="tile" data-p="${p}">${esc(it.t[t])}</button>`).join(''); row.querySelectorAll('.tiles .tile').forEach(b => b.classList.toggle('used', seq.includes(+b.dataset.t))); ans.querySelectorAll('.tile').forEach(b => b.onclick = () => { if (locked()) return; seq.splice(+b.dataset.p, 1); draw(); }); };
    const locked = () => !o.test ? res[k] !== null : !!T1().res;
    if (o.test && T1().ord && T1().ord[o.key + '-' + k]) { seq = T1().ord[o.key + '-' + k]; }
    row.querySelectorAll('.tiles .tile').forEach(b => b.onclick = () => { if (locked()) return; const t = +b.dataset.t; if (!seq.includes(t)) { seq.push(t); draw(); if (o.test) o.onOrd(k, seq.slice()); } });
    row.querySelector('[data-clr]').onclick = () => { if (locked()) return; seq = []; draw(); if (o.test) o.onOrd(k, []); };
    const chk = row.querySelector('[data-chk]');
    if (o.test) chk.remove();
    else chk.onclick = () => {
      if (res[k] !== null || !seq.length) return;
      const nz = x => x.replace(/[.،,؟!]/g, '').replace(/\s+/g, ' ').trim(); const got = nz(seq.map(t => it.t[t]).join(' ')), hit = it.ok.findIndex(a => nz(a.join(' ')) === got);
      res[k] = hit >= 0; const book = it.ok[0].join(' ') + it.end;
      fb.className = 'fb ' + (hit >= 0 ? 'ok' : 'bad');
      fb.innerHTML = hit === 0 ? 'সঠিক!' : hit > 0 ? `সঠিক! এই ক্রমও শুদ্ধ। বইয়ের ক্রম: <span lang="ar" class="ar" style="display:inline;font-size:1.3em">${esc(book)}</span>` : `ভুল। সঠিক: <span lang="ar" class="ar" style="display:inline;font-size:1.3em">${esc(book)}</span>`;
      say(book); upd();
    };
    draw();
  });
  upd();
}
function matchBlock(box, pairs, o) {
  const L = shuf(pairs.map(p => p[0]), o.seed + 'a'), Rr = shuf(pairs.map(p => p[1]), o.seed + 'b');
  box.innerHTML = `<p class="small">বাঁয়ের একটি আরবি শব্দ ছুঁয়ে তারপর ডানের অর্থ ছুঁয়ে দিন।</p><div class="mcol"><div>${L.map(([w, i]) => `<button class="mi ar" lang="ar" data-a="${i}">${esc(w)}</button>`).join('')}</div><div>${Rr.map(([w, i]) => `<button class="mi" data-b="${i}">${esc(w)}</button>`).join('')}</div></div><div class="fb"></div><div class="row" style="margin-top:8px"><button class="btn" data-reset>আবার করি</button></div>`;
  let sel = null, miss = new Set(), got = 0; const fb = box.querySelector('.fb');
  box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (b.classList.contains('ok')) return; box.querySelectorAll('[data-a]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = +b.dataset.a; say(pairs[sel][0]); });
  box.querySelectorAll('[data-b]').forEach(b => b.onclick = () => {
    if (sel === null || b.classList.contains('ok')) return; const a = box.querySelector(`[data-a="${sel}"]`);
    if (+b.dataset.b === sel) { a.classList.remove('sel'); a.classList.add('ok'); b.classList.add('ok'); got++; sel = null; if (got === pairs.length) { const s = pairs.length - miss.size; fb.className = 'fb ok'; fb.textContent = `সব মিলেছে! প্রথম চেষ্টায় সঠিক: ${bnNum(s)}/${bnNum(pairs.length)}`; o.scoreEl.textContent = `${bnNum(s)}/${bnNum(pairs.length)}`; if (o.onDone) o.onDone(s, pairs.length); else setScore(o.i, o.key, s, pairs.length); } }
    else { miss.add(sel); b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 700); fb.className = 'fb bad'; fb.textContent = 'মেলেনি, আবার চেষ্টা করুন।'; }
  });
  box.querySelector('[data-reset]').onclick = () => matchBlock(box, pairs, o);
  const p = o.onDone ? null : LS(o.i).ex[o.key]; if (p) o.scoreEl.textContent = `${bnNum(p.s)}/${bnNum(p.m)}`;
}
function irabBlock(box, b, o) {
  const n = b.items.reduce((a, it) => a + it.w.length, 0), res = {};
  box.innerHTML = `<div class="box"><b>নমুনা</b>${b.sample.map(([w, k]) => `<div><span lang="ar" class="ar" style="display:inline;font-size:1.3em">${esc(w)}</span>: <span lang="ar" class="ar" style="display:inline;font-size:1.2em">${esc(E.IR[k])}</span></div>`).join('')}</div>
  ${b.items.map((it, x) => `<div class="item"><div class="qq"><b>${bnNum(x + 1)}.</b>${arDiv(it.s)}${spkBtn(it.s, 1)}</div>${it.w.map(([w, k], y) => `<div class="irw" data-w="${x}-${y}"><div class="w ar" lang="ar">${esc(w)}</div><div class="opts">${shuf(b.pool, o.seed + w + x).map(([p]) => `<button class="opt ar" lang="ar" data-p="${p}" style="font-size:18px">${esc(E.IR[p])}</button>`).join('')}</div><div class="fb"></div></div>`).join('')}</div>`).join('')}
  <div class="row"><button class="btn" data-reset>আবার করি</button></div>`;
  box.querySelectorAll('.irw').forEach(row => {
    const [x, y] = row.dataset.w.split('-').map(Number), right = b.items[x].w[y][1], fb = row.querySelector('.fb');
    row.querySelectorAll('.opt').forEach(bt => bt.onclick = () => {
      if (row.dataset.w in res) return; const good = bt.dataset.p === right; res[row.dataset.w] = good;
      bt.classList.add(good ? 'ok' : 'bad'); if (!good) row.querySelector(`[data-p="${right}"]`).classList.add('ok');
      fb.className = 'fb ' + (good ? 'ok' : 'bad'); fb.textContent = good ? 'সঠিক!' : 'ভুল। সবুজটি সঠিক।';
      const d = Object.keys(res).length, ok = Object.values(res).filter(Boolean).length; o.scoreEl.textContent = `${bnNum(ok)}/${bnNum(n)}`; if (d === n) setScore(o.i, o.key, ok, n);
    });
  });
  box.querySelector('[data-reset]').onclick = () => irabBlock(box, b, o);
}
function openBlock(box, b, i, key) {
  box.innerHTML = `<p class="small">${esc(b.note)}</p>` + b.items.map(([q, a], k) => `<div class="item"><div class="qq"><b>${bnNum(k + 1)}.</b>${arDiv(q)}${spkBtn(q, 1)}</div>
    <div class="row"><button class="btn" data-sm="${k}">${IC.eye} নমুনা উত্তর</button></div><div class="reveal" id="${key}s${k}"><div class="qq">${arDiv(a)}${spkBtn(a.replace('…', ''), 1)}</div></div>${tickHTML(i, key + 'o' + k, 'নিজের উত্তর জোরে বলেছি')}</div>`).join('') + `<p class="small">নিজের জীবনের উত্তর অ্যাপ যাচাই করে না; সঙ্গী বা শিক্ষকের সামনে বলুন।</p>`;
  box.querySelectorAll('[data-sm]').forEach(bt => bt.onclick = () => $('#' + key + 's' + bt.dataset.sm).classList.add('on'));
  wireTicks(box, i);
}

/* ---------- unit test ---------- */
let timerIv = null;
function renderTest() {
  $('#navb').hidden = true; cur.les = -1; const T = E.T, BT = B.test, st = T1(); st.ans = st.ans || {}; st.ord = st.ord || {}; st.self = st.self || {};
  const done = !!st.res;
  app.innerHTML = `<div class="lhead"><div class="ar" lang="ar">الِاخْتِبَارُ الْأَوَّلُ</div><p>ইউনিট ১ পরীক্ষা : আমার সামগ্রী · পূর্ণমান ৬০ (লিখিত ৫০ + মৌখিক ১০) · সময় ৬০ মিনিট</p></div>
  <div class="how">বই বন্ধ রেখে, ঘড়ি ধরে পরীক্ষা দিন। ক থেকে ঙ অংশ অ্যাপ নিজে মিলিয়ে নম্বর দেবে; চ (অনুচ্ছেদ) ও ছ (মৌখিক) অংশে বইয়ের নিয়মে নিজেই নম্বর দিন। শেষে «জমা দিন» চাপুন।</div>
  <div class="row"><button class="btn p" id="tstart">${st.t0 ? 'সময় চলছে' : 'সময় শুরু করুন'}</button><span class="timer" id="tclock"></span></div>
  <div class="exb"><div class="eh"><b>ক. পড়ে উত্তর দিন (৫×২ = ১০)</b><span class="score" id="sc0"></span></div><div class="eb"><div class="passage"><h4>${esc(BT.read_title)}</h4>${BT.read.map(p => `<p>${esc(p)}</p>`).join('')}</div><p class="small">সহায়ক শব্দ: <span lang="ar" class="ar" style="display:inline">مَعْنًى</span> = অর্থ</p><div id="tp0"></div></div></div>
  ${T.parts.slice(1).map((p, j) => `<div class="exb"><div class="eh"><b>${esc(p.h)} (${bnNum(p.items.length)}×${bnNum(p.m)} = ${bnNum(p.items.length * p.m)})</b><span class="score" id="sc${j + 1}"></span></div><div class="eb" id="tp${j + 1}"></div></div>`).join('')}
  <div class="exb"><div class="eh"><b>চ. অনুচ্ছেদ লিখুন (১০)</b><span class="score" id="scw"></span></div><div class="eb"><p>${esc(BT.write_prompt)}</p><textarea id="tw" lang="ar" dir="rtl"></textarea>
    <div class="reveal ${done ? 'on' : ''}" id="twsm"><p class="small">নমুনা:</p>${arDiv(BT.ans['চ নমুনা'])}</div><p class="small">নিজেই নম্বর দিন:</p>${rubHTML('w', T.writeRub)}</div></div>
  <div class="exb"><div class="eh"><b>ছ. মৌখিক (১০)</b><span class="score" id="sco"></span></div><div class="eb"><p class="small">সঙ্গী বা শিক্ষকের সামনে বলুন; একা হলে জোরে বলে নিজেই যাচাই করুন।</p>${BT.oral.map((q, k) => `<div class="line"><span class="num">${bnNum(k + 1)}</span><div>${/[\u0980-\u09FF]/.test(q) ? fmtMixed(q) : `<div class="qq row">${arDiv(q)}${spkBtn(q, 1)}</div>`}</div></div>`).join('')}
    <p class="small">নিজেই নম্বর দিন:</p>${rubHTML('o', T.oralRub)}</div></div>
  <div id="tres"></div>
  <div class="row" style="margin:16px 0">${done ? '<button class="btn" id="tagain">আবার পরীক্ষা দিই</button>' : '<button class="btn p" id="tsub">জমা দিন</button>'}<button class="btn" id="thome">প্রথম পাতা</button></div>`;
  T.parts.forEach((p, j) => {
    const box = $('#tp' + j), key = 'p' + j;
    if (p.k === 'ord') ordBlock(box, p.items, { test: true, key, seed: 'tord' + j, note: p.note, onOrd: (k, seq) => { st.ord[key + '-' + k] = seq; save(); } });
    else mcqBlock(box, p.items, { test: true, key, seed: 't' + j, ar: !p.bn, bnOpts: !!p.bn, onPick: (k, idx) => { st.ans[key + '-' + k] = idx; save(); } });
  });
  const tw = $('#tw'); tw.value = st.txt || ''; tw.oninput = () => { st.txt = tw.value; save(); }; if (done) tw.readOnly = true;
  app.querySelectorAll('.rub button').forEach(b => b.onclick = () => { if (T1().res) return; st.self[b.dataset.r] = +b.dataset.v; save(); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); selfTotals(); });
  selfTotals();
  $('#thome').onclick = () => { location.hash = 'home'; };
  const tick = () => { if (!st.t0) return; const left = Math.max(0, 3600 - Math.floor((Date.now() - st.t0) / 1000)); const c = $('#tclock'); if (!c) { clearInterval(timerIv); return; } c.textContent = `বাকি ${bnNum(Math.floor(left / 60))}:${bnNum(String(left % 60).padStart(2, '0'))}`; if (!left) c.textContent = 'সময় শেষ'; };
  clearInterval(timerIv); if (st.t0 && !done) { timerIv = setInterval(tick, 1000); tick(); }
  $('#tstart').onclick = () => { if (st.t0 || done) return; st.t0 = Date.now(); save(); $('#tstart').textContent = 'সময় চলছে'; timerIv = setInterval(tick, 1000); tick(); };
  if (done) showResult();
  const sb = $('#tsub'); if (sb) sb.onclick = submit;
  const ag = $('#tagain'); if (ag) ag.onclick = () => { IS(3).t = { last: st.res }; save(); renderTest(); };
  function submit() {
    const missing = ['w0', 'w1', 'w2', 'w3', 'o0', 'o1', 'o2'].filter(k => st.self[k] === undefined).length;
    if (missing && !sb.dataset.sure) { sb.dataset.sure = 1; sb.textContent = 'চ ও ছ অংশে নম্বর বাকি। তবু জমা দিতে আবার চাপুন'; return; }
    let auto = 0; const parts = T.parts.map((p, j) => { let s = 0; p.items.forEach((it, k) => { const key = 'p' + j + '-' + k; if (p.k === 'ord') { const seq = st.ord[key] || []; const got = seq.map(t => it.t[t]).join(' '); if (it.ok.some(a => a.join(' ') === got)) s += p.m; } else if (st.ans[key] === 0) s += p.m; }); auto += s; return s; });
    const w = selfSum('w'), o = selfSum('o'); st.res = { parts, auto, w, o, total: auto + w + o, at: Date.now() }; IS(3).done = 1; IS(3).score = [st.res.total, 60]; clearInterval(timerIv); save(); renderTest(); $('#tres').scrollIntoView({ block: 'start' });
  }
  function showResult() {
    const r = st.res;
    T.parts.forEach((p, j) => {
      $('#sc' + j).textContent = `${bnNum(r.parts[j])}/${bnNum(p.items.length * p.m)}`;
      $('#tp' + j).querySelectorAll('.item').forEach((row, k) => {
        const it = p.items[k], fb = row.querySelector('.fb');
        if (p.k === 'ord') { const seq = st.ord['p' + j + '-' + k] || [], got = seq.map(t => it.t[t]).join(' '), ok = it.ok.some(a => a.join(' ') === got); fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.innerHTML = (ok ? 'সঠিক। ' : 'ভুল। ') + `উত্তর: <span lang="ar" class="ar" style="display:inline;font-size:1.3em">${esc(it.ok[0].join(' ') + it.end)}</span>`; }
        else { const a = st.ans['p' + j + '-' + k]; row.querySelector('.opt[data-i="0"]').classList.add('ok'); if (a !== undefined && a !== 0) { const b = row.querySelector(`.opt[data-i="${a}"]`); if (b) b.classList.add('bad'); } fb.className = 'fb ' + (a === 0 ? 'ok' : 'bad'); fb.textContent = a === 0 ? 'সঠিক' : a === undefined ? 'উত্তর দেওয়া হয়নি' : 'ভুল'; }
      });
    });
    const band = r.total >= 48 ? 0 : r.total >= 36 ? 1 : 2, bd = B.test.bands[band];
    $('#tres').innerHTML = `<div class="result"><div>মোট নম্বর</div><div class="big">${bnNum(r.total)}/৬০</div><div>স্বয়ংক্রিয় অংশ (ক–ঙ): ${bnNum(r.auto)}/৪০ · অনুচ্ছেদ: ${bnNum(r.w)}/১০ · মৌখিক: ${bnNum(r.o)}/১০</div>
      <h4>${fmtMixed(bd[1])}</h4><p>${esc(bd[2])}</p></div>`;
  }
}
function rubHTML(p, rub) { return rub.map(([t, m], k) => `<div><span>${esc(t)} (${bnNum(m)})</span><div class="rub">${Array.from({ length: m + 1 }, (_, v) => `<button data-r="${p}${k}" data-v="${v}" class="${T1().self && T1().self[p + k] === v ? 'on' : ''}">${bnNum(v)}</button>`).join('')}</div></div>`).join(''); }
function selfSum(p) { const s = T1().self || {}; return Object.keys(s).filter(k => k[0] === p).reduce((a, k) => a + s[k], 0); }
function selfTotals() { const w = $('#scw'), o = $('#sco'); if (w) w.textContent = `${bnNum(selfSum('w'))}/১০`; if (o) o.textContent = `${bnNum(selfSum('o'))}/১০`; }


/* ================= পুরো বই: সাধারণ অংশ ================= */
let IDX = null; const ITEM = {}; let GLOSS = null;
async function getJSON(p) { const r = await fetch(p); if (!r.ok) throw new Error(p); return r.json(); }
async function loadIdx() { if (!IDX) IDX = await getJSON('data/index.json'); return IDX; }
async function loadItem(n) { if (!ITEM[n]) ITEM[n] = await getJSON('data/item-' + n + '.json'); return ITEM[n]; }
const AR = /[\u0600-\u06FF]/, BN = /[\u0980-\u09FF]/;
const isAr = s => AR.test(s) && !BN.test(s), isBn = s => BN.test(s) && !AR.test(s);
const UNIT_BN = n => (IDX.units[n].pre.find(b => b[0] === 'p') || ['', ''])[1];
const KEYS = [['goals', 'أَهْدَافُ'], ['remember', 'أَتَذَكَّرُ'], ['know', 'أَتَعَرَّفُ'], ['do', 'أَفْعَلُ'], ['qa', 'أَسْأَلُ'], ['cmd', 'الْأَمْرُ'], ['req', 'الطَّلَبُ'], ['dlg', 'الْحِوَارُ'], ['read', 'أَقْرَأُ'], ['rule', 'قَاعِدَةٌ'], ['vocab', 'جَدْوَلُ'], ['ex', 'التَّدْرِيبَاتُ'], ['write', 'أَكْتُبُ'], ['apply', 'أُطَبِّقُ'], ['self', 'أَقِيسُ'], ['ans', 'الْإِجَابَاتُ'], ['words', 'مُفْرَدَاتِي'], ['rules', 'قَوَاعِدِي']];
const keyOf = ar => (KEYS.find(k => ar.startsWith(k[1])) || ['other'])[0];
const HOW = Object.fromEntries(SECS.map(s => [s[0], s[3]]));
HOW.words = 'প্রতিটি সারির শব্দ জোরে পড়ুন; যেটির অর্থ মনে আসছে না, সেই পাঠটি আবার দেখুন।'; HOW.rules = 'প্রতিটি নিয়মের উদাহরণ জোরে বলুন, তারপর নিজে একটি করে বাক্য বানান।'; HOW.ans = 'নিজে করার পরে মিলিয়ে নিন।';
const SHORT = { goals: 'লক্ষ্য', remember: 'মনে করি', know: 'পরিচিত হই', do: 'করি ও বলি', qa: 'প্রশ্নোত্তর', cmd: 'আদেশ-নিষেধ', req: 'অনুরোধ', dlg: 'সংলাপ', read: 'পড়ি', rule: 'ব্যাকরণ', vocab: 'শব্দছক', ex: 'অনুশীলনী', write: 'লিখি', apply: 'প্রয়োগ', self: 'আত্মমূল্যায়ন', ans: 'উত্তরমালা', words: 'শব্দ এক নজরে', extra: 'বাড়তি সংলাপ', rules: 'ব্যাকরণ এক নজরে', drill: 'বলার ল্যাব' };
function ansMap(it) {
  const s = it.secs.find(x => keyOf(x.ar) === 'ans'); const m = {};
  if (s) s.b.forEach(b => { if (b[0] === 't') b[1].forEach(r => { if (r.length === 2 && !/^আমার নম্বর/.test(r[0])) m[r[0]] = r[1]; }); });
  return m;
}
const splitA = s => s.split(/\s+—\s+/);
const mixHTML = s => fmtMixed(s).replace(/<span lang="ar" class="ar" style="font-size:1.3em;display:inline">([^<]*)<\/span>/g, (m, t) => `<span lang="ar" class="ar snt" data-say="${t.replace(/"/g, '&quot;')}" style="font-size:1.3em;display:inline">${t}</span>`);
window.mixHTML = mixHTML; window.IC = IC; window.APP = { get S() { return S; }, save: () => save() };

/* ---------- state & unlocking ---------- */
const kindOf = n => IDX.items[n].kind;
function itemDone(n) { const s = IS(n); return !!s.done; }
function testPass(n) { const s = IS(n); if (!s.score) return false; return s.score[0] >= Math.ceil(s.score[1] * 0.6); }
function unlockedN(n) {
  if (S.open || n === 0) return true;
  const p = n - 1; if (!itemDone(p)) return false;
  if (kindOf(p) === 'test') return testPass(p);
  return true;
}
function lockWhy(n) { const p = n - 1; if (!itemDone(p)) return 'আগেরটি শেষ করুন'; return 'আগের পরীক্ষায় ৬০% নম্বর দরকার'; }
function itemProgress(n) {
  const s = IS(n); if (s.done) return 1; const it = IDX.items[n];
  const total = it.secs.length + (it.kind !== 'test' ? 1 : 0); return Math.min(0.95, Object.keys(s.seen).length / total);
}
function stamp() { const d = new Date(), k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; if (S.days[S.days.length - 1] !== k) { S.days.push(k); if (S.days.length > 400) S.days.shift(); } }
function streak() {
  let n = 0; const d = new Date();
  for (; ;) { const k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; if (S.days.includes(k)) { n++; d.setDate(d.getDate() - 1); } else break; }
  return n;
}

/* ---------- Bengali translation toggle ---------- */
function applyAr() { document.body.classList.toggle('noar', !!S.hideAr); const b = $('#arb'); if (b) { b.setAttribute('aria-pressed', S.hideAr ? 'true' : 'false'); b.querySelector('.lbl').textContent = S.hideAr ? 'আরবি ঢাকা' : 'আরবি'; } if (!S.hideAr) document.querySelectorAll('.ar.peek').forEach(a => a.classList.remove('peek')); }
function applyBn() { document.body.classList.toggle('nobn', !!S.hideBn); const b = $('#bnb'); if (b) { b.setAttribute('aria-pressed', S.hideBn ? 'true' : 'false'); b.querySelector('span').textContent = S.hideBn ? 'বাংলা ঢাকা' : 'বাংলা'; } }
document.addEventListener('click', e => {
  const t = e.target.closest('.nobn .bn-t, .nobn .line .bn, .nobn .bub .bn'); if (!t) return;
  t.classList.toggle('peek'); e.stopPropagation();
}, true);

/* ---------- speaking drill data ---------- */
function drillPairs(it) {
  const out = [], seen = new Set();
  const add = (ar, bn, kind) => { ar = (ar || '').trim(); bn = (bn || '').trim(); if (!ar || !bn || !isAr(ar) || seen.has(ar)) return; seen.add(ar); out.push({ ar, bn, k: kind }); };
  it.secs.forEach(sec => {
    const k = keyOf(sec.ar);
    if (!['know', 'do', 'qa', 'cmd', 'req', 'dlg', 'vocab'].includes(k)) return;
    let sub = '';
    sec.b.forEach(b => {
      if (b[0] === 'h') sub = b[1];
      if (b[0] !== 't') return;
      const rows = b[1];
      rows.forEach((r, ri) => {
        if (b[2] && ri === 0 && k !== 'dlg') return;
        if (k === 'know') add(r[0], r[1], 'বলি');
        else if (k === 'do') add(r[1], r[2], 'করি ও বলি');
        else if (k === 'dlg') add(r[1], r[2], 'সংলাপ');
        else if (k === 'qa' || k === 'req') { const bn = splitA(r[2] || ''); if (bn.length === 2) { add(r[0], bn[0], k === 'qa' ? 'প্রশ্ন' : 'অনুরোধ'); add(r[1], bn[1], k === 'qa' ? 'উত্তর' : 'সাড়া'); } else add(r[0] + ' — ' + r[1], r[2], k === 'qa' ? 'প্রশ্নোত্তর' : 'অনুরোধ'); }
        else if (k === 'cmd') { const bn = (r[2] || '').split(/\s+\/\s+/); if (bn.length === 2) { add(r[0], bn[0], 'আদেশ'); add(r[1], bn[1], 'নিষেধ'); } else add(r[0] + ' ' + r[1], r[2], 'আদেশ-নিষেধ'); }
        else if (k === 'vocab' && /الْعِبَارَاتُ/.test(sub) && r.length === 2) add(r[0].replace(/\s+\/\s+/g, '، '), r[1], 'অভিব্যক্তি');
        else if (k === 'vocab' && /أَسْئِلَةٌ/.test(sub) && r.length === 3) add(r[0].replace(/\s+\/\s+/g, '، '), r[2], 'কাজের প্রশ্ন');
      });
    });
  });
  return out;
}

/* ---------- generic lesson / review ---------- */
let gcur = { n: -1, sec: 0 };
async function renderItem(n) {
  const it = await loadItem(n);
  if (n <= 2) { cur = { les: n, sec: gcur.n === n ? cur.sec : (IS(n).last || 0) }; gcur.n = n; return renderLesson(); }
  if (n === 3) { gcur.n = n; return renderTest(); }
  if (it.kind === 'test') { gcur.n = n; return renderGTest(n, it); }
  if (gcur.n !== n) gcur = { n, sec: IS(n).last || 0 };
  const secs = it.secs.map((s, i) => ({ s, i, k: keyOf(s.ar) })).filter(x => x.k !== 'ans');
  if ((window.EXTRA || {})[n]) secs.push({ k: 'extra', s: { ar: 'حِوَارَاتٌ إِضَافِيَّةٌ', bn: 'বাড়তি সংলাপ' } });
  secs.push({ k: 'drill', s: { ar: 'نَتَكَلَّمُ', bn: 'বলার ল্যাব' } });
  if (gcur.sec >= secs.length) gcur.sec = 0;
  const st = IS(n), x = secs[gcur.sec]; st.last = gcur.sec; st.seen[x.k] = 1; save();
  const A = ansMap(it);
  app.innerHTML = `<div class="lhead"><div class="ar" lang="ar">${esc(it.ar)}</div><p>${esc(it.bn)}</p></div>
  ${stepsNav(secs.map(y => [y.k, SHORT[y.k] || esc(y.s.bn)]), gcur.sec, st.seen)}
  ${gcur.sec === 0 ? noticeHTML() : ''}
  <section class="sec">${secHead(x.k, esc(x.s.ar), esc(x.s.bn), HOW[x.k] || '')}<div id="body"></div></section>${nextCard(secs[gcur.sec + 1] && [secs[gcur.sec + 1].k, SHORT[secs[gcur.sec + 1].k] || esc(secs[gcur.sec + 1].s.bn)])}`;
  app.querySelectorAll('#steps button').forEach(b => b.onclick = () => { stopAll(); gcur.sec = +b.dataset.k; renderItem(n); });
  const on = app.querySelector('#steps .on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  const body = $('#body');
  if (x.k === 'drill') drillView(body, [n]);
  else if (x.k === 'extra') extraView(body, n);
  else G(body, x.s, x.k, n, A, it);
  popTips('I' + n + '-' + x.k);
  $('#navb').hidden = false;
  $('#prevb').disabled = gcur.sec === 0; $('#navt').textContent = `${bnNum(gcur.sec + 1)}/${bnNum(secs.length)}`;
  $('#nextb').textContent = gcur.sec === secs.length - 1 ? 'ইউনিটে ফিরুন' : 'পরের অংশ';
  $('#prevb').onclick = () => { stopAll(); gcur.sec--; renderItem(n); };
  $('#nextb').onclick = () => { stopAll(); if (gcur.sec === secs.length - 1) location.hash = 'unit-' + unitOf(n); else { gcur.sec++; renderItem(n); } };
  decorate(location.hash.slice(1));
  scrollTo(0, 0);
}
const nextCard = nx => `<button class="nextc" data-next>${nx ? `<span class="nxi">${ART.sec(nx[0], 26)}</span><span class="nxt"><small>পরের অংশ</small><b>${nx[1]}</b></span>` : `<span class="nxi">${IC.check}</span><span class="nxt"><small>পাঠ শেষ</small><b>ইউনিটে ফিরে যাই</b></span>`}<span class="nxa">${IC.back}</span></button>`;
const fem_ = w => /ة[\u064B-\u065F]*$/.test(w);
const GTAG = g => /مُؤَنَّث/.test(g || '') ? 'f' : /مُذَكَّر/.test(g || '') ? 'm' : '';
function nounCards(L) { return `<div class="wgrid">${L.map(o => { const g = o.g || (fem_(o.sg) ? 'f' : ''); return `<div class="wcard ${g}"><div class="wtop">${g ? `<span class="wg">${g === 'f' ? 'স্ত্রীলিঙ্গ' : 'পুংলিঙ্গ'}</span>` : '<span></span>'}${spkBtn(o.sg, 1)}</div><div class="ar wsg" lang="ar" data-say="${esc(o.sg)}">${esc(o.sg)}</div>${o.pl && o.pl !== '—' ? `<div class="wpl"><small>বহুবচন</small><span class="ar" lang="ar" data-say="${esc(o.pl.replace(/\s*\/\s*/g, '، '))}">${esc(o.pl)}</span></div>` : ''}<div class="wbn bn-t">${mixHTML(o.bn)}</div></div>`; }).join('')}</div>`; }
function verbCards(L) { const chip = (lab, w) => w && w !== '—' ? `<span class="vc"><small>${lab}</small><span class="ar" lang="ar" data-say="${esc(w)}">${esc(w)}</span></span>` : `<span class="vc off"><small>${lab}</small><span>—</span></span>`; return `<div class="vgrid">${L.map(o => `<div class="vcard"><div class="vh"><b class="bn-t">${mixHTML(o.bn)}</b>${spkBtn([o.p, o.m, o.a].filter(x => x && x !== '—').join('، '), 1)}</div><div class="ar vbig" lang="ar" data-say="${esc(o.m)}">${esc(o.m)}</div><div class="vchips">${chip('অতীত', o.p)}${chip('আদেশ', o.a)}${chip('মাসদার', o.s)}</div></div>`).join('')}</div>`; }
function phraseCards(L) { return `<div class="phgrid">${L.map(o => `<div class="phc"><span class="phq">${ART.sec('dlg', 22)}</span><div><div class="ar" lang="ar" data-say="${esc(o.ar.replace(/\s+\/\s+/g, '، '))}">${esc(o.ar)}</div><div class="bn bn-t">${mixHTML(o.bn)}</div></div>${spkBtn(o.ar.replace(/\s+\/\s+/g, '، '), 1)}</div>`).join('')}</div>`; }
function qaCards(L) { return `<div class="qagrid">${L.map(o => `<div class="qac"><div class="qrow q1"><span class="qt">প্রশ্ন</span><div class="ar" lang="ar" data-say="${esc(o.q)}">${esc(o.q)}</div>${spkBtn(o.q, 1)}</div><div class="qrow q2"><span class="qt">উত্তর</span><div class="ar" lang="ar" data-say="${esc(o.a)}">${esc(o.a)}</div>${spkBtn(o.a, 1)}</div>${o.bn ? `<div class="bn bn-t">${mixHTML(o.bn)}</div>` : ''}</div>`).join('')}</div>`; }
function cardTable(rows) {
  const h = rows[0].map(x => String(x).trim()), ix = n => h.indexOf(n), bi = h.findIndex(x => /বাংলা/.test(x)), B = rows.slice(1);
  if (ix('الْمُفْرَدُ') >= 0 && ix('الْجَمْعُ') >= 0 && bi >= 0) return nounCards(B.map(r => ({ sg: r[ix('الْمُفْرَدُ')], pl: r[ix('الْجَمْعُ')], bn: r[bi], g: ix('الْجِنْسُ') >= 0 ? GTAG(r[ix('الْجِنْسُ')]) : '' })));
  if (['الْمَاضِي', 'الْمُضَارِعُ', 'الْأَمْرُ', 'الْمَصْدَرُ'].every(n => ix(n) >= 0) && bi >= 0) return verbCards(B.map(r => ({ p: r[ix('الْمَاضِي')], m: r[ix('الْمُضَارِعُ')], a: r[ix('الْأَمْرُ')], s: r[ix('الْمَصْدَرُ')], bn: r[bi] })));
  if (ix('الْعِبَارَةُ') >= 0 && bi >= 0 && h.length <= 3) return phraseCards(B.map(r => ({ ar: r[ix('الْعِبَارَةُ')], bn: r[bi] })));
  if (ix('السُّؤَالُ') >= 0 && ix('نَمُوذَجُ الْإِجَابَةِ') >= 0) return qaCards(B.map(r => ({ q: r[ix('السُّؤَالُ')], a: r[ix('نَمُوذَجُ الْإِجَابَةِ')], bn: bi >= 0 ? r[bi] : '' })));
  return '';
}
function genTable(rows, hdr, cls = '', plain) {
  if (hdr && rows.length > 1 && !plain) { const c = cardTable(rows); if (c) return c; }
  const head = hdr ? rows[0] : null, body = hdr ? rows.slice(1) : rows;
  const cell = (c, row) => {
    if (!c) return '<td></td>';
    if (isAr(c)) return `<td class="ar" lang="ar" data-say="${esc(c.replace(/\s+\/\s+/g, '، '))}">${esc(c)}</td>`;
    const tr = isBn(c) && row.some(x => isAr(x));
    return `<td class="${tr ? 'bn-t' : ''}">${mixHTML(c)}</td>`;
  };
  return `<div class="scroll"><table class="tbl ${cls}">${head ? `<tr>${head.map(h => `<th>${mixHTML(h)}</th>`).join('')}</tr>` : ''}${body.map(r => `<tr>${r.map(c => cell(c, r)).join('')}</tr>`).join('')}</table></div>`;
}
const BLUE = /الْمَاضِي|الضَّمِيرُ|الْحَالَةُ|الصِّيغَةُ|الْإِعْرَابُ|الْقَاعِدَةُ|الْوَزْنُ|أَنَا/;
function qBox(t) { return `<div class="qbox">${mixHTML(t)}</div>`; }
function G(el, sec, k, n, A, it) {
  const B_ = sec.b; let html = '';
  if (['ex', 'write'].includes(k) || (k === 'read')) return GEX(el, sec, k, n, A);
  if (k === 'apply' || k === 'self') {
    html = B_.map((b, j) => b[0] === 'p' && (/^[১-৯]\./.test(b[1]) || b[1].startsWith('☐')) ? tickHTML(n, k + j, mixHTML(b[1].replace(/^☐\s*/, '').replace(/^[১-৯]\.\s*/, ''))) : blockHTML(b, k)).join('');
    if (k === 'self') html += selfDone(n);
    el.innerHTML = html; wireTicks(el, n); wireSelf(el, n); return;
  }
  if (k === 'remember') {
    const ans = splitA(A['মনে করি'] || ''); let q = 0;
    el.innerHTML = B_.map(b => {
      if (b[0] === 'p' && /^[১-৯]+\./.test(b[1])) { const a = ans[q] || ''; const id = 'rv' + q++; return `<div class="qa"><div class="q"><div>${mixHTML(b[1])}</div><button class="btn" data-rv="${id}">${IC.eye} উত্তর</button></div><div class="a reveal" id="${id}"><div class="q">${arDiv(a)}${spkBtn(a, 1)}</div></div></div>`; }
      return blockHTML(b, k);
    }).join('');
    el.querySelectorAll('[data-rv]').forEach(b => b.onclick = () => { const r = $('#' + b.dataset.rv); r.classList.add('on'); const s = r.querySelector('[data-say]'); if (s) speak(s.dataset.say); });
    return;
  }
  if (k === 'dlg') return GDLG(el, sec);
  if (k === 'goals') {
    const gl = B_.filter(b => b[0] === 'p' && /^[১-৯]+\.\s*/.test(b[1])).map(b => mixHTML(b[1].replace(/^[১-৯]+\.\s*/, '')));
    el.innerHTML = goalsHTML(n, gl) + B_.filter(b => !(b[0] === 'p' && (/^[১-৯]+\./.test(b[1]) || /পারব:?$/.test(b[1])))).map(b => blockHTML(b, k)).join('');
    return;
  }
  let grp = 0;
  html = B_.map(b => {
    if (b[0] !== 't') return blockHTML(b, k);
    const rows = b[1], hdr = b[2];
    if (k === 'know' && rows[0].length === 2) { const id = 'g' + grp++; const body = (hdr ? rows.slice(1) : rows); return playBar(id) + `<div data-grp="${id}">${body.map((r, j) => lineHTML(bnNum(j + 1), r[0], r[1])).join('')}</div>`; }
    if (k === 'do' && rows[0].length === 3) { const id = 'g' + grp++; const body = (hdr ? rows.slice(1) : rows); return playBar(id, `<label class="switch"><input type="checkbox" data-hide="${id}"> বই না দেখে বলি</label>`) + `<div data-grp="${id}">${body.map(r => lineHTML(esc(r[0]), r[1], r[2])).join('')}</div>`; }
    if ((k === 'qa' || k === 'cmd' || k === 'req') && rows[0].length === 3) {
      const body = hdr ? rows.slice(1) : rows, h = hdr ? rows[0] : ['', '', ''];
      return `<div class="row" style="margin:6px 0"><button class="btn p" data-allc>${IC.play} সব শুনি</button>${k !== 'cmd' ? `<label class="switch"><input type="checkbox" data-hide2> দ্বিতীয় অংশ ঢেকে নিজে বলি</label>` : ''}</div>` + body.map(r => `<div class="qa"><div class="small">${mixHTML(h[0])}</div><div class="q">${arDiv(r[0])}${spkBtn(r[0], 1)}</div><div class="small">${mixHTML(h[1])}</div><div class="q">${arDiv(r[1], 'two')}${spkBtn(r[1], 1)}</div><div class="small bn-t">${mixHTML(r[2])}</div></div>`).join('');
    }
    if (rows.length && rows[0].length === 1) return `<div class="box">${mixHTML(rows.map(r => r[0]).join(' '))}</div>`;
    const blue = hdr && BLUE.test(rows[0].join(' ')) || k === 'rule' || k === 'rules';
    return genTable(rows, hdr, blue ? 'blue' : '');
  }).join('');
  el.innerHTML = html;
  wirePlay(el);
  el.querySelectorAll('[data-hide]').forEach(c => c.onchange = () => el.querySelectorAll(`[data-grp="${c.dataset.hide}"] .ar`).forEach(a => a.classList.toggle('hid', c.checked)));
  const h2 = el.querySelector('[data-hide2]'); if (h2) h2.onchange = () => el.querySelectorAll('.ar.two').forEach(a => a.classList.toggle('hid', h2.checked));
  const ac = el.querySelector('[data-allc]'); if (ac) ac.onclick = () => playSeq([...el.querySelectorAll('.qa .ar[data-say]')].map(a => ({ el: a.closest('.qa'), text: a.dataset.say })));
}
const CUE = /(ুন|ুন।|ুন:)(\s|।|$|,)|উত্তর.*শেষে আছে|উত্তরমালায় আছে|নিচের বোতামে আছে/;
function blockHTML(b, k) {
  if (b[0] === 'h') return `<h4>${mixHTML(b[1])}</h4>`;
  if (b[0] === 'p') return isAr(b[1]) ? `<div class="qq row" style="margin:6px 0">${arDiv(b[1])}${spkBtn(b[1], 1)}</div>` : CUE.test(b[1]) && b[1].length < 160 ? `<p class="cue">${IC.info}<span>${mixHTML(b[1])}</span></p>` : `<p>${mixHTML(b[1])}</p>`;
  if (b[0] === 'q') return qBox(b[1]);
  if (b[0] === 'box') return `<div class="box">${mixHTML(b[1])}</div>`;
  if (b[0] === 't') return genTable(b[1], b[2]);
  if (b[0] === 'pass') return passHTML(b);
  return '';
}
const arSents = p => (String(p).match(/[^.!؟]+(?:[.!؟]+[»"”]*[.!؟]*)?/g) || [p]).map(s => s.trim()).filter(Boolean);
const bnSents = t => String(t || '').split(/(?<=[।?!]["”»]?)\s+/).map(x => x.trim()).filter(Boolean);
/* আরবি বাক্য ও বাংলা অনুবাদের বাক্য মেলানো (দৈর্ঘ্য ও যতিচিহ্ন দেখে) */
function alignTr(A, B) {
  const LA = x => x.replace(/[\u064B-\u065F\u0670]/g, '').length, k = B.join('').length / Math.max(1, A.map(LA).reduce((a, b) => a + b, 0));
  const pun = x => /[؟?]$/.test(x) ? '?' : /!["»”]?\.?$/.test(x) ? '!' : '.';
  const n = A.length, m = B.length, D = [...Array(n + 1)].map(() => Array(m + 1).fill(1e9)), P = [...Array(n + 1)].map(() => Array(m + 1).fill(null)); D[0][0] = 0;
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { if (D[i][j] >= 1e9) continue;
    for (const [di, dj] of [[1, 1], [2, 1], [1, 2], [3, 1], [1, 3]]) { if (i + di > n || j + dj > m) continue;
      const la = A.slice(i, i + di).map(LA).reduce((a, b) => a + b, 0) * k, lb = B.slice(j, j + dj).join(' ').length;
      let c = Math.abs(Math.log((lb + 5) / (la + 5))) * 10 + (di === 1 && dj === 1 ? 0 : 6 + 3 * (di + dj - 3));
      if (pun(A[i + di - 1]) !== pun(B[j + dj - 1]) && pun(B[j + dj - 1]) !== '.') c += 4;
      if (D[i][j] + c < D[i + di][j + dj]) { D[i + di][j + dj] = D[i][j] + c; P[i + di][j + dj] = [di, dj]; } } }
  if (!P[n][m]) return null;
  const out = Array(n); let i = n, j = m; while (i || j) { const [di, dj] = P[i][j]; const t = B.slice(j - dj, j).join(' '); for (let x = i - di; x < i; x++) out[x] = t; i -= di; j -= dj; }
  return out;
}
function setTr(root, tr) { const ss = [...root.querySelectorAll('.passage .snt')]; if (!ss.length || !tr) return; const a = alignTr(ss.map(x => x.dataset.say), bnSents(tr)); if (a) ss.forEach((x, k) => x.dataset.tr = a[k]); }
function passHTML(b) { const sents = arSents; return `<div class="passage"><h4>${esc(b[1])}</h4>${b[2].map(p => `<p>${sents(p).map(s => `<span class="snt" data-say="${esc(s)}">${esc(s)}</span>`).join(' ')}</p>`).join('')}</div><div class="row" style="margin:10px 0"><button class="btn p" data-pall>${IC.play} পুরোটা শুনি</button></div>`; }
function wirePass(el) { el.querySelectorAll('[data-pall]').forEach(b => b.onclick = () => { const p = b.parentNode.previousElementSibling; playSeq([...p.querySelectorAll('.snt')].map(s => ({ el: s, text: s.dataset.say, pause: 250 }))); }); }
function GDLG(el, sec) {
  const rowsAll = []; let intro = '', html = '';
  sec.b.forEach(b => { if (b[0] === 't' && b[1][0].length === 3 && /:$/.test(b[1][0][0])) rowsAll.push(...b[1]); });
  const dl = rowsAll.map(r => [r[0].replace(/:$/, ''), r[1], r[2]]);
  const pre = sec.b.filter(b => !(b[0] === 't' && b[1][0].length === 3 && /:$/.test(b[1][0][0])));
  const names = [...new Set(dl.map(r => r[0]))], col = ['#2E6B5E', '#3F6E94', '#8a6d1f', '#7a4a7a'];
  const FEM = /مَرْيَمُ|الْأُمُّ|الْجَدَّةُ|أُمِّي|الْبَائِعَةُ|الْمُوَظَّفَةُ|الصَّيْدَلَانِيَّةُ|فَاطِمَةُ|خَدِيجَةُ|عَائِشَةُ|زَيْنَبُ|سَارَةُ|الْأُخْتُ|الطَّبِيبَةُ|الْخَالَةُ|الْعَمَّةُ|الْجَارَةُ|الْمُعَلِّمَةُ/;
  const pitch = nm => FEM.test(nm) ? 1.2 : (/حَمْزَةُ/.test(nm) ? 1.35 : (names.indexOf(nm) % 2 ? 0.85 : 0.95));
  const itN = gcur.n, itK = IDX && IDX.items[itN] ? IDX.items[itN].kind : 'lesson';
  const cap = pre.filter(b => b[0] === 'p' && !isAr(b[1])).map(b => mixHTML(b[1])).join(' '), rest = pre.filter(b => !(b[0] === 'p' && !isAr(b[1])));
  el.innerHTML = rest.filter(b => b[0] !== 'box').map(b => blockHTML(b, 'dlg')).join('') + ART.scene(itN, itK, names.map(nm => `<div class="who">${ART.person(nm, FEM.test(nm) ? 'f' : gOf(nm), 60)}<span class="ar" lang="ar">${esc(nm)}</span></div>`).join(''), cap)+`
  <div class="row"><button class="btn p" id="dall">${IC.play} পুরো সংলাপ</button>${names.map(nm => `<button class="btn b" data-role="${esc(nm)}">${IC.mic}<span class="ar" lang="ar">${esc(nm)}</span></button>`).join('')}</div>
  <div id="dl">${dl.map((r, k) => `<div class="bub ${names.indexOf(r[0]) % 2 ? 'r' : ''}"><div class="nm">${ART.person(r[0], FEM.test(r[0]) ? 'f' : gOf(r[0]), 30)}<span class="ar" lang="ar">${esc(r[0])}</span>${spkBtn(r[1], 1)}</div>${arDiv(r[1])}<div class="bn">${esc(r[2])}</div></div>`).join('')}</div><div id="rolebar" class="box" style="display:none"></div>${rest.filter(b => b[0] === 'box').map(b => blockHTML(b, 'dlg')).join('')}`;
  wirePass(el);
  const bubs = [...el.querySelectorAll('.bub')];
  bubs.forEach((b, k) => b.querySelectorAll('[data-say]').forEach(a => { a.dataset.pitch = pitch(dl[k][0]); a.dataset.g = gOf(dl[k][0]); }));
  el.querySelector('#dall').onclick = () => playSeq(dl.map((r, k) => ({ el: bubs[k], text: r[1], pitch: pitch(r[0]), g: gOf(r[0]), pause: 500 })));
  el.querySelectorAll('[data-role]').forEach(b => b.onclick = () => roleRun(b.dataset.role));
  async function roleRun(me) {
    stopAll(); const run = { stop: false }; playing = run; $('#stopb').classList.add('on');
    bubs.forEach((b, k) => { b.classList.toggle('me', dl[k][0] === me); b.querySelector('.ar[data-say]').classList.toggle('hid', dl[k][0] === me); });
    const bar = el.querySelector('#rolebar'); bar.style.display = 'block';
    for (let k = 0; k < dl.length && !run.stop; k++) {
      const r = dl[k], b = bubs[k]; b.scrollIntoView({ block: 'center', behavior: 'smooth' }); b.classList.add('playing');
      if (r[0] === me) {
        bar.innerHTML = `<b>আপনার পালা:</b> «${esc(r[2])}» আরবিতে বলুন।<div class="row" style="margin-top:8px"><button class="btn p" id="rgo">বলেছি, মিলিয়ে দেখি</button></div>`;
        await new Promise(res => { bar.querySelector('#rgo').onclick = res; const iv = setInterval(() => { if (run.stop) { clearInterval(iv); res(); } }, 300); });
        if (run.stop) break;
        b.querySelector('.ar[data-say]').classList.remove('hid'); bar.innerHTML = 'সঠিক বাক্য শুনুন…';
        await say(r[1], { pitch: pitch(r[0]), g: gOf(r[0]) }); await wait(500);
      } else { bar.innerHTML = `<span class="ar" lang="ar">${esc(r[0])}</span> বলছে…`; await say(r[1], { pitch: pitch(r[0]), g: gOf(r[0]) }); await wait(400); }
      b.classList.remove('playing');
    }
    bar.innerHTML = run.stop ? 'থামানো হয়েছে।' : 'শেষ! এবার অন্য চরিত্র নিয়ে আবার করুন।';
    bubs.forEach(b => b.classList.remove('me', 'playing'));
    if (playing === run) { playing = null; $('#stopb').classList.remove('on'); }
  }
}

function extraView(el, n) {
  const D = (window.EXTRA || {})[n] || [];
  el.innerHTML = `<p class="cue">${ART.sec('extra', 18)}<span>বইয়ের বাইরে, এই পাঠ পর্যন্ত শেখা শব্দে</span></p>` + D.map((d, k) => `<div class="exb"><div class="eh"><b>সংলাপ ${bnNum(k + 1)}: ${esc(d.t)}</b></div><div class="eb" data-xd="${k}"></div></div>`).join('');
  D.forEach((d, k) => GDLG(el.querySelector(`[data-xd="${k}"]`), { b: [['p', d.scene], ['t', d.l.map(r => [r[0] + ':', r[1], r[2]]), 0]] }));
}

/* ---------- generic exercises (lessons 4–30, reviews) ---------- */
const NUM = /^([١-٩][٠-٩]*|[১-৯][০-৯]*)\.\s*/;
function groupsOf(blocks) {
  const gs = []; let g = null;
  blocks.forEach(b => {
    if ((b[0] === 'h' && /^[ক-হ]\.|^[১-৯]\./.test(b[1])) || (b[0] === 'p' && /^[ক-হ]\.\s+\S/.test(b[1]) && /[\u0980-\u09FF]/.test(b[1].slice(2)) && b[1].length < 90)) { g = { title: b[1], letter: b[1].split('.')[0].trim(), items: [], pre: [], bank: null, tables: [] }; gs.push(g); return; }
    if (!g) { g = { title: '', letter: '', items: [], pre: [], bank: null, tables: [], lead: true }; gs.push(g); }
    if (b[0] === 'p' && NUM.test(b[1])) g.items.push(b[1].replace(NUM, ''));
    else if (b[0] === 'p' && /\s—\s/.test(b[1]) && isAr(b[1]) && !g.items.length && !/نَمُوذَجٌ|…/.test(b[1]) && !g.bank) g.bank = splitA(b[1]);
    else if (b[0] === 't') g.tables.push(b);
    else g.pre.push(b);
  });
  return gs;
}
function GEX(el, sec, k, n, A, testCtx) {
  const gs = groupsOf(sec.b); const prefix = k === 'read' ? 'পড়ি' : k === 'write' ? 'লিখি' : '';
  setTimeout(() => setTr(el, A && A['অনুবাদ']), 0);
  el.innerHTML = gs.map((g, gi) => g.lead ? g.pre.concat(g.tables).map(b => blockHTML(b, k)).join('') : /^[ক-হ]\.\s*$/.test(g.title) ? `<span class="score" id="${k}s${gi}" hidden></span><div id="${k}b${gi}"></div>` : `<div class="exb"><div class="eh"><b>${mixHTML(g.title)}</b><span class="score" id="${k}s${gi}"></span></div><div class="eb" id="${k}b${gi}"></div></div>`).join('');
  wirePass(el);
  const trAll = k === 'read' && A ? (A['অনুবাদ'] || A['সারকথা']) : '', pb = el.querySelector('[data-pall]');
  if (trAll && pb) {
    pb.insertAdjacentHTML('afterend', `<button class="btn" data-trb>${IC.eye} ${A['অনুবাদ'] ? 'বাংলা অনুবাদ' : 'বাংলা সারকথা'}</button>`);
    pb.parentNode.insertAdjacentHTML('afterend', `<div class="reveal" data-trx><p>${esc(trAll)}</p></div>`);
    el.querySelector('[data-trb]').onclick = () => el.querySelector('[data-trx]').classList.toggle('on');
  }
  gs.forEach((g, gi) => {
    if (g.lead) return;
    const box = $('#' + k + 'b' + gi), key = k + gi;
    const aKey = testCtx ? testCtx.akey(g) : (prefix ? `${prefix} (${g.letter})` : g.letter);
    let ans = A[aKey]; if (ans === undefined && prefix === 'লিখি' && /অনুচ্ছেদ লিখুন/.test(g.title)) ans = A['লিখি (গ) নমুনা'];
    if (ans === undefined) { const sub = Object.keys(A).filter(x => x.startsWith(aKey + ' (')); if (sub.length) ans = sub.map(x => A[x]).join(' — '); } /* «ঝ (১)», «ঝ (২)» আলাদা থাকলে একসঙ্গে */
    const o = { n, key, scoreEl: $('#' + k + 's' + gi), test: testCtx, marks: testCtx ? testCtx.marks(g) : 1 };
    buildGroup(box, g, ans, o);
  });
  if (!testCtx) wireTicks(el, n);
}
function buildGroup(box, g, ans, o) {
  /* «১৫ — ২০ — ৪৮»-এর মতো সারি শব্দভাণ্ডার নয়, নিজেই প্রশ্ন */
  if (g.bank && !g.items.length && ans && splitA(ans).length === g.bank.length) { g.items = g.bank; g.bank = null; }
  const items = g.items, A = ans ? splitA(ans) : [], fit = A.length === items.length;
  const pre = g.pre.map(b => blockHTML(b, 'ex')).join('');
  const t0 = g.tables[0];
  /* ঘটনার ক্রম: উত্তর হলো বাক্য-নম্বরের ধারা */
  if (/ক্রম অনুযায়ী/.test(g.title) && fit && A.every(x => /^[১-৯]$/.test(x))) return gOrder(box, pre, items, A.map(x => '১২৩৪৫৬৭৮৯'.indexOf(x)), o);
  /* match */
  if (t0 && t0[1].every(r => r.length === 2 && NUM.test(r[0]) && /^[ক-হ]\./.test(r[1])) && ans && /\d|[১-৯]-/.test(ans)) {
    const L = t0[1].map(r => r[0].replace(NUM, '')), Rr = t0[1].map(r => r[1].replace(/^[ক-হ]\.\s*/, ''));
    const letters = t0[1].map(r => r[1].split('.')[0]);
    const pairs = A.map(x => { const m = x.match(/([১-৯])-([ক-হ])/); return m ? [L['১২৩৪৫৬৭৮৯'.indexOf(m[1])], Rr[letters.indexOf(m[2])]] : null; }).filter(Boolean);
    if (pairs.length === L.length) return gMatch(box, pre, pairs, o);
  }
  if (/✓/.test(g.title) && fit) return gChoice(box, pre, items.map((q, j) => ({ q, opts: ['✓ ঠিক', '✗ ভুল'], a: /✓/.test(A[j]) ? 0 : 1 })), o);
  if (g.bank && fit && items.some(x => /…/.test(x))) return gBank(box, pre, g.bank, items, A, o);
  if (fit && items.length && items.every(x => /\(([^()]+\/[^()]+)\)/.test(x) && AR.test(x))) {
    const qs = items.map((q, j) => { const m = q.match(/\(([^()]+\/[^()]+)\)/); const opts = m[1].split('/').map(x => x.trim()); return { q: q.replace(m[0], '(………)'), opts, a: opts.indexOf(A[j].replace(/[.،]$/, '').trim()), ar: true }; });
    if (qs.every(x => x.a >= 0)) return gChoice(box, pre, qs, o);
  }
  if (items.length && items.every(x => /\s\/\s/.test(x) && isAr(x)) && fit) return gTiles(box, pre, items, A, o);
  if (/অনুচ্ছেদ লিখুন/.test(g.title)) return gPara(box, pre, g, ans, o);
  return gReveal(box, pre, g, A, fit, ans, o);
}
function scoreSet(o, s, m) {
  if (o.test) { o.test.set(o.key, s, m); return; }
  setScore(o.n, o.key, s, m); if (o.scoreEl) o.scoreEl.textContent = `${bnNum(s)}/${bnNum(m)}`;
}
function prevScore(o) { if (o.test) return null; const p = IS(o.n).ex[o.key]; if (p && o.scoreEl) o.scoreEl.textContent = `${bnNum(p.s)}/${bnNum(p.m)}`; return p; }
function qLine(q, j) { return `<div class="qq"><b>${bnNum(j + 1)}.</b>${isAr(q) ? arDiv(q) + spkBtn(q.replace(/\(?…+\)?/g, ' '), 1) : `<span>${mixHTML(q)}</span>`}</div>`; }
function gChoice(box, pre, qs, o) {
  if (!qs) return false;
  const res = new Array(qs.length).fill(null);
  box.innerHTML = pre + qs.map((x, j) => `<div class="item" data-j="${j}">${qLine(x.q, j)}<div class="opts">${x.opts.map((op, i) => `<button class="opt ${isAr(op) ? 'ar' : ''}" ${isAr(op) ? 'lang="ar"' : ''} data-i="${i}">${esc(op)}</button>`).join('')}</div><div class="fb"></div></div>`).join('') + (o.test ? '' : '<div class="row" style="margin-top:8px"><button class="btn" data-reset>আবার করি</button></div>');
  box.querySelectorAll('.item').forEach(row => {
    const j = +row.dataset.j, x = qs[j], fb = row.querySelector('.fb');
    row.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (res[j] !== null || (o.test && o.test.locked())) return;
      const good = +b.dataset.i === x.a; res[j] = good;
      b.classList.add(good ? 'ok' : 'bad'); if (!good) row.querySelector(`.opt[data-i="${x.a}"]`).classList.add('ok');
      fb.className = 'fb ' + (good ? 'ok' : 'bad'); fb.textContent = good ? 'সঠিক!' : 'ভুল। সবুজটি সঠিক।';
      if (good && x.ar) say(x.q.replace('(………)', x.opts[x.a]));
      if (res.every(r => r !== null)) scoreSet(o, res.filter(Boolean).length * o.marks, qs.length * o.marks);
    });
  });
  const rb = box.querySelector('[data-reset]'); if (rb) rb.onclick = () => gChoice(box, pre, qs, o);
  prevScore(o); return true;
}
function gBank(box, pre, bank, items, A, o) {
  const pick = new Array(items.length).fill(-1); let checked = false;
  const draw = () => {
    box.innerHTML = pre + `<p class="small">প্রতিটি শব্দ একবারই বসবে। আগে ফাঁকা ঘরটি ছুঁয়ে বাছাই করুন, তারপর নিচের শব্দ ছুঁয়ে দিন।</p><div class="tiles" style="direction:rtl">${bank.map((w, i) => `<button class="tile ${pick.includes(i) ? 'used' : ''}" data-w="${i}">${esc(w)}</button>`).join('')}</div>` +
      items.map((q, j) => { const parts = q.split(/…+/); const w = pick[j] >= 0 ? bank[pick[j]] : '………'; const ok = checked ? (pick[j] >= 0 && bank[pick[j]] === A[j]) : null; return `<div class="item"><div class="qq"><b>${bnNum(j + 1)}.</b><div class="ar" lang="ar">${esc(parts[0])}<button class="slot ${sel === j ? 'sel' : ''} ${ok === true ? 'ok' : ok === false ? 'bad' : ''}" data-s="${j}">${esc(w)}</button>${esc(parts.slice(1).join(''))}</div></div>${checked && !ok ? `<div class="fb bad">সঠিক: <span lang="ar" class="ar" style="display:inline;font-size:1.2em">${esc(A[j])}</span></div>` : ''}</div>`; }).join('') +
      `<div class="row" style="margin-top:8px">${checked ? (o.test ? '' : '<button class="btn" data-reset>আবার করি</button>') : '<button class="btn p" data-chk>মিলাই</button>'}</div>`;
    box.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { if (checked) return; const j = +b.dataset.s; if (pick[j] >= 0) { pick[j] = -1; sel = j; } else sel = j; draw(); });
    box.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { if (checked || b.classList.contains('used')) return; let j = sel >= 0 ? sel : pick.indexOf(-1); if (j < 0) return; pick[j] = +b.dataset.w; sel = pick.indexOf(-1); draw(); });
    const c = box.querySelector('[data-chk]'); if (c) c.onclick = () => { if (pick.includes(-1)) { toast('সব ঘর পূরণ করুন।'); return; } if (o.test && o.test.locked()) return; checked = true; const s = items.filter((_, j) => bank[pick[j]] === A[j]).length; scoreSet(o, s * o.marks, items.length * o.marks); draw(); };
    const r = box.querySelector('[data-reset]'); if (r) r.onclick = () => { pick.fill(-1); checked = false; sel = 0; draw(); };
  };
  let sel = 0; draw(); prevScore(o); return true;
}
function gMatch(box, pre, pairs, o) {
  const tmp = document.createElement('div'); box.innerHTML = pre; box.appendChild(tmp);
  matchBlock(tmp, pairs, { i: o.n, key: o.key, seed: o.key + o.n, scoreEl: o.scoreEl || document.createElement('span'), onDone: (s, m) => scoreSet(o, s * o.marks, m * o.marks) });
  return true;
}
function gOrder(box, pre, items, seq, o) {
  const tmp = document.createElement('div'); box.innerHTML = pre + '<p class="small">ঘটনাগুলো যে ক্রমে ঘটেছে, সেই ক্রমে বাক্যগুলো একে একে ছুঁয়ে দিন।</p>'; box.appendChild(tmp);
  ordBlock(tmp, [{ t: items, ok: [seq.map(x => items[x])], end: '', bn: '' }], { i: o.n, key: o.key, seed: o.key + o.n, scoreEl: o.scoreEl, onDone: (s, m) => scoreSet(o, s * o.marks, m * o.marks) });
  return true;
}
function gTiles(box, pre, items, A, o) {
  const its = items.map((x, j) => { const t = x.split(/\s+\/\s+/).map(s => s.trim()); const end = (A[j].match(/[.؟!]$/) || ['.'])[0]; const okw = A[j].replace(/[.؟!]$/, '').replace(/،/g, '').split(/\s+/); return { t, ok: [okw].concat(((window.ORD_ALT || {})[A[j]] || []).map(x => x.split(' '))), end, bn: '' }; });
  const tmp = document.createElement('div'); box.innerHTML = pre + '<p class="small">আরবিতে অনেক সময় একাধিক শুদ্ধ ক্রম হয়; প্রচলিত শুদ্ধ ক্রমগুলোও ঠিক ধরা হয়।</p>'; box.appendChild(tmp);
  ordBlock(tmp, its, { i: o.n, key: o.key, seed: o.key + o.n, scoreEl: o.scoreEl, each: false, gen: true, onDone: (s, m) => scoreSet(o, s * o.marks, m * o.marks), tileMatch: true });
  return true;
}
function gPara(box, pre, g, ans, o) {
  const id = 'ta' + o.key;
  box.innerHTML = pre + `<textarea id="${id}" lang="ar" dir="rtl" placeholder="এখানে আরবিতে লিখুন (খাতায় লিখলেও চলবে)"></textarea><div class="row"><button class="btn" data-sm>${IC.eye} নমুনা দেখি</button><button class="btn" data-rd>${IC.spk} আমার লেখা শুনি</button></div>${ans ? `<div class="reveal" data-smr><div class="qq">${arDiv(ans)}${spkBtn(ans, 1)}</div></div>` : ''}<p class="small">অনুচ্ছেদ অ্যাপ নিজে যাচাই করে না; শিক্ষককে দেখান।</p>`;
  const ta = box.querySelector('textarea'), st = o.test ? o.test.st : IS(o.n); st.txt = st.txt || {}; ta.value = st.txt[o.key] || ''; ta.oninput = () => { st.txt[o.key] = ta.value; save(); };
  box.querySelector('[data-sm]').onclick = () => { const r = box.querySelector('[data-smr]'); if (r) r.classList.add('on'); };
  box.querySelector('[data-rd]').onclick = () => ta.value.trim() ? speak(ta.value) : toast('আগে কিছু লিখুন।');
  if (!o.test) scoreSet(o, 0, 0);
  return true;
}
function gReveal(box, pre, g, A, fit, ans, o) {
  const items = g.items, res = new Array(items.length).fill(null);
  const one = (a) => a ? (isAr(a) ? `<div class="qq">${arDiv(a)}${spkBtn(a.replace('…', ''), 1)}</div>` : `<div>${mixHTML(a)}</div>`) : '';
  const tables = g.tables.map(t => genTable(t[1], t[2], 'blue', 1)).join('');
  box.innerHTML = pre + tables + items.map((q, j) => `<div class="item" data-j="${j}">${qLine(q, j)}${fit ? `<div class="row" style="margin-top:6px"><button class="btn" data-rv>${IC.eye} উত্তর</button></div><div class="reveal">${one(A[j])}<div class="row" style="margin-top:6px"><button class="btn" data-m="1">মিলেছে</button><button class="btn" data-m="0">মেলেনি</button></div></div>` : ''}</div>`).join('') +
    (!fit && ans ? `<div class="row" style="margin-top:8px"><button class="btn" data-rvall>${IC.eye} উত্তর দেখি</button></div><div class="reveal" data-all>${splitA(ans).map(one).join('')}<p class="small">নিজের উত্তর মিলিয়ে নিন:</p><div class="row"><button class="btn" data-allm="1">সব মিলেছে</button><button class="btn" data-allm="0">কিছু মেলেনি</button></div></div>` : '') +
    (!ans ? '<p class="small">মুখে বলুন বা খাতায় লিখুন; এর উত্তর নিজের জীবন থেকে।</p><div class="row"><button class="btn" data-allm="1">করেছি</button></div>' : '');
  box.querySelectorAll('.item').forEach(row => {
    const j = +row.dataset.j, rv = row.querySelector('[data-rv]');
    if (rv) rv.onclick = () => { row.querySelector('.reveal').classList.add('on'); const s = row.querySelector('.reveal [data-say]'); if (s) say(s.dataset.say); };
    row.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { if (res[j] !== null || (o.test && o.test.locked())) return; res[j] = b.dataset.m === '1'; b.classList.add(res[j] ? 'ok' : 'bad'); b.classList.add('opt'); if (res.every(r => r !== null)) scoreSet(o, res.filter(Boolean).length * o.marks, items.length * o.marks); });
  });
  const ra = box.querySelector('[data-rvall]'); if (ra) ra.onclick = () => box.querySelector('[data-all]').classList.add('on');
  box.querySelectorAll('[data-allm]').forEach(b => b.onclick = () => { if (o.test && o.test.locked()) return; const m = Math.max(1, items.length); scoreSet(o, b.dataset.allm === '1' ? m * o.marks : 0, m * o.marks); box.querySelectorAll('[data-allm]').forEach(x => x.classList.remove('ok')); b.classList.add('ok'); });
  prevScore(o); return true;
}
function exKeys(n) { const it = ITEM[n]; const s = it.secs.find(x => keyOf(x.ar) === 'ex'); if (!s) return []; return groupsOf(s.b).map((g, gi) => g.lead ? null : 'ex' + gi).filter(Boolean); }
function selfDone(n) {
  const st = IS(n), keys = exKeys(n), left = keys.filter(k => !st.ex[k]);
  let a = 0, m = 0; Object.values(st.ex).forEach(x => { a += x.s; m += x.m; });
  return `<div class="result"><div>অনুশীলনীর অংশ শেষ: ${bnNum(keys.length - left.length)}/${bnNum(keys.length)}</div><div class="big">${bnNum(a)}/${bnNum(m)}</div><div class="small">অনুশীলনী, পড়ি ও লিখি অংশের নম্বর</div></div>` +
    (st.done ? `<p class="fb ok">এটি সম্পন্ন হয়েছে।</p><div class="row"><button class="btn p" data-next>পরেরটিতে যাই</button></div>` : `<div class="row"><button class="btn p" data-fin ${left.length ? 'disabled' : ''}>সম্পন্ন</button></div>${left.length ? '<p class="small">«সম্পন্ন» চালু হবে অনুশীলনীর সব অংশ একবার করার পরে।</p>' : ''}`);
}
function wireSelf(el, n) {
  const f = el.querySelector('[data-fin]'); if (f) f.onclick = () => { IS(n).done = 1; save(); toast('মাশাআল্লাহ! সম্পন্ন।'); renderItem(n); };
  const g = el.querySelector('[data-next]'); if (g) g.onclick = () => { location.hash = 'item-' + (n + 1); };
}

/* ---------- generic unit test ---------- */
function renderGTest(n, it) {
  $('#navb').hidden = true;
  const st = IS(n); st.t = st.t || {}; const T = st.t; T.sc = T.sc || {}; T.self = T.self || {};
  const A = ansMap(it), parts = it.secs.filter(s => keyOf(s.ar) !== 'ans' && !/^الْإِجَابَاتُ/.test(s.ar));
  const ansSec = it.secs.find(s => /^الْإِجَابَاتُ/.test(s.ar));
  const rubP = ansSec ? ansSec.b.filter(b => b[0] === 'p' && /^(লেখা|বলা):/.test(b[1])).map(b => b[1]) : [];
  const rub = t => { const p = rubP.find(x => x.startsWith(t)); if (!p) return []; return p.replace(/^[^:]+:\s*/, '').replace(/।$/, '').split(/\s+—\s+/).map(x => { const m = x.match(/^(.*)\s([০-৯]+)$/); return m ? [m[1], +m[2].replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d))] : null; }).filter(Boolean); };
  const bands = ansSec ? (ansSec.b.find(b => b[0] === 't' && /আমার নম্বর/.test(b[1][0][0])) || [0, []])[1].slice(1) : [];
  const toN = s => +String(s).replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
  const full = parts.reduce((a, s) => { const m = s.bn.match(/=\s*([০-৯]+)\)|\(([০-৯]+)\)/); return a + (m ? toN(m[1] || m[2]) : 0); }, 0);
  const locked = () => !!T.res;
  app.innerHTML = `<div class="lhead"><div class="ar" lang="ar">${esc(it.ar)}</div><p>${esc(it.bn)}</p></div>${(it.pre || []).filter(b => b[0] === 'p').slice(1).map(b => `<p>${mixHTML(b[1])}</p>`).join('')}
  <div class="how">বই বন্ধ রেখে, ঘড়ি ধরে পরীক্ষা দিন। যেগুলো অ্যাপ নিজে মেলাতে পারে, সেগুলো তখনই নম্বর পায়; বাকিগুলোতে «উত্তর» দেখে নিজেই «মিলেছে» বা «মেলেনি» চাপুন। লেখা ও মৌখিক অংশে বইয়ের নিয়মে নম্বর দিন, তারপর «ফল সংরক্ষণ» চাপুন।</div>
  ${parts.map((s, pi) => `<div class="exb"><div class="eh"><b><span lang="ar" class="ar" style="display:inline">${esc(s.ar)}</span> · ${mixHTML(s.bn)}</b><span class="score" id="tps${pi}"></span></div><div class="eb" id="tpb${pi}"></div></div>`).join('')}
  <div id="tres"></div><div class="row" style="margin:16px 0">${T.res ? '<button class="btn" id="tagain">আবার পরীক্ষা দিই</button>' : '<button class="btn p" id="tsub">ফল সংরক্ষণ</button>'}<button class="btn" id="thome">প্রথম পাতা</button></div>`;
  parts.forEach((s, pi) => {
    const box = $('#tpb' + pi), letter = s.bn.split('.')[0].trim(), m = s.bn.match(/×([০-৯]+)/), per = m ? toN(m[1]) : 1;
    const isW = /الْكِتَابَةُ/.test(s.ar), isO = /الْكَلَامُ/.test(s.ar);
    if (isW || isO) {
      const rb = rub(isW ? 'লেখা' : 'বলা'), p = isW ? 'w' + pi : 'o' + pi;
      const sample = isW ? A[letter + ' নমুনা'] : null;
      box.innerHTML = s.b.map(b => b[0] === 'p' && NUM.test(b[1]) ? `<div class="line"><span class="num">${esc(b[1].match(NUM)[1])}</span><div>${mixHTML(b[1].replace(NUM, ''))}</div></div>` : blockHTML(b, 'test')).join('') +
        (isW ? `<textarea id="tw${pi}" lang="ar" dir="rtl"></textarea>${sample ? `<div class="row"><button class="btn" data-sm>${IC.eye} নমুনা</button></div><div class="reveal" data-smr>${arDiv(sample)}</div>` : ''}` : '') +
        `<p class="small">নিজেই নম্বর দিন:</p>` + rb.map(([t, mx], ri) => `<div><span>${esc(t)} (${bnNum(mx)})</span><div class="rub">${Array.from({ length: mx + 1 }, (_, v) => `<button data-r="${p}${ri}" data-v="${v}" class="${T.self[p + ri] === v ? 'on' : ''}">${bnNum(v)}</button>`).join('')}</div></div>`).join('');
      const ta = box.querySelector('textarea'); if (ta) { T.txt = T.txt || {}; ta.value = T.txt[pi] || ''; ta.oninput = () => { T.txt[pi] = ta.value; save(); }; }
      const sm = box.querySelector('[data-sm]'); if (sm) sm.onclick = () => box.querySelector('[data-smr]').classList.add('on');
      box.querySelectorAll('.rub button').forEach(b => b.onclick = () => { if (locked()) return; T.self[b.dataset.r] = +b.dataset.v; save(); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); tot(); });
      return;
    }
    const ctx = { st: T, locked, set: (key, sc, mx) => { T.sc[key] = [sc, mx]; save(); tot(); }, marks: g => per, akey: g => /^[১-৯]$/.test(g.letter) ? `${letter} (${g.letter})` : letter };
    const fake = { ar: s.ar, b: s.b.some(b => b[0] === 'h' && /^[১-৯]\./.test(b[1])) ? s.b : [['h', letter + '.']].concat(s.b) };
    GEX(box, fake, 'tp' + pi, n, A, ctx);
  });
  function tot() {
    let a = 0; Object.values(T.sc).forEach(v => a += v[0]); Object.values(T.self).forEach(v => a += v);
    parts.forEach((s, pi) => { const el = $('#tps' + pi); let x = 0, y = 0; Object.entries(T.sc).forEach(([k, v]) => { if (k.startsWith('tp' + pi)) { x += v[0]; y += v[1]; } }); Object.entries(T.self).forEach(([k, v]) => { if (k.slice(1).startsWith(String(pi))) x += v; }); if (el) el.textContent = y || x ? bnNum(x) + (y ? '/' + bnNum(y) : '') : ''; });
    return a;
  }
  tot();
  const showRes = () => { const r = T.res; const total = r.total; const pct = total / r.full; const bi = bands.length === 3 ? (pct >= 0.8 ? 0 : pct >= 0.6 ? 1 : 2) : -1; $('#tres').innerHTML = `<div class="result"><div>মোট নম্বর</div><div class="big">${bnNum(total)}/${bnNum(r.full)}</div>${bi >= 0 ? `<h4>${mixHTML(bands[bi][1])}</h4><p>${esc(bands[bi][2])}</p>` : ''}</div>`; };
  if (T.res) showRes();
  const sb = $('#tsub'); if (sb) sb.onclick = () => { T.res = { total: tot(), full, at: Date.now() }; st.done = 1; st.score = [T.res.total, full]; save(); renderGTest(n, it); $('#tres').scrollIntoView({ block: 'start' }); };
  const ag = $('#tagain'); if (ag) ag.onclick = () => { st.t = {}; save(); renderGTest(n, it); };
  $('#thome').onclick = () => { location.hash = 'home'; };
  scrollTo(0, 0);
}

/* ---------- speaking drill ---------- */
async function drillView(el, ns, title) {
  let pool = [];
  for (const n of ns) { const it = await loadItem(n); drillPairs(it).forEach((p, j) => pool.push({ ...p, id: n + ':' + j, n })); ((window.EXTRA || {})[n] || []).forEach((d, di) => d.l.forEach((r, j) => pool.push({ ar: r[1], bn: r[2], k: 'বাড়তি সংলাপ', id: n + ':x' + di + '-' + j, n }))); }
  if (!pool.length) { el.innerHTML = '<p>এখানে বলার মতো বাক্য পাওয়া যায়নি।</p>'; return; }
  const kinds = [...new Set(pool.map(p => p.k))];
  let mode = S.dmode || 'bn', filt = 'all', q = [], pos = 0, show = false, okc = 0;
  const mastered = id => !!(S.drill[id]);
  const start = () => { q = shuf(pool.filter(p => filt === 'all' || p.k === filt), 'd' + Date.now()).map(x => x[0]); if (S.dfirst !== false) q.sort((a, b) => mastered(a.id) - mastered(b.id)); pos = 0; show = false; okc = 0; card(); };
  el.innerHTML = `${title ? `<h4>${esc(title)}</h4>` : ''}<p>এই অংশে মোট <b>${bnNum(pool.length)}</b>টি বলার কাজ, পাঠের সব বাক্য থেকে নেওয়া। আপনি পেরেছেন: <b id="dm">${bnNum(pool.filter(p => mastered(p.id)).length)}</b>টি।</p>
  <div class="row"><div class="seg"><button data-m="bn">বাংলা দেখে বলি</button><button data-m="ear">শুনে বলি</button></div></div>
  <div class="row" style="margin-top:8px"><select id="dk" aria-label="ধরন"><option value="all">সব ধরন</option>${kinds.map(k => `<option value="${esc(k)}">${esc(k)}</option>`).join('')}</select></div>
  <div id="dcard"></div>`;
  el.querySelectorAll('.seg button').forEach(b => { b.classList.toggle('on', b.dataset.m === mode); b.onclick = () => { mode = S.dmode = b.dataset.m; save(); el.querySelectorAll('.seg button').forEach(x => x.classList.toggle('on', x === b)); show = false; card(); }; });
  $('#dk').onchange = e => { filt = e.target.value; start(); };
  function card() {
    const c = $('#dcard'); if (!c) return;
    if (pos >= q.length) { c.innerHTML = `<div class="result"><div>এই দফা শেষ!</div><div class="big">${bnNum(okc)}/${bnNum(q.length)}</div><div class="small">প্রথমবারেই পেরেছেন</div><div class="row" style="margin-top:10px"><button class="btn p" id="dagain">আবার শুরু</button></div></div>`; $('#dagain').onclick = start; return; }
    const p = q[pos];
    c.innerHTML = `<div class="dcard"><div class="small">${bnNum(pos + 1)}/${bnNum(q.length)} · ${esc(p.k)}${mastered(p.id) ? ' · আগে পেরেছেন' : ''}</div>
      ${mode === 'bn' ? `<div class="dbn">${esc(p.bn)}</div><p class="small">আরবিতে জোরে বলুন, তারপর দেখুন।</p>` : `<div class="row" style="justify-content:center"><button class="spk" id="dplay" style="width:64px;height:64px">${IC.spk}</button></div><p class="small">শুনে হুবহু জোরে বলুন, তারপর দেখুন।</p>`}
      ${show ? `<div class="ar" lang="ar" style="font-size:30px;line-height:1.8" data-say="${esc(p.ar)}">${esc(p.ar)}</div>${mode === 'ear' ? `<div class="bn-t">${esc(p.bn)}</div>` : ''}<div class="row" style="justify-content:center;margin-top:10px"><button class="btn p" id="dok">পেরেছি</button><button class="btn" id="dno">আবার দেখব</button></div>` : `<div class="row" style="justify-content:center;margin-top:10px"><button class="btn p" id="dshow">${IC.eye} দেখি ও শুনি</button></div>`}</div>`;
    const pl = $('#dplay'); if (pl) pl.onclick = () => speak(p.ar);
    if (mode === 'ear' && !show) speak(p.ar);
    const sh = $('#dshow'); if (sh) sh.onclick = () => { show = true; card(); speak(p.ar); };
    const ok = $('#dok'); if (ok) ok.onclick = () => { if (!p.re) okc++; S.drill[p.id] = 1; save(); const dm = $('#dm'); if (dm) dm.textContent = bnNum(pool.filter(x => mastered(x.id)).length); pos++; show = false; card(); };
    const no = $('#dno'); if (no) no.onclick = () => { if (!p.re) q.push({ ...p, re: 1 }); pos++; show = false; card(); };
  }
  start();
}

/* ---------- dashboard ---------- */
async function renderHome() {
  $('#navb').hidden = true; cur.les = -1; gcur.n = -1;
  await loadIdx();
  const items = IDX.items, lessons = items.map((x, n) => [x, n]).filter(([x]) => x.kind === 'lesson');
  const done = lessons.filter(([, n]) => itemDone(n)).length;
  const tests = items.map((x, n) => [x, n]).filter(([x]) => x.kind === 'test'), tdone = tests.filter(([, n]) => itemDone(n)).length;
  const spoken = Object.keys(S.drill).length;
  let resume = null; for (let n = 0; n < items.length; n++) if (unlockedN(n) && !itemDone(n)) { resume = n; break; }
  const lastN = S.lastItem != null ? S.lastItem : resume;
  const pct = Math.round(done / lessons.length * 100);
  const uPct = ui => { const its = IDX.units[ui].items; return Math.round(its.reduce((t, n) => t + itemProgress(n), 0) / its.length * 100); };
  const pctTxt = p => p >= 100 ? `<span class="pdone">${IC.check} শেষ</span>` : p > 0 ? `${bnNum(p)}%` : '<span class="pnew">নতুন</span>';
  const cn = lastN != null ? lastN : 0, cu = unitOf(cn), cit = items[cn], cp = Math.round(itemProgress(cn) * 100);
  const ubn = ui => (UNIT_BN(ui).split(':')[1] || '').trim();
  app.innerHTML = `<section class="nowr" style="--c:${UC[cu]}"><button class="nowc" data-go="item-${cn}">${ART.ucover(cu, esc(IDX.units[cu].ar), 'ইউনিট ' + bnNum(cu + 1))}</button>
    <div class="nowi"><span class="nk">${lastN != null && S.lastItem != null ? 'এখন পড়ছি' : 'এখান থেকে শুরু করুন'}</span>
      <b>${esc(cit.kind === 'lesson' ? (cit.bn.split(':')[0] || '').trim() : cit.kind === 'test' ? 'পরীক্ষা' : 'পুনরালোচনা')} · ${esc((cit.bn.split(':').slice(1).join(':') || cit.bn).trim())}</b>
      <span class="ar" lang="ar">${esc(cit.ar)}</span>
      <span class="nm">ইউনিট ${bnNum(cu + 1)}: ${esc(ubn(cu))}</span>
      <span class="npr"><span class="bar"><i style="width:${cp}%"></i></span>${bnNum(cp)}%</span>
      <button class="btn p" data-go="item-${cn}">${IC.play} ${cp > 0 ? 'চালিয়ে যান' : 'শুরু করুন'}</button></div></section>
    ${window.PICS ? PICS.home() : ''}
    ${noticeHTML()}
    <div class="stats">
      <div class="stat"><b>${bnNum(done)}<small>/${bnNum(lessons.length)}</small></b><span>পাঠ সম্পন্ন</span><i class="bar"><i style="width:${pct}%"></i></i></div>
      <div class="stat s2"><b>${bnNum(tdone)}<small>/${bnNum(tests.length)}</small></b><span>পরীক্ষা দেওয়া</span></div>
      <div class="stat s3"><b>${bnNum(spoken)}</b><span>বাক্য বলতে পেরেছেন</span></div>
      <div class="stat s4"><b>${bnNum(streak())}</b><span>দিন টানা চর্চা</span></div>
    </div>
    <div class="quick">
      <button class="qk" data-go="drill"><span class="qi">${IC.mic || IC.play}</span><b>বলার ল্যাব</b><span>সব পাঠের বাক্য মিশিয়ে</span></button>
      <button class="qk" data-go="words"><span class="qi">${IC.book || '📖'}</span><b>শব্দকোষ</b><span>শব্দ খুঁজুন</span></button>
      <button class="qk" data-go="about"><span class="qi">${IC.info || 'i'}</span><b>বই সম্পর্কে</b><span>ভূমিকা ও নিয়ম</span></button>
    </div>
    <h3 class="sect">আমার লাইব্রেরি <small>${bnNum(IDX.units.length)}টি বই</small></h3>
    <div class="ugrid">${IDX.units.map((u, ui) => {
      const op = u.items.some(unlockedN), p = uPct(ui);
      return `<button class="utile ${op ? '' : 'lock'}" data-go="unit-${ui}" style="--c:${UC[ui]}">${ART.ucover(ui, esc(u.ar), 'ইউনিট ' + bnNum(ui + 1))}${op ? '' : `<span class="lk">${IC.lock}</span>`}<span class="ut">${esc(ubn(ui))}</span><span class="up">${pctTxt(p)}</span></button>`;
    }).join('')}</div>
    <label class="switch"><input type="checkbox" id="openq" ${S.open ? 'checked' : ''}> সব পাঠ খোলা রাখুন (শিক্ষকের পূর্বরূপ)</label>
    <div class="how"><b>কীভাবে চলবে:</b> বইয়ের মতো সপ্তাহে একটি পাঠ, প্রতিদিন ২০–৩০ মিনিট। একটি পাঠের «আত্মমূল্যায়ন» অংশে «সম্পন্ন» চাপলে পরেরটি খোলে; ইউনিট পরীক্ষায় ৬০% পেলে পরের ইউনিট খোলে। বিস্তারিত ব্যাখ্যা বইয়ে; এখানে শোনা, বলা ও অনুশীলন। ওপরের «বাংলা» বোতামে অনুবাদ ঢাকা বা দেখা যায়।</div>`;
  app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { location.hash = b.dataset.go; });
  $('#openq').onchange = e => { S.open = e.target.checked; save(); renderHome(); };
  scrollTo(0, 0);
}
const UC = ['#2E6B5E', '#3F6E94', '#8A6A1F', '#7A4E7E', '#A8553A', '#4E7A3A', '#2F7C8A', '#8E3B46', '#56607E', '#6B5B2E'];
const unitOf = n => IDX.units.findIndex(u => u.items.includes(n));
async function renderUnit(ui) {
  $('#navb').hidden = true; cur.les = -1; gcur.n = -1; await loadIdx();
  const u = IDX.units[ui], items = IDX.items, ls = u.items.filter(n => items[n].kind === 'lesson'), ld = ls.filter(itemDone).length;
  const KL = { lesson: 'পাঠ', test: 'পরীক্ষা', review: 'পুনরালোচনা' };
  app.innerHTML = `<button class="crumb" data-go="home">${IC.back || '←'} সব ইউনিট</button>
  <div class="bdet" style="--c:${UC[ui]}"><div class="bdc">${ART.ucover(ui, esc(u.ar), 'ইউনিট ' + bnNum(ui + 1))}</div>
    <div class="bdi"><span class="kick">ইউনিট ${bnNum(ui + 1)}</span><div class="ar" lang="ar">${esc(u.ar)}</div><b>${esc((UNIT_BN(ui).split(':')[1] || UNIT_BN(ui)).trim())}</b>
    <span class="small">${bnNum(ls.length)}টি পাঠ · ${bnNum(u.items.filter(n => items[n].kind === 'test').length)}টি পরীক্ষা${u.items.some(n => items[n].kind === 'review') ? ' · পুনরালোচনা' : ''}</span>
    <div class="uprog"><span class="bar"><i style="width:${Math.round(ld / ls.length * 100)}%"></i></span><span>${bnNum(ld)}/${bnNum(ls.length)} পাঠ শেষ</span></div></div></div>
  ${window.PICS ? PICS.unit(ui + 1) : ''}
  <h3 class="sect">অধ্যায়সমূহ</h3>
  <div class="igrid">${u.items.map(n => { const x = items[n], ok = unlockedN(n), d = itemDone(n), sc = IS(n).score;
    const lab = x.kind === 'lesson' ? (x.bn.split(':')[0] || '').trim() : KL[x.kind] || '';
    const sub = (x.bn.split(':').slice(1).join(':') || x.bn).trim();
    const cl = x.kind === 'test' ? '#B08A2E' : x.kind === 'review' ? '#3F6E94' : UC[ui];
    return `<button class="itile k-${x.kind} ${d ? 'done' : ''}" data-go="item-${n}" style="--c:${cl}" ${ok ? '' : 'disabled'}>${ART.cover(n, x.kind, esc(x.ar), esc(x.kind === 'lesson' ? lab : KL[x.kind]))}<span class="lb">${esc(sub)}</span><span class="ls">${d ? `<span class="tag done">${IC.check} ${sc ? bnNum(sc[0]) + '/' + bnNum(sc[1]) : 'সম্পন্ন'}</span>` : ok ? `<span class="minibar"><i style="width:${Math.round(itemProgress(n) * 100)}%"></i></span>` : `<span class="tag">${IC.lock} ${lockWhy(n)}</span>`}</span></button>`; }).join('')}</div>`;
  app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
    if (!b.classList.contains('itile') || matchMedia('(prefers-reduced-motion: reduce)').matches) { location.hash = b.dataset.go; return; }
    b.classList.add('open'); setTimeout(() => { location.hash = b.dataset.go; }, 420);
  });
  scrollTo(0, 0);
}
async function renderDrillAll() {
  $('#navb').hidden = true; await loadIdx();
  const ns = IDX.items.map((x, n) => n).filter(n => IDX.items[n].kind !== 'test' && (itemDone(n) || IS(n).seen && Object.keys(IS(n).seen).length));
  const use = ns.length ? ns : [0];
  app.innerHTML = `<div class="lhead"><div class="ar" lang="ar">نَتَكَلَّمُ</div><p>বলার ল্যাব: ${ns.length ? `শুরু করা ${bnNum(ns.length)}টি পাঠের বাক্য মিশিয়ে` : 'এখনো কোনো পাঠ শুরু করেননি, তাই পাঠ ১ দিয়ে'}</p></div><div id="body"></div>`;
  drillView($('#body'), use);
}
async function renderAbout() {
  $('#navb').hidden = true; await loadIdx();
  const F = IDX.front;
  app.innerHTML = `<div class="lhead"><div class="ar" lang="ar">عَنِ الْكِتَابِ</div><p>বই সম্পর্কে</p></div><section class="sec">${F.intro.concat(F.howto).map(b => b[0] === 't' ? genTable(b[1], b[2]) : blockHTML(b, 'about')).join('')}</section>`;
  scrollTo(0, 0);
}
const normAr = s => s.replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
async function renderWords() {
  $('#navb').hidden = true;
  if (!GLOSS) GLOSS = await getJSON('data/glossary.json');
  const TAB = [['n', 'বিশেষ্য', /^الْمُفْرَدُ/], ['v', 'ক্রিয়া', /^الْمَاضِي|^الْوَزْنُ/], ['a', 'বিশেষণ ও যরফ', /^الْمُذَكَّرُ|^الظَّرْفُ/], ['e', 'অভিব্যক্তি', /الْعِبَارَةُ/], ['q', 'কাজের প্রশ্ন', /السُّؤَالُ/]];
  const G2 = {}; GLOSS.forEach(b => { if (b[0] !== 't' || !b[2]) return; const h = b[1][0], t = TAB.find(x => x[2].test(h.join(' '))); if (!t) return; G2[t[0]] = G2[t[0]] || []; let g = G2[t[0]].find(x => x.h.join() === h.join()); if (!g) { g = { h, rows: [] }; G2[t[0]].push(g); } g.rows.push(...b[1].slice(1)); });
  let tab = S.gtab || 'n', qs = '';
  app.innerHTML = `<div class="lhead"><div class="ar" lang="ar">الْمُعْجَمُ</div><p>শব্দকোষ: বইয়ের শেষ অংশ, পাঠ নম্বরসহ</p></div>
  <div class="seg" style="flex-wrap:wrap">${TAB.map(t => `<button data-t="${t[0]}">${t[1]}</button>`).join('')}</div>
  <input id="gq" type="search" placeholder="আরবি বা বাংলায় খুঁজুন" style="width:100%;min-height:46px;font-size:18px;margin:10px 0;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink)">
  <div id="gl"></div>`;
  const draw = () => {
    const nq = normAr(qs.trim()); let shown = 0, found = 0;
    $('#gl').innerHTML = (G2[tab] || []).map(g => { let rows = g.rows; if (nq) rows = rows.filter(r => r.some(c => normAr(c).includes(nq))); found += rows.length; const cut = rows.slice(0, Math.max(0, 200 - shown)); shown += cut.length; return cut.length ? genTable([g.h].concat(cut), 1, tab === 'v' ? 'blue' : '') : ''; }).join('');
    $('#gl').insertAdjacentHTML('afterbegin', `<p class="small">${bnNum(found)}টি পাওয়া গেছে${found > shown ? `; প্রথম ${bnNum(shown)}টি দেখানো হচ্ছে, বাকিগুলো খুঁজে দেখুন` : ''}।</p>`);
    app.querySelectorAll('.seg button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
  };
  app.querySelectorAll('.seg button').forEach(b => b.onclick = () => { tab = S.gtab = b.dataset.t; save(); draw(); });
  $('#gq').oninput = e => { qs = e.target.value; draw(); };
  draw(); scrollTo(0, 0);
}

/* ---------- routing ---------- */
async function route() {
  stopAll(); const h = location.hash.slice(1);
  try {
    await loadIdx();
    const m = /^item-(\d+)$/.exec(h) || /^lesson-(\d)$/.exec(h);
    let n = m ? +m[1] : -1; if (/^lesson-/.test(h)) n -= 1; if (h === 'test') n = 3;
    if (n >= 0 && n < IDX.items.length && unlockedN(n)) { S.lastItem = n; await renderItem(n); }
    else if (/^unit-\d+$/.test(h) && IDX.units[+h.slice(5)]) await renderUnit(+h.slice(5));
    else if (h === 'words') await renderWords();
    else if (h === 'about') await renderAbout();
    else if (h === 'drill') await renderDrillAll();
    else await renderHome();
  } catch (e) { app.innerHTML = `<div class="notice"><b>ফাইল লোড হয়নি।</b> ইন্টারনেট সংযোগ দেখে পাতাটি আবার খুলুন।</div>`; console.error(e); }
  decorate(h);
  stamp(); S.view = h; save();
}
const lesNo = n => IDX.items.slice(0, n + 1).filter(x => x.kind === 'lesson').length;
function decorate(h) {
  const m = /^item-(\d+)$/.exec(h) || /^unit-(\d+)$/.exec(h);
  let ui = -1; if (m) ui = h[0] === 'u' ? +m[1] : unitOf(+m[1]);
  if (/^lesson-|^test$/.test(h)) ui = 0;
  document.body.style.setProperty('--c', ui >= 0 ? UC[ui] : '#2E6B5E');
  const lh = app.querySelector('.lhead');
  { const n = /^item-\d+$/.test(h) ? +h.slice(5) : /^lesson-\d$/.test(h) ? +h.slice(7) - 1 : -1;
    if (lh && window.PICS && n >= 0 && IDX.items[n] && IDX.items[n].kind === 'lesson' && !app.querySelector('.pcr')) lh.insertAdjacentHTML('afterend', PICS.lesson(lesNo(n))); }
  if (lh && !lh.classList.contains('uhead') && ui >= 0 && !app.querySelector('.crumb')) {
    const it = m && h[0] === 'i' ? IDX.items[+m[1]] : null;
    if (it) lh.insertAdjacentHTML('beforeend', `<span class="lart">${ART.icon(+m[1], it.kind, 60)}</span>`);
    lh.insertAdjacentHTML('afterbegin', `<span class="kick">ইউনিট ${bnNum(ui + 1)}${it ? ' · ' + esc(it.kind === 'test' ? 'পরীক্ষা' : it.kind === 'review' ? 'পুনরালোচনা' : (it.bn.split(':')[0] || '').trim()) : ''}</span>`);
    lh.insertAdjacentHTML('beforebegin', `<button class="crumb" data-go="unit-${ui}">${IC.back || '←'} ইউনিট ${bnNum(ui + 1)}: ${esc((UNIT_BN(ui).split(':')[1] || '').trim())}</button>`);
    app.querySelector('.crumb').onclick = () => { location.hash = 'unit-' + ui; };
  } else if (lh && !app.querySelector('.crumb')) {
    lh.insertAdjacentHTML('beforebegin', `<button class="crumb">${IC.back || '←'} প্রথম পাতা</button>`);
    app.querySelector('.crumb').onclick = () => { location.hash = 'home'; };
  }
}
addEventListener('hashchange', route);
$('#bnb').onclick = () => { S.hideBn = !S.hideBn; if (S.hideBn) S.hideAr = false; save(); applyBn(); applyAr(); toast(S.hideBn ? 'বাংলা ঢাকা: আরবি দেখে অর্থ বলুন, চাপলে অর্থ দেখা যাবে।' : 'বাংলা অর্থ দেখা যাচ্ছে।'); };
$('#arb').onclick = () => { S.hideAr = !S.hideAr; if (S.hideAr) S.hideBn = false; save(); applyAr(); applyBn(); toast(S.hideAr ? 'আরবি ঢাকা: বাংলা দেখে আরবি বলুন, তারপর চেপে মিলিয়ে নিন।' : 'আরবি দেখা যাচ্ছে।'); };
applyAr();
applyBn();
if (!location.hash && S.view) location.hash = S.view;
route();

}

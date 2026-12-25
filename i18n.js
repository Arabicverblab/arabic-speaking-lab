/* ভাষা: বাংলা / English / Nederlands — বাংলা লেখা খুঁজে বাছাই করা ভাষায় বদলায় */
(function () {
  let lang = 'bn'; try { lang = (JSON.parse(localStorage.getItem('asl-v2')) || {}).lang || 'bn'; } catch (e) {}
  document.documentElement.lang = lang === 'bn' ? 'bn' : lang;
  window.I18N_MISS = new Map();
  if (lang === 'bn') return;
  const T = window.I18N || {};
  const BNL = /[\u0985-\u09B9\u09DC-\u09DF]/, BND = /[০-৯]/g, DIG = /[০-৯0-9]+/g;
  const asc = t => t.replace(BND, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
  const norm = t => t.replace(/\s+/g, ' ').trim();
  function tr1(n) {
    if (T[n] !== undefined) return T[n];
    if (T['{n}. ' + n] !== undefined) return T['{n}. ' + n].replace(/^\{n\}\.\s*/, '');   // তালিকার নম্বর আলাদা দেখানো হলে
    const nums = []; const k = n.replace(DIG, m => { nums.push(asc(m)); return '{n}'; });
    if (nums.length && T[k] !== undefined) { let i = 0; return T[k].replace(/\{n\}/g, () => nums[i++] ?? ''); }
    if (nums.length && T['{n}. ' + k] !== undefined) { let i = 0; return T['{n}. ' + k].replace(/^\{n\}\.\s*/, '').replace(/\{n\}/g, () => nums[i++] ?? ''); }
    return null;
  }
  function tr(text, deep) {
    const n = norm(text); if (!n) return null;
    let r = tr1(n); if (r !== null) return r;
    if (!BNL.test(n)) return asc(n);                               // শুধু আরবি/চিহ্ন
    if (deep) return null;
    let m = n.match(/^([০-৯0-9ক-ঞ]+[.)]\s*)(.+)$/);           // ১. লক্ষ্য
    if (m) { r = tr(m[2], 1); if (r !== null) return asc(m[1]).replace(/[ক-ঞ]/g, c => 'ABCDEFGHIJ'['কখগঘঙচছজঝঞ'.indexOf(c)]) + r; }
    m = n.match(/^(.*?\S)(\s*\([^()]*\))$/);                    // সৌদি আরব (ar-SA)
    if (m && !/[\u0985-\u09B9]/.test(m[2])) { r = tr(m[1], 1); if (r !== null) return r + m[2]; }
    m = n.match(/^(.+?)(\s+[:·]\s+|:\s+)(.+)$/);                // পাঠ ১ : বই
    if (m) { const a = tr(m[1], 1), b = tr(m[3]); if (a !== null && b !== null) return a + m[2].replace(/\s+:\s+/, ': ') + b; }
    const ss = n.split(/(?<=[।?!])\s+/);                          // কয়েকটি বাক্য
    if (ss.length > 1) { const out = ss.map(x => tr(x, 1)); if (out.every(x => x !== null)) return out.join(' '); }
    const ds = n.split(/\s+[—–]\s+/);                              // ক — খ — গ
    if (ds.length > 1) { const out = ds.map(x => tr(x)); if (out.every(x => x !== null)) return out.join(' — '); }
    if (ss.length > 1) { const out = ss.map(x => tr(x)); if (out.every(x => x !== null)) return out.join(' '); }
    return null;
  }
  const miss = (k, el, mix) => { const key = norm(k).replace(DIG, '{n}'); const m = I18N_MISS.get(key); if (m) m.c++; else I18N_MISS.set(key, { c: 1, mix: !!mix, cls: el && el.className && String(el.className).slice(0, 40), tag: el && el.tagName }); };
  const SKIP = 'script,style,[lang=ar],.ar,textarea,[data-noi18n]';
  function doEl(el) {
    if (!el || el.nodeType !== 1 || el.closest(SKIP)) return;
    // মিশ্র (বাংলা + আরবি) অনুচ্ছেদ: পুরো অনুচ্ছেদ একসাথে
    const kids = [...el.childNodes];
    const hasBn = kids.some(c => c.nodeType === 3 && BNL.test(c.nodeValue));
    if (hasBn && el.querySelector('.ar,[lang=ar]') && !el.dataset.i18n) {
      const v = tr(el.textContent);
      if (v !== null) { el.dataset.i18n = 1; el.innerHTML = typeof window.mixHTML === 'function' ? window.mixHTML(v) : v; return; }
      if (el.classList.contains('fb')) { kids.forEach(c => { if (c.nodeType === 3 && BNL.test(c.nodeValue)) doText(c, el); }); return; }   // ফলাফলের বার্তা: বাংলা অংশ + আরবি বাক্য
      miss(el.textContent, el, 1); return;
    }
    kids.forEach(c => { if (c.nodeType === 3) doText(c, el); });
    ['aria-label', 'title', 'placeholder'].forEach(a => { const v = el.getAttribute && el.getAttribute(a); if (v && BNL.test(v)) { const t = tr(v); if (t !== null) el.setAttribute(a, t); } });
  }
  function doText(t, el) {
    const v = t.nodeValue; if (!v || !/[\u0980-\u09FF]/.test(v)) return;
    if (!BNL.test(v)) { t.nodeValue = asc(v); return; }
    const r = tr(v);
    if (r !== null) { const lead = v.match(/^\s*/)[0], tail = v.match(/\s*$/)[0]; t.nodeValue = lead + r + tail; }
    else miss(v, el);
  }
  // আরবি ঘরের ভেতরের বাংলা টীকা, যেমন (জাতি: …)
  function arNotes(root) {
    const L = root.matches && root.matches('.ar,[lang=ar]') ? [root] : [];
    if (root.querySelectorAll) L.push(...root.querySelectorAll('.ar,[lang=ar]'));
    L.forEach(e => { if (e.children.length || !BNL.test(e.textContent) || e.closest('script,style,textarea,[data-noi18n]')) return; const v = tr(e.textContent); if (v !== null && v !== e.textContent) e.textContent = v; });
  }
  function walk(root) {
    if (root.nodeType === 1) arNotes(root);
    if (root.nodeType === 3) { if (root.parentNode && !root.parentNode.closest(SKIP)) doText(root, root.parentNode); return; }
    if (root.nodeType !== 1) return;
    if (root.closest(SKIP)) return;
    doEl(root);
    root.querySelectorAll('*').forEach(e => { if (!e.closest(SKIP) && !e.dataset.i18n) doEl(e); });
  }
  let pend = new Set(), q = false;
  new MutationObserver(ms => { ms.forEach(m => { if (m.type === 'characterData') pend.add(m.target); else m.addedNodes.forEach(n => pend.add(n)); }); if (q) return; q = true; Promise.resolve().then(() => { q = false; const P = pend; pend = new Set(); P.forEach(n => n.isConnected && walk(n)); }); })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
  walk(document.body);
  if (BNL.test(document.title)) { const t = tr(document.title); if (t) document.title = t; }
  window.I18N_TR = tr;
})();

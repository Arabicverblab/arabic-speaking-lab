/* আরবির ধরন: বিশুদ্ধ (ফুসহা) / সৌদি আঞ্চলিক।
   সৌদি রূপগুলো বই থেকে নয়; শিক্ষকের যাচাইয়ের জন্য চিহ্নিত। */
(function () {
  let mode = 'fusha';
  try { mode = (JSON.parse(localStorage.getItem('asl-v2')) || {}).armode || 'fusha'; } catch (e) {}
  const MAP = window.SAUDI_MAP || {};
  const on = () => mode === 'sa' && Object.keys(MAP).length > 0;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NOTE = 'সৌদি কথ্য রূপগুলো বই থেকে নয়, এই অ্যাপের জন্য লেখা; শিক্ষকের যাচাইয়ের অপেক্ষায়।';
  function conv(root) {
    if (!on() || !root.querySelectorAll) return;
    root.querySelectorAll('.ar[data-say]:not([data-sa])').forEach(el => {
      const f = el.dataset.say, s = MAP[f]; if (!s) return;
      el.dataset.sa = '1'; el.dataset.fusha = f; delete el.dataset.wd; el.dataset.say = s;
      el.classList.add('saline'); el.textContent = s;
      el.insertAdjacentHTML('afterend', `<div class="fus"><span class="fl">বিশুদ্ধ</span><span class="ar" lang="ar">${esc(f)}</span></div>`);
      const box = el.closest('#dl') || el.closest('.sec') || el.parentNode;
      if (box && !box.querySelector(':scope > .sanote') && box.id === 'dl') box.insertAdjacentHTML('afterbegin', `<div class="sanote"><b>সৌদি কথ্য</b> · <span>যাচাই করুন</span><div class="small">${NOTE}</div></div>`);
    });
  }
  const app = document.getElementById('app');
  let q = false; new MutationObserver(() => { if (q) return; q = true; setTimeout(() => { q = false; conv(app); }, 0); }).observe(app, { childList: true, subtree: true });
  conv(app);
  window.SAUDI = { on, map: MAP, conv, apply() { location.reload(); }, sayText: t => (on() && MAP[t]) ? MAP[t] : t };
})();

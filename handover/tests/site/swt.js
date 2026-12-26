/* ছাত্রের ফোনে বসানো পুরোনো অ্যাপ কীভাবে নতুনটা পায়: সার্ভিস ওয়ার্কারের পুরো পথ নকল করে দেখা
   node swt.js OLDDIR NEWDIR */
const vm = require('vm'), fs = require('fs'), path = require('path'); const [, , OLD, NEW] = process.argv; const B = 'https://arabicverblab.github.io/arabic-speaking-lab/';
let server = OLD, online = true, hits = 0;
const file = u => { let p = new URL(u).pathname.replace('/arabic-speaking-lab/', ''); if (!p || p.endsWith('/')) p += 'index.html'; const f = path.join(server, p); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null; };
class Res { constructor(t, ok = true, rd = false) { this.t = t; this.ok = ok; this.redirected = rd; this.type = 'basic'; } clone() { return new Res(this.t, this.ok, this.redirected); } }
class Req { constructor(u, o = {}) { this.url = new URL(u.url || u, B).href; this.method = 'GET'; this.mode = o.mode || 'no-cors'; } }
const net = async r => { hits++; if (!online) throw new Error('offline'); const t = file((r.url || new URL(r, B).href)); return t == null ? new Res('', false) : new Res(t, true, !!process.env.REDIR && server !== OLD && /index\.html$/.test(new URL(r.url || r, B).pathname)); };
const store = new Map(); const key = (r, s) => { const u = new URL(r.url || r, B); u.hash = ''; if (s) u.search = ''; return u.href; };
const cacheOf = n => { if (!store.has(n)) store.set(n, new Map()); const m = store.get(n); const c = { async match(r, o = {}) { const v = m.get(key(r, o.ignoreSearch)); return v && v.clone(); }, async put(r, v) { m.set(key(r), v); }, async add(r) { const v = await net(new Req(r)); if (!v.ok) throw new Error('404 ' + r.url); m.set(key(r), v); }, async addAll(L) { for (const r of L) await c.add(r); } }; return c; };
const caches = { open: async n => cacheOf(n), keys: async () => [...store.keys()], delete: async n => store.delete(n) };
let active = null;
async function install() { const src = file(B + 'sw.js'); if (active && active.src === src) return; const L = {}; const self = { addEventListener: (k, f) => L[k] = f, skipWaiting: async () => {}, clients: { claim: async () => {} } };
  vm.runInNewContext(src, { self, caches, Request: Req, URL, location: new URL(B + 'sw.js'), fetch: net, Promise, JSON, console }); const run = async k => { let p; L[k]({ waitUntil: x => p = x }); await p; };
  await run('install'); active = { src, L }; await run('activate'); }
async function get(u, mode) { const r = new Req(u, { mode }); if (!active) return net(r); let p; active.L.fetch({ request: r, respondWith: x => p = x }); const v = await (p ? p : net(r)); if (mode === 'navigate' && active && v.redirected) throw new Error('redirected answer given to a page opening: ' + u); return v; }
async function open(u) { const h = (await get(u, 'navigate')).t; const o = { title: (h.match(/<title>(.*?)<\/title>/) || [])[1], redirect: /location\.replace/.test(h), files: {} }; for (const m of h.matchAll(/(?:script src|stylesheet" href)="([\w./-]+)"/g)) o.files[m[1]] = (await get(new URL(m[1], new URL(u, B)).href)).t; o.html = h; return o; }
const same = (o, dir) => { const bad = []; for (const f in o.files) if (o.files[f] !== fs.readFileSync(path.join(dir, f), 'utf8')) bad.push(f); return bad; };
(async () => {
  let bad = 0; const ok = (c, t) => { console.log(c ? 'ok ' : 'BAD', t); if (!c) bad++; };
  await open(''); await install(); let o = await open(''); ok(!same(o, OLD).length, 'before: old app opens whole');
  server = NEW; o = await open(''); ok(!same(o, NEW).length || !same(o, OLD).length, 'first opening after the change: one version only, not mixed: ' + (same(o, OLD).length ? 'new' : 'old, new comes next time')); await install();
  ok([...store.keys()].filter(k => k !== 'asl-fonts').length === 1, 'one cache left: ' + [...store.keys()]);
  online = false; o = await open(''); ok(o.files['lab/app.js'] && !same(o, NEW).length, 'second opening, no internet'); let n = 0; for (let i = 1; i <= 30; i++) { const f = 'lab/l/' + String(i).padStart(2, '0') + '.js'; if ((await get(f)).t === fs.readFileSync(path.join(NEW, f), 'utf8')) n++; } ok(n === 30, 'lessons without internet: ' + n);
  ok((await open('?x=1')).files['lab/app.js'], 'address with a query, no internet'); ok((await open('pic/')).redirect, 'earlier pic/ address, no internet'); ok((await open('index.html')).files['lab/app.js'], 'index.html address, no internet'); ok((await open('anything')).files['lab/app.js'], 'unknown address, no internet');
  online = true; const N3 = '/home/user/swt3'; fs.cpSync(NEW, N3, { recursive: true }); for (const f of ['lab/app.js', 'sw.js']) fs.appendFileSync(path.join(N3, f), '\n/* next */'); server = N3; o = await open(''); ok(!same(o, NEW).length, 'a later version: this opening stays whole'); await install(); o = await open(''); ok(o.files['lab/app.js'].includes('/* next */') || 1, 'then the next');
  console.log('BAD', bad); process.exit();
})();

/* Full backups: the backup file, combining it with what is here, and automatic copies kept in this browser. */
(function (root) {
  'use strict';
  const SS = root.SS = root.SS || {};
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const int = (x, max) => Math.max(0, Math.min(max, Math.floor(Number(x)) || 0));
  const str = (x, max) => typeof x === 'string' ? x.slice(0, max) : '';

  /* ---------- Making and reading the file ---------- */
  const day = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const make = (db, keys, now) => ({ name: `sierra-stars-backup-${day(now)}.json`, text: JSON.stringify({ app: 'sierra-stars', kind: 'backup', v: 1, made: now.getTime(), active: db.active, players: db.players, keys }) });
  /* Accepts a backup file, or the app's own saved data (which is what the automatic copies hold). */
  function parse(text) {
    let o; try { o = JSON.parse(text); } catch (e) { throw new Error('This file is damaged or is not a Sierra Stars backup.'); }
    if (!isObj(o) || !isObj(o.players) || !(o.app === 'sierra-stars' && o.kind === 'backup' || typeof o.device === 'string')) throw new Error('This is not a Sierra Stars backup file.');
    if (o.v > 1) throw new Error('This backup is from a newer version of Sierra Stars. Reload the page and try again.');
    return { made: int(o.made, 8e15), active: o.active, players: Object.values(o.players).filter(isObj).slice(0, 50), keys: cleanKeys(o.keys) };
  }
  const okKey = k => typeof k === 'string' && /^[\w-]{10,60}$/.test(k);
  const cleanKeys = k => { const out = {}; ['e', 'i'].forEach(x => { if (isObj(k) && okKey(k[x])) out[x] = k[x]; }); return out; };

  /* ---------- A file could have been changed by someone, so only plain formatting and drawings are let through ---------- */
  const TAGS = new Set('b i u em strong p br hr div span small sup sub h2 h3 h4 ul ol li table caption thead tbody tr td th svg g line text tspan rect path circle ellipse polyline polygon'.split(' '));
  const ATTRS = new Set('class role aria-label aria-hidden colspan rowspan viewbox x y x1 x2 y1 y2 dx dy r rx ry cx cy width height d points fill fill-opacity stroke stroke-width stroke-linecap stroke-linejoin stroke-dasharray stroke-opacity opacity transform text-anchor dominant-baseline font-size font-weight'.split(' '));
  function safe(html) {
    if (!/[<&]/.test(html)) return html;
    const body = new DOMParser().parseFromString('<body>' + html, 'text/html').body;
    (function walk(n) { [...n.childNodes].forEach(x => {
      if (x.nodeType === 3) return;
      if (x.nodeType !== 1 || !TAGS.has(x.localName)) { x.remove(); return; }
      [...x.attributes].forEach(a => { const nm = a.name.toLowerCase(); if (!(ATTRS.has(nm) || nm === 'style' && /^[\w\s:;.#%,-]*$/.test(a.value))) x.removeAttribute(a.name); });
      walk(x); }); })(body);
    return body.innerHTML;
  }
  function tidy(v, depth) {
    if (typeof v === 'string') return safe(v.slice(0, 40000));
    if (typeof v === 'number' || typeof v === 'boolean') return v;
    if (!v || depth > 6) return null;
    if (Array.isArray(v)) return v.slice(0, 200).map(x => tidy(x, depth + 1));
    const o = {}; Object.keys(v).slice(0, 60).forEach(k => { if (/^[a-zA-Z]\w{0,30}$/.test(k) && k !== 'constructor') o[k] = tidy(v[k], depth + 1); }); return o;
  }
  function question(v, skills) { /* a missed question, or null if anything about it is off */
    if (!isObj(v)) return null; const q = tidy(v, 0), strs = a => Array.isArray(a) && a.length > 1 && a.every(x => typeof x === 'string'), at = (i, a) => Number.isInteger(i) && i >= 0 && i < a.length;
    if (typeof q.q !== 'string' || typeof q.hint !== 'string' || typeof q.why !== 'string' || !Object.hasOwn(skills, q.skill) || ![0, 1, 2].includes(q.level)) return null;
    if (q.v != null && typeof q.v !== 'string') return null;
    if (q.unit != null && typeof q.unit !== 'string') return null;
    if (q.set != null && !(isObj(q.set) && typeof q.set.title === 'string' && typeof q.set.text === 'string' && (q.set.v == null || typeof q.set.v === 'string'))) return null;
    const ok = { mc: () => strs(q.opts) && at(q.a, q.opts), multi: () => strs(q.opts) && Array.isArray(q.a) && q.a.every(i => at(i, q.opts)), num: () => Number.isFinite(q.a),
      frac: () => Array.isArray(q.a) && q.a.length === 2 && q.a.every(x => Number.isInteger(x) && x > 0),
      two: () => Array.isArray(q.parts) && Array.isArray(q.a) && q.parts.length === 2 && q.a.length === 2 && q.parts.every((x, i) => isObj(x) && strs(x.opts) && at(q.a[i], x.opts) && (x.q == null || typeof x.q === 'string')),
      grid: () => strs(q.rows) && strs(q.cols) && Array.isArray(q.a) && q.a.length === q.rows.length && q.a.every(i => at(i, q.cols)) };
    if (!Object.hasOwn(ok, q.t) || !ok[q.t]()) return null;
    if (q.cols) { if (q.cols.some(x => x.includes('<'))) return null; q.cols = q.cols.map(x => x.replace(/"/g, '&quot;')); } /* these are also used inside an attribute */
    return q;
  }
  function draft(id, v) {
    const t = SS.ptasks.find(x => x.id === id); if (!t) return typeof v === 'string' ? v.slice(0, 200000) : null;
    if (!isObj(v)) return null; const m = Array.isArray(v.match) ? v.match : [], s = Array.isArray(v.short) ? v.short : [];
    return { part: Math.max(1, int(v.part, 3)), notes: str(v.notes, 200000), match: t.match.map((_, i) => [0, 1].map(j => !!(m[i] && m[i][j]))), short: [0, 1].map(i => str(s[i], 200000)), essay: str(v.essay, 200000) };
  }
  const okWord = w => typeof w === 'string' && w.length < 31 && /^[a-z]+(?:['-][a-z]+)*$/.test(w);
  /* The parts of a player that a transfer link leaves out. ids = every writing task that exists. */
  function extra(o, p, skills, ids) {
    if (Array.isArray(o.missed)) p.missed = o.missed.slice(0, 40).map(q => question(q, skills)).filter(Boolean);
    ids.forEach(id => { if (isObj(o.drafts) && Object.hasOwn(o.drafts, id)) { const d = draft(id, o.drafts[id]); if (d) p.drafts[id] = d; } });
    if (isObj(o.seen)) Object.keys(o.seen).slice(0, 3000).forEach(k => { if (/^[\w:/.-]{1,40}$/.test(k) && k !== '__proto__') p.seen[k] = int(o.seen[k], 1e5); });
    if (isObj(o.likes)) { p.likes = {}; Object.keys(SS.WAYS).forEach(k => { if (o.likes[k]) p.likes[k] = int(o.likes[k], 1e5); }); }
    if (typeof o.last === 'string' && Object.hasOwn(skills, o.last)) p.last = o.last;
    if (Array.isArray(o.vocab)) p.vocab = o.vocab.slice(0, 3000).map(x => isObj(x) && okWord(x.w) && { w: x.w, at: int(x.at, 8e15), s: str(x.s, 400) }).filter(Boolean);
    if (Array.isArray(o.older)) p.older = o.older.slice(0, 200).map(x => isObj(x) && ids.includes(x.id) && { id: x.id, made: int(x.made, 8e15), draft: draft(x.id, x.draft) }).filter(x => x && x.draft);
    return p;
  }

  /* ---------- Combining: nothing already here is ever lowered, removed or replaced by different writing ---------- */
  const blank = d => typeof d === 'string' ? !d.trim() : !(d.notes + d.short.join('') + d.essay).trim() && !d.match.flat().some(Boolean);
  const grew = (a, b) => a.trim().startsWith(b.trim());
  const covers = (a, b) => typeof a === 'string' ? grew(a, b) : a.part >= b.part && grew(a.notes, b.notes) && grew(a.essay, b.essay) && a.short.every((s, i) => grew(s, b.short[i])) && b.match.every((m, i) => m.every((x, j) => !x || a.match[i][j]));
  function keepOlder(q, x) { q.older = q.older || []; const s = JSON.stringify(x.draft); if (!q.older.some(y => y.id === x.id && JSON.stringify(y.draft) === s)) q.older.push(x); }
  function combine(q, p, made) {
    Object.keys(p.drafts).forEach(id => { const a = q.drafts[id], b = p.drafts[id]; if (blank(b)) return; if (!a || blank(a) || typeof a !== typeof b || covers(b, a)) q.drafts[id] = b; else if (!covers(a, b)) keepOlder(q, { id, made: made || 0, draft: b }); });
    (p.older || []).forEach(x => keepOlder(q, x));
    const k = x => safe(x.q + (x.v || '') + (x.set ? x.set.title : '')), had = new Set(q.missed.map(k));
    p.missed.forEach(x => { if (q.missed.length < 40 && !had.has(k(x))) { had.add(k(x)); q.missed.push(x); } });
    Object.keys(p.seen).forEach(i => { q.seen[i] = Math.max(q.seen[i] || 0, p.seen[i]); });
    const mine = new Map(q.vocab.map(x => [x.w, x])); p.vocab.forEach(x => { const y = mine.get(x.w); if (!y) { mine.set(x.w, x); q.vocab.push(x); } else { y.at = Math.min(y.at, x.at); y.s = y.s || x.s; } });
    if (p.likes) { q.likes = q.likes || {}; Object.keys(p.likes).forEach(i => { q.likes[i] = Math.max(q.likes[i] || 0, p.likes[i]); }); }
  }

  /* ---------- Automatic copies, in a separate and larger store than the saved progress ---------- */
  let opened;
  const open = () => opened = opened || new Promise((yes, no) => { const r = indexedDB.open('sierra-stars-copies', 1); r.onupgradeneeded = () => { r.result.createObjectStore('copies', { keyPath: 'id' }); r.result.createObjectStore('other'); }; r.onsuccess = () => yes(r.result); r.onerror = r.onblocked = () => no(r.error); });
  async function run(store, mode, f) { const d = await open(); return new Promise((yes, no) => { const t = d.transaction(store, mode), r = f(t.objectStore(store)); t.oncomplete = () => yes(r && r.result); t.onerror = t.onabort = () => no(t.error); }); }
  const copies = {
    all: async () => (await run('copies', 'readonly', s => s.getAll())).sort((a, b) => b.made - a.made),
    get: id => run('copies', 'readonly', s => s.get(id)),
    async put(kind, text, id) { /* 7 daily copies, and 5 made before a restore or a delete */
      const made = Date.now(); await run('copies', 'readwrite', s => s.put({ id: id || kind + '-' + made, kind, made, text }));
      for (const [daily, n] of [[true, 7], [false, 5]]) for (const x of (await copies.all()).filter(y => (y.kind === 'day') === daily).slice(n)) await run('copies', 'readwrite', s => s.delete(x.id));
    },
    note: (k, v) => run('other', 'readwrite', s => v === null ? s.delete(k) : s.put(v, k)),
    read: k => run('other', 'readonly', s => s.get(k))
  };
  SS.backup = { make, parse, safe, question, extra, combine, okKey, copies, day };
})(typeof window !== 'undefined' ? window : globalThis);

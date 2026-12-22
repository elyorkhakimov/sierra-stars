/* Run with: node test.js   Checks every question template many times. */
require('./js/core.js'); require('./js/math.js'); require('./js/ela.js'); require('./js/ela-more.js'); require('./js/official.js'); require('./js/prompts.js'); require('./js/ptasks.js'); require('./js/assess.js');
const SS = globalThis.SS; let n = 0; const bad = new Map();
const fail = (w, m, q) => { const k = w + ': ' + m; if (!bad.has(k)) bad.set(k, q && q.q); };
const val = s => { const m = String(s).match(/^<span class="fr"><b>(\d+)<\/b><i>\/<\/i><b>(\d+)<\/b><\/span>$/); return m ? m[1] / m[2] : null; };
function check(q, w) {
  n++; const all = JSON.stringify(q);
  if (/undefined|NaN|null|Infinity|\[object/.test(all)) fail(w, 'bad text', q);
  if (!q.hint || !q.why) fail(w, 'missing hint or why', q);
  if (q.t === 'num' && !(Number.isInteger(q.a) && q.a >= 0)) fail(w, 'answer ' + q.a, q);
  if (q.t === 'frac' && !(q.a[0] > 0 && q.a[1] > 0 && q.a.every(Number.isInteger))) fail(w, 'fraction ' + q.a, q);
  if (q.t === 'mc') { if (q.opts.length < 3 || q.a < 0 || new Set(q.opts).size !== q.opts.length) fail(w, 'options ' + q.opts, q); const v = q.opts.map(val); if (v[q.a] !== null && v.filter(x => x === v[q.a]).length > 1) fail(w, 'two equal fractions', q); }
  if (q.t === 'two' && q.parts.some((p, i) => p.opts.length < 3 || !(p.opts[q.a[i]]) || new Set(p.opts).size !== p.opts.length)) fail(w, 'two-part', q);
  if (q.t === 'multi' && (q.a.length < 2 || q.a.length >= q.opts.length || new Set(q.opts).size !== q.opts.length)) fail(w, 'multi ' + q.opts, q);
  if (q.t === 'grid' && (q.rows.length < 3 || new Set(q.rows).size !== q.rows.length)) fail(w, 'grid', q);
  if (q.t === 'num') { /* independently evaluate plain equations such as "7 × 8 = ?" */
    const e = q.q.replace(/<[^>]+>/g, '').replace(/,/g, ''); const m = e.match(/^([\d ×÷+−]+) = \?$/);
    if (m && eval(m[1].replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')) !== q.a) fail(w, 'wrong answer', q);
  }
}
for (const [s, lv] of Object.entries(SS.mathGens)) lv.forEach((ts, l) => ts.forEach((t, i) => { for (let k = 0; k < 1500; k++) check(t(), `${s}/${l}/${i}`); }));
SS.mathTasks.forEach((ts, l) => ts.forEach((t, i) => { for (let k = 0; k < 1500; k++) t().qs.forEach((q, j) => check(q, `task/${l}/${i}/${j}`)); }));
for (const [s, lv] of Object.entries(SS.ela.passages)) lv.forEach((ps, l) => ps.forEach(p => SS.ela.passageQs(p).forEach(q => check(q, `${s}/${l}/${p.id}`))));
for (const s of Object.keys(SS.ela.bank)) [0, 1, 2].forEach(l => SS.ela.bankQs(s, l).forEach(q => check(q, q.id)));
const ids = new Set();
SS.ela.writing.forEach((ws, l) => ws.forEach(w => {
  const f = SS.assess.file(w, l, 'My writing. '.repeat(20));
  if (ids.has(w.id)) fail(w.id, 'same id twice'); ids.add(w.id);
  if (!w.name || !w.prompt || w.checks.length < 5 || /undefined|\[object/.test(f) || !f.includes(w.prompt)) fail(w.id, 'writing prompt');
}));
SS.ptasks.forEach(w => { if (/undefined|\[object/.test(SS.assess.file(w, 0, 'My writing.', { short: ['a', 'b'], matchRight: 3 }))) fail(w.id, 'full task file'); });
console.log(`${n} questions checked, ${bad.size} problems`); bad.forEach((q, k) => console.log(' ✗', k, '\n    ', q)); process.exit(bad.size ? 1 : 0);

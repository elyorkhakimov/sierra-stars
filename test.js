/* Run with: node test.js   Checks every question template many times. */
require('./js/core.js'); require('./js/ways.js'); require('./js/math.js'); require('./js/ela.js'); require('./js/ela-more.js'); require('./js/official.js'); require('./js/examples.js'); require('./js/prompts.js'); require('./js/ptasks.js'); require('./js/assess.js'); require('./js/backup.js'); require('./js/tools.js');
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
/* Worked examples: do the sums in every step, and never repeat the child's own question. */
const ev = s => { s = s.replace(/<span class="fr">.*?<\/span>/g, 'F').replace(/<[^>]+>/g, '').replace(/\$/g, '').replace(/(\d),(?=\d{3}\b)/g, '$1'); const out = []; for (const m of s.matchAll(/(?<![\w½¼¾♦◆★] ?|[+−×÷=(] )(\d+(?: [+−×÷] \d+)+) = (\d+)(?! [+−×÷])/g)) out.push([m[0], eval(m[1].replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')) === +m[2]]); return out; };
let sums = 0, exs = 0, clash = 0;
for (const [s, lv] of Object.entries(SS.mathGens)) lv.forEach((ts, l) => ts.forEach((t, i) => { const w = `example ${s}/${l}/${i}`; let last = null;
  for (let k = 0; k < 1000; k++) { const q = t(), x = SS.example(q, last), st = typeof x.steps === 'function' ? x.steps() : x.steps; exs++;
    if (!st || st.length < 2) { fail(w, 'no steps', x); break; }
    if (/undefined|NaN|null|Infinity|\[object|\d\.\d/.test(st.join(' '))) fail(w, 'bad step text: ' + st.join(' | '), x);
    const seen = z => JSON.stringify([z.q, z.v || '', (z.opts || z.rows || []).slice().sort()]);
    if (seen(x) === seen(q)) fail(w, 'same question', x);
    if (x.t === 'mc' && q.t === 'mc' && x.q === q.q && x.opts[x.a] === q.opts[q.a]) fail(w, 'same answer to the same words', x);
    if (last && seen(x) === seen(last)) fail(w, 'same example twice', x);
    if (x.t === 'num' && !st.slice(-2).join(' ').replace(/,(?=\d{3})/g, '').match(new RegExp('(^|\\D)' + x.a + '(\\D|$)'))) fail(w, 'answer missing at the end', x);
    if (x.t === 'num' && x.a === q.a) clash++;
    st.forEach(z => ev(z).forEach(([e, ok]) => { sums++; if (!ok) fail(w, 'wrong sum: ' + e, x); })); last = x; } }));
SS.mathTasks.forEach(ts => ts.forEach(t => t().qs.forEach(q => { if (!SS.example(q)) fail('task', 'no example', q); })));
for (const [k, a] of [...Object.entries(SS.exampleData.ELA), ...Object.entries(SS.exampleData.WRITE)]) a.forEach(x => { if (x.steps.length < 3) fail(k, 'short example', x); });
/* Every way must reach the same answer. */
let nways = 0; const multiWay = new Set(), used = {};
for (const [s, lv] of Object.entries(SS.mathGens)) lv.forEach((ts, l) => ts.forEach((t, i) => { const w = `way ${s}/${l}/${i}`;
  for (let k = 0; k < 600; k++) { const alt = SS.exampleData.ALT[`${s}/${l}/${i}`], x = alt ? alt() : t(), ws = SS.waysOf(x); if (ws.length > 1) multiWay.add(w); if (new Set(ws.map(z => z.title)).size !== ws.length || new Set(ws.map(z => z.steps.join())).size !== ws.length) fail(w, 'two ways look the same: ' + ws.map(z => z.title), x);
    if (ws[0].steps.length < 3) fail(w, 'first way is too short: ' + ws[0].title, x);
    ws.forEach(z => { nways++; if (z.key) used[z.key] = (used[z.key] || 0) + 1; const txt = z.steps.join(' ').replace(/<svg.*?<\/svg>/g, ''), name = `${w} (${z.title})`;
      if (z.key && !SS.WAYS[z.key] || z.steps.length < 2) fail(name, 'bad way', x);
      if (/undefined|NaN|null|Infinity|\[object|\d\.\d/.test(txt) || (!alt && /\b(true|false)\b/.test(txt))) fail(name, 'bad text: ' + txt, x);
      const end = z.steps.slice(-2).join(' ').replace(/<svg.*?<\/svg>/g, '').replace(/,(?=\d{3})/g, '');
      if (x.t === 'num' && !end.match(new RegExp('(^|\\D)' + x.a + '(\\D|$)'))) fail(name, 'answer missing', x);
      if (x.t === 'mc' && z.key && !['mult/0/3'].includes(`${s}/${l}/${i}`) && /^\d+:\d\d$|^[A-Z][a-z]+day$/.test(x.opts[x.a]) && !end.includes(x.opts[x.a])) fail(name, 'answer missing', x);
      z.steps.forEach(y => ev(y.replace(/<svg.*?<\/svg>/g, '')).forEach(([e, ok]) => { sums++; if (!ok) fail(name, 'wrong sum: ' + e, x); })); }); } }));
for (const k of Object.keys(SS.WAYS)) for (let i = 0; i < 100; i++) if (!SS.wayExample(k)) fail('ways page', 'no example for ' + k);
console.log(`${nways} ways checked, ${multiWay.size} problem types have more than one way`, used);
console.log(`${exs} examples, ${sums} sums in steps checked, ${clash} with the same answer as the question`);
const ids = new Set();
SS.ela.writing.forEach((ws, l) => ws.forEach(w => {
  const f = SS.assess.file(w, l, 'My writing. '.repeat(20));
  if (ids.has(w.id)) fail(w.id, 'same id twice'); ids.add(w.id);
  if (!w.name || !w.prompt || w.checks.length < 5 || /undefined|\[object/.test(f) || !f.includes(w.prompt)) fail(w.id, 'writing prompt');
}));
SS.ptasks.forEach(w => { if (/undefined|\[object/.test(SS.assess.file(w, 0, 'My writing.', { short: ['a', 'b'], matchRight: 3 }))) fail(w.id, 'full task file'); });
/* Header tools and backups */
{ const t = 'Tomas ran home. Mr. Bell saw the otters swim! Then it rained.'; if (SS.tools.around(t, t.indexOf('otters')) !== 'Mr. Bell saw the otters swim!' || SS.tools.around(t, 0) !== 'Tomas ran home.' || SS.tools.around('kelp', 0) !== '') fail('vocabulary', 'sentence'); }
for (let i = 0; i < 5000; i++) { const g = SS.tools.gate(), m = g.q.match(/\d+/g).map(Number); if (m.length !== 2 || g.a < 1 || ![m[0] + m[1], m[0] - m[1]].includes(g.a) || /undefined/.test(g.q)) fail('gate', 'bad story', g); }
for (const [a, b] of [['Habitat ', 'habitat'], ['“fox’s”', 'fox'], ['well-known,', 'well-known'], ['two words', null], ['42', null], ['a', null], ["don't", "don't"]]) if (SS.tools.oneWord(a) !== b) fail('oneWord', a + ' gave ' + SS.tools.oneWord(a));
{ const E = (id, x) => ({ meta: { id, stems: [id.replace(/:.*/, '')], offensive: false }, hwi: { hw: 'run' }, fl: 'verb', shortdef: ['to go {it}fast{/it}'], ...x });
  let r = SS.tools.digest([E('run:1', { meta: { id: 'run:1', stems: ['run', 'ran'], offensive: false }, def: [{ sseq: [[['sense', { dt: [['text', '{bc}x'], ['vis', [{ t: 'She {it}ran{/it} home.' }]]] }]]] }] }), E('runway')], 'ran');
  if (r.list.length !== 1 || r.list[0].defs[0] !== 'to go fast' || r.list[0].ex !== 'She ran home.') fail('dictionary', 'entry ' + JSON.stringify(r));
  r = SS.tools.digest([E('bad', { meta: { id: 'bad', stems: ['bad'], offensive: true } })], 'bad'); if (r.list.length || !r.hidden) fail('dictionary', 'offensive entry shown');
  r = SS.tools.digest(['one', 'two'], 'x'); if (r.near.length !== 2) fail('dictionary', 'suggestions');
  for (const t of ['', '{}', '[]', 'null', '{"players":{}}', '{"app":"sierra-stars","kind":"backup","v":2,"players":{}}']) { let ok = false; try { SS.backup.parse(t); } catch (e) { ok = true; } if (!ok) fail('backup', 'accepted ' + t); } }
console.log(`${n} questions checked, ${bad.size} problems`); bad.forEach((q, k) => console.log(' ✗', k, '\n    ', q)); process.exit(bad.size ? 1 : 0);

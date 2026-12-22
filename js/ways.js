/* Ways to solve: names, when each way is handy, and helpers that pick good ways for the numbers in a problem.
   A way is { key, steps, title }. The way that fits the numbers best comes first. */
(function (root) {
  'use strict';
  const SS = root.SS, { range, c, pic, clock12, pick } = SS;
  const WAYS = {
    skip: ['Skip count', 'Handy when you only need a few jumps, or when you count by 2s, 5s, or 10s.', ['mult/0/1', 'mult/0/0', 'data/0/0']],
    fact: ['Use a fact you know', 'Handy when you forget one fact but know one close to it.', ['mult/0/0']],
    turn: ['Turn it around', 'Handy for dividing and subtracting. Ask the question the other way: "What do I multiply?" or "How far is it?"', ['mult/0/1', 'nbt/0/3', 'nbt/1/1']],
    break: ['Break it apart', 'Handy when a number is big. Solve small pieces, and then put them together.', ['mult/1/1', 'nbt/0/2', 'area/1/0', 'mult/2/0']],
    double: ['Double or halve', 'Handy with 2, 4, and 8, and with even numbers.', ['mult/0/0', 'mult/0/1', 'mult/1/1']],
    friendly: ['Use friendly numbers', 'Handy when a number is close to 10, 100, or a whole hour. Use the easy number, and then fix it.', ['mult/0/0', 'nbt/0/2', 'nbt/0/3', 'time/0/1']],
    stack: ['Stack the numbers', 'Handy for big numbers when you have paper. Work one place at a time, starting with the ones.', ['nbt/0/2', 'nbt/0/3', 'nbt/1/0']],
    draw: ['Draw it', 'Handy when you cannot picture the problem yet. A quick, messy drawing is fine.', ['frac/0/2', 'frac/1/3', 'data/2/3', 'mult/0/0']],
    back: ['Work backward', 'Handy when you know the end and need the start. Undo each step.', ['word/1/2', 'word/2/3']],
    pattern: ['Find a pattern', 'Handy when the numbers are big. Try a small one first, and look for a rule.', ['pattern/2/4', 'word/2/4', 'pattern/1/2']],
    guess: ['Guess, test, and fix', 'Handy when you do not know how to begin. Try a number, see how far off it is, and change it.', ['word/2/0', 'data/2/2', 'shape/2/1']]
  };
  const W = (key, steps, title) => ({ key, steps, title: title || WAYS[key][0] });
  const wrap = (ws, pre, post) => ws.map(w => ({ key: w.key, title: w.title, steps: [...pre, ...w.steps, ...(post || [])] }));
  const cnt = (a, n) => range(1, n).map(i => a * i).join(', ');
  const best = l => l.filter(Boolean).slice(0, 3);
  const dot = (r, k) => pic.dots(r, k);

  function MUL(a, b) {
    const p = a * b, has = n => a === n || b === n, oth = n => a === n ? b : a, lo = Math.min(a, b), hi = Math.max(a, b), end = `So ${a} × ${b} = ${p}.`;
    const by = has(10) ? 10 : has(5) ? 5 : hi, times = has(10) ? oth(10) : has(5) ? oth(5) : lo;
    const skip = W('skip', [by === b ? `${a} × ${b} is ${a} groups of ${b}.` : `You can multiply in any order, so think of ${times} groups of ${by}.`, `Count by ${by}s, ${times} times: ${cnt(by, times)}.`, end]);
    let friendly, dbl, fact, o;
    if (has(10)) { o = oth(10); friendly = W('friendly', [`One of the numbers is 10, so think in tens.`, `${o} tens is ${p}.`, end]); }
    else if (has(9)) { o = oth(9); friendly = W('friendly', [`9 is close to 10, and 10 is easy: 10 × ${o} = ${10 * o}.`, `But we only need 9 groups. That is one group of ${o} too many.`, `Take it away: ${10 * o} − ${o} = ${p}.`, end]); }
    else if (has(5)) { o = oth(5); friendly = W('friendly', [`5 is half of 10, and 10 is easy: 10 × ${o} = ${10 * o}.`, `Now take half: ${10 * o} ÷ 2 = ${p}.`, end]); }
    const d = [4, 8, 2, 6].find(has);
    if (d) { o = oth(d); dbl = W('double', d === 2 ? [`Times 2 means double: ${o} + ${o} = ${p}.`, end] : d === 6 ? [`6 is double 3, so start with 3: 3 × ${o} = ${3 * o}.`, `Now double it: ${3 * o} + ${3 * o} = ${p}.`, end] : [`${d} is 2 × 2${d === 8 ? ' × 2' : ''}, so you can double ${d === 8 ? 'three times' : 'two times'}.`, `Double ${o}: ${o} + ${o} = ${2 * o}.`, `Double again: ${2 * o} + ${2 * o} = ${4 * o}.`, ...(d === 8 ? [`Double one more time: ${4 * o} + ${4 * o} = ${8 * o}.`] : []), end]); }
    const s = [b, a].find(x => x > 5 && x < 10);
    if (s) { o = s === b ? a : b; fact = W('fact', [`5s are easy to remember: 5 × ${o} = ${5 * o}.`, `We need ${s} groups of ${o}. That is ${s - 5} more: ${s - 5} × ${o} = ${(s - 5) * o}.`, `Add them: ${5 * o} + ${(s - 5) * o} = ${p}.`, end]); }
    else if (has(3)) { o = oth(3); fact = W('fact', [`Start with a double: 2 × ${o} = ${2 * o}.`, `We need 3 groups, so add one more ${o}: ${2 * o} + ${o} = ${p}.`, end]); }
    const draw = W('draw', [`Draw ${lo} rows with ${hi} dots in each row.${dot(lo, hi)}`, `Count one row at a time: ${cnt(hi, lo)}.`, end]);
    return best(has(10) ? [friendly, skip] : has(9) ? [friendly, dbl, lo < 5 ? skip : null, fact, skip] : has(5) ? [skip, friendly, dbl || draw] : lo <= 3 ? [skip, dbl || fact, draw] : [dbl, fact, lo <= 5 ? skip : null, draw]);
  }

  function DIV(p, a, b) { /* p ÷ a = b */
    const end = `So ${p} ÷ ${a} = ${b}.`;
    const skip = W('skip', [`Division asks: how many ${a}s fit in ${p}?`, `Count by ${a}s until you get there: ${cnt(a, b)}.`, `That took ${b} jump${b > 1 ? 's' : ''}. ${end}`]);
    const turn = W('turn', [`Turn it into multiplying: ${a} times what number is ${p}?`, `Try ${b - 1}: ${a} × ${b - 1} = ${a * (b - 1)}. That is too small.`, `Try ${b}: ${a} × ${b} = ${p}. That is it!`, end]);
    let friendly, half, brk;
    if (a === 10) friendly = W('friendly', [`We are dividing by 10, so think in tens.`, `${p} is ${b} tens.`, end]);
    else if (b === 10) friendly = W('friendly', [`Look at ${p}. It is the same as ${a} tens.`, `Share ${a} tens into ${a} groups. Each group gets 1 ten, and that is 10.`, end]);
    else if (b === 9) friendly = W('friendly', [`Start with an easy fact: ${a} × 10 = ${10 * a}.`, `${p} is ${a} less than ${10 * a}. That is one group fewer.`, `10 − 1 = 9. ${end}`]);
    else if (a === 5 && b % 2 === 0) friendly = W('friendly', [`Two 5s make 10, so look for tens. ${p} is ${b / 2} tens.`, `Each ten holds two 5s: ${b / 2} × 2 = ${b}.`, end]);
    if (a === 2 || a === 4 || a === 8) { const n = Math.log2(a); half = W('double', [n === 1 ? 'Dividing by 2 means cutting in half.' : `Dividing by ${a} is the same as cutting in half ${n === 2 ? 'two' : 'three'} times.`, ...range(1, n).map(i => `${i === 1 ? 'Half of' : 'Then half of'} ${p / 2 ** (i - 1)}: ${p / 2 ** (i - 1)} ÷ 2 = ${p / 2 ** i}.`), end]); }
    else if (a === 6) half = W('double', [`6 is 2 × 3. So cut in half first, and then divide by 3.`, `${p} ÷ 2 = ${p / 2}.`, `${p / 2} ÷ 3 = ${b}.`, end]);
    if (b > 5 && b < 10) brk = W('break', [`Take out a part you know: 5 × ${a} = ${5 * a}. That uses 5 groups.`, `See what is left: ${p} − ${5 * a} = ${p - 5 * a}.`, `${p - 5 * a} ÷ ${a} = ${b - 5} more group${b > 6 ? 's' : ''}.`, `5 + ${b - 5} = ${b}. ${end}`]);
    return best(b <= 4 ? [skip, half, turn] : a === 10 || b === 10 ? [friendly, half || turn, skip] : a === 5 ? [skip, friendly || turn, brk] : b <= 5 ? [half, skip, turn] : [half, friendly, turn, brk, skip]);
  }

  const PL = ['ones', 'tens', 'hundreds', 'thousands'];
  function STACKADD(a, b) {
    const out = ['Write one number under the other. Line up the ones, the tens, and the hundreds.']; let k = 0;
    for (let i = 0; 10 ** i <= Math.max(a, b); i++) { const x = Math.floor(a / 10 ** i) % 10, y = Math.floor(b / 10 ** i) % 10, t = x + y + k, more = 10 ** (i + 1) <= Math.max(a, b); out.push(`${PL[i][0].toUpperCase() + PL[i].slice(1)}: ${x} + ${y}${k ? ' + 1' : ''} = ${t}.${t > 9 && more ? ` Write ${t % 10}, and carry 1 to the ${PL[i + 1]}.` : ''}`); k = t > 9 ? 1 : 0; }
    return W('stack', [...out, `Read the answer: ${c(a)} + ${c(b)} = ${c(a + b)}.`]);
  }
  function STACKSUB(a, b) {
    const out = ['Write the smaller number under the bigger one. Line up the places.']; let k = 0;
    for (let i = 0; 10 ** i <= a; i++) {
      const x = Math.floor(a / 10 ** i) % 10, y = Math.floor(b / 10 ** i) % 10, now = x - k, P = PL[i][0].toUpperCase() + PL[i].slice(1), lent = k ? `${x} gave 1 away, so it is ${now}. ` : '';
      if (now < 0) { out.push(`${P}: the 0 has nothing to give, so it trades with the ${PL[i + 1]} to get 10. Then it gives 1 away, and 9 is left. 9 − ${y} = ${9 - y}.`); k = 1; }
      else if (now < y) { out.push(`${P}: ${lent}${now} is less than ${y}, so trade 1 from the ${PL[i + 1]} for 10 more. ${now + 10} − ${y} = ${now + 10 - y}.`); k = 1; }
      else { out.push(`${P}: ${lent}${now} − ${y} = ${now - y}.`); k = 0; }
    }
    return W('stack', [...out, `Read the answer: ${c(a)} − ${c(b)} = ${c(a - b)}.`]);
  }
  function near(b) { /* a friendly number close to b */
    const h = Math.round(b / 100) * 100, t = Math.round(b / 10) * 10; return b % 10 === 0 && Math.abs(h - b) > 20 ? null : h && h !== b && Math.abs(h - b) <= 15 ? h : t > b ? t : null;
  }
  function ADD(a, b, parts) {
    const h = near(b), d = h - b, f = h && W('friendly', [`${c(b)} is close to ${c(h)}, and that is easier to add.`, `${c(a)} + ${c(h)} = ${c(a + h)}.`, d > 0 ? `We added ${d} too many, so take ${d} away: ${c(a + h)} − ${d} = ${c(a + b)}.` : `We still need ${-d} more: ${c(a + h)} + ${-d} = ${c(a + b)}.`, `So ${c(a)} + ${c(b)} = ${c(a + b)}.`]);
    return best(f && h % 100 === 0 ? [f, W('break', parts), STACKADD(a, b)] : [W('break', parts), STACKADD(a, b), f]);
  }
  function up(b, a) { /* count up from b to a: list of jumps */
    const js = []; let x = b; for (const u of [10, 100, 1000]) { const n = Math.ceil(x / u) * u; if (n > x && n <= a) { js.push([x, n]); x = n; } } if (x < a) js.push([x, a]); return js;
  }
  function COUNTUP(a, b, unit) {
    const js = up(b, a); return W('turn', [`Subtracting tells how far apart two numbers are. So start at ${c(b)} and count up to ${c(a)}.`, ...js.map(([x, y]) => `From ${c(x)} to ${c(y)} is ${c(y - x)}.`), js.length > 1 ? `Add the jumps: ${js.map(([x, y]) => c(y - x)).join(' + ')} = ${c(a - b)}.` : `That is the answer: ${c(a - b)}.`, `So ${c(a)} − ${c(b)} = ${c(a - b)}${unit ? ' ' + unit : ''}.`]);
  }
  function SUB(a, b, parts) {
    const h = near(b), d = h - b, f = h && h <= a && W('friendly', [`${c(b)} is close to ${c(h)}, and that is easier to take away.`, `${c(a)} − ${c(h)} = ${c(a - h)}.`, d > 0 ? `We took away ${d} too many, so give ${d} back: ${c(a - h)} + ${d} = ${c(a - b)}.` : `We still need to take away ${-d} more: ${c(a - h)} − ${-d} = ${c(a - b)}.`, `So ${c(a)} − ${c(b)} = ${c(a - b)}.`]);
    return best(a % 1000 < 10 ? [COUNTUP(a, b), W('break', parts), STACKSUB(a, b)] : f && h % 100 === 0 ? [f, W('break', parts), STACKSUB(a, b)] : [W('break', parts), COUNTUP(a, b), STACKSUB(a, b)]);
  }
  function LINE(n, u) { /* rounding on a number line */
    const lo = Math.floor(n / u) * u, hi = lo + u, x = n - lo, y = hi - n;
    return W('draw', [`Draw a line. Put ${c(lo)} at one end and ${c(hi)} at the other end. The middle is ${c(lo + u / 2)}.`, `Put ${c(n)} on the line. It is ${x} from ${c(lo)}, and it is ${y} from ${c(hi)}.`, x === y ? `It is exactly in the middle, and the middle rounds up. The answer is ${c(hi)}.` : `It is closer to ${c(x < y ? lo : hi)}, so that is the answer.`]);
  }

  /* All the ways for a finished question. Without its own list, a question has just one way. */
  const waysOf = x => { const l = x.ways ? x.ways() : null; return l && l.length ? l : [{ steps: typeof x.steps === 'function' ? x.steps() : x.steps }]; };
  /* A fresh example for the "Ways to solve" page. */
  function wayExample(key, last) {
    let x, w; for (let i = 0; i < 300; i++) { const [s, l, k] = pick(WAYS[key][2]).split('/'); x = SS.mathGens[s][l][k](); w = waysOf(x).find(z => z.key === key); if (w && !(last && x.q === last.q && (x.v || '') === (last.v || ''))) break; }
    return w ? { x, w } : null;
  }
  Object.assign(SS, { WAYS, waysOf, wayExample, way: { W, wrap, best, MUL, DIV, ADD, SUB, COUNTUP, LINE, STACKADD, STACKSUB } });
})(typeof window !== 'undefined' ? window : globalThis);

/* Shared helpers: randomness, question builders, and small SVG pictures. */
(function (root) {
  'use strict';
  const SS = root.SS = root.SS || {};
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const some = (a, n) => shuffle(a).slice(0, n);
  const uniq = a => [...new Set(a.map(String))];
  const c = n => Number(n).toLocaleString('en-US');
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const fr = (n, d) => `<span class="fr"><b>${n}</b><i>/</i><b>${d}</b></span>`;
  const clock12 = m => { m = ((m % 720) + 720) % 720; const h = Math.floor(m / 60) || 12; return h + ':' + String(m % 60).padStart(2, '0'); };

  /* Question builders. Every question has a hint (shown after a first miss) and a why (shown at the end). */
  function mc(q, right, wrongs, hint, why, v) {
    right = String(right);
    let w = uniq(wrongs).filter(x => x !== right).slice(0, 3);
    const n = Number(right.replace(/,/g, ''));
    for (let k = 1; w.length < 3 && right !== '' && !isNaN(n); k++) {
      for (const x of [n + k, n - k]) if (x > 0 && w.length < 3 && !w.includes(c(x)) && !w.includes(String(x))) w.push(right.includes(',') ? c(x) : String(x));
    }
    const opts = shuffle([right, ...w]);
    return { t: 'mc', q, opts, a: opts.indexOf(right), hint, why, v };
  }
  function multi(q, rights, wrongs, hint, why, v) {
    rights = uniq(rights); wrongs = uniq(wrongs).filter(x => !rights.includes(x));
    const opts = shuffle([...rights, ...wrongs]);
    return { t: 'multi', q, opts, a: opts.map((o, i) => rights.includes(o) ? i : -1).filter(i => i >= 0), hint, why, v };
  }
  function two(qa, ra, wa, qb, rb, wb, hint, why) { const x = mc(qa, ra, wa), y = mc(qb, rb, wb); return { t: 'two', q: qa, parts: [{ q: qa, opts: x.opts }, { q: qb, opts: y.opts }], a: [x.a, y.a], hint, why }; }
  const num = (q, a, hint, why, v, unit) => ({ t: 'num', q, a, hint, why, v, unit });
  const frac = (q, n, d, hint, why, v) => ({ t: 'frac', q, a: [n, d], hint, why, v });
  const grid = (q, rows, hint, why, v, cols) => { rows = shuffle(rows); return { t: 'grid', q, rows: rows.map(r => r[0]), a: rows.map(r => r[1] ? 0 : 1), cols: cols || ['True', 'False'], hint, why, v }; };

  /* Pictures */
  const svg = (w, h, body, label) => `<svg class="pic" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${label || 'picture for this problem'}">${body}</svg>`;
  const T = (x, y, s, extra) => `<text x="${x}" y="${y}" text-anchor="middle" ${extra || ''}>${s}</text>`;
  const pic = {
    dots(r, k) {
      let b = ''; for (let i = 0; i < r; i++) for (let j = 0; j < k; j++) b += `<circle cx="${18 + j * 30}" cy="${18 + i * 30}" r="10" class="f1"/>`;
      return svg(k * 30 + 6, r * 30 + 6, b, `array of dots with ${r} rows and ${k} in each row`);
    },
    bar(n, d) {
      const w = 320 / d; let b = ''; for (let i = 0; i < d; i++) b += `<rect x="${4 + i * w}" y="4" width="${w}" height="56" class="${i < n ? 'f1' : 'f0'} ln"/>`;
      return svg(328, 64, b, `bar cut into ${d} equal parts, ${n} shaded`);
    },
    line(d, max, at) {
      const W = 420, x = i => 25 + i * (W - 50) / (d * max); let b = `<line x1="12" x2="${W - 12}" y1="44" y2="44" class="ln"/>`;
      for (let i = 0; i <= d * max; i++) { const whole = i % d === 0; b += `<line x1="${x(i)}" x2="${x(i)}" y1="${whole ? 32 : 37}" y2="${whole ? 56 : 51}" class="ln"/>`; if (whole) b += T(x(i), 76, i / d); }
      if (at != null) b += `<circle cx="${x(at)}" cy="44" r="7" class="f3"/>` + T(x(at), 22, 'P', 'font-weight="700"');
      return svg(W, 84, b, `number line from 0 to ${max} with ${d} equal parts in each whole; point P is on tick ${at} after 0`);
    },
    tiles(l, w) {
      let b = ''; for (let i = 0; i < w; i++) for (let j = 0; j < l; j++) b += `<rect x="${3 + j * 30}" y="${3 + i * 30}" width="30" height="30" class="f2 ln"/>`;
      return svg(l * 30 + 6, w * 30 + 6, b, `rectangle covered by unit squares, ${w} rows of ${l}`);
    },
    rect(top, side) {
      return svg(290, 170, `<rect x="55" y="34" width="220" height="120" class="f2 ln"/>` + T(165, 24, top) + T(28, 99, side), `rectangle, top ${top}, side ${side}`);
    },
    ell(W, H, a, b2, u) { /* W x H rectangle with an a x b2 bite out of the top right */
      const s = Math.min(220 / W, 150 / H), X = 48, Y = 28, w = W * s, h = H * s, cx = a * s, cy = b2 * s;
      return svg(w + 100, h + 62, `<path d="M${X} ${Y}h${w - cx}v${cy}h${cx}v${h - cy}h${-w}z" class="f2 ln"/>` +
        T(X + (w - cx) / 2, Y - 9, (W - a) + ' ' + u) + T(X - 24, Y + h / 2 + 5, H + ' ' + u) + T(X + w / 2, Y + h + 23, W + ' ' + u) + T(X + w + 26, Y + cy + (h - cy) / 2 + 5, (H - b2) + ' ' + u),
        `L shape: bottom ${W}, left side ${H}, top ${W - a}, right side ${H - b2} ${u}`);
    },
    clock(m) {
      const p = (deg, r) => [80 + r * Math.sin(deg * Math.PI / 180), 80 - r * Math.cos(deg * Math.PI / 180)];
      let b = '<circle cx="80" cy="80" r="74" class="f0 ln"/>';
      for (let i = 0; i < 60; i++) { const a = p(i * 6, 73), z = p(i * 6, i % 5 ? 69 : 65); b += `<line x1="${a[0]}" y1="${a[1]}" x2="${z[0]}" y2="${z[1]}" class="ln thin"/>`; }
      for (let i = 1; i <= 12; i++) { const a = p(i * 30, 54); b += T(a[0], a[1] + 5, i); }
      const h = p((m % 720) / 2, 34), n = p((m % 60) * 6, 62);
      return svg(160, 160, b + `<line x1="80" y1="80" x2="${h[0]}" y2="${h[1]}" class="ln" stroke-width="6" stroke-linecap="round"/><line x1="80" y1="80" x2="${n[0]}" y2="${n[1]}" class="ln hand" stroke-width="3.5" stroke-linecap="round"/><circle cx="80" cy="80" r="5"/>`, 'clock face with an hour hand and a minute hand');
    },
    bars(title, data, step, hide) {
      const max = Math.ceil(Math.max(...data.map(d => d[1])) / step) * step, H = 150, y = v => 40 + H - v / max * H; let b = T(200, 18, title, 'font-weight="700"');
      for (let v = 0; v <= max; v += step) b += `<line x1="46" x2="390" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="38" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
      const w = 344 / data.length;
      data.forEach((d, i) => { const x = 46 + i * w + w * .2; b += i === hide ? T(x + w * .3, y(0) - 10, '?', 'font-size="26"') : `<rect x="${x}" y="${y(d[1])}" width="${w * .6}" height="${y(0) - y(d[1])}" class="f1"/>`; b += T(x + w * .3, y(0) + 20, d[0]); });
      return svg(400, 220, b, title + ': ' + data.map((d, i) => d[0] + ' ' + (i === hide ? 'unknown' : d[1])).join(', '));
    },
    picto(title, data, key, icon) {
      return `<table class="picto"><caption>${title}</caption>${data.map(d => `<tr><th>${d[0]}</th><td>${icon.repeat(Math.floor(d[1] / key))}${d[1] % key ? `<span class="half">${icon}</span>` : ''}</td></tr>`).join('')}<tr class="key"><td colspan="2">Key: ${icon} = ${key}${data.some(d => d[1] % key) ? `, half of ${icon} = ${key / 2}` : ''}</td></tr></table>`;
    },
    plot(title, marks) { /* marks: [label, count] */
      const w = 400 / marks.length; let b = T(200, 18, title, 'font-weight="700"') + '<line x1="8" x2="392" y1="150" y2="150" class="ln"/>';
      marks.forEach((m, i) => { const x = w * (i + .5); for (let k = 0; k < m[1]; k++) b += T(x, 142 - k * 18, '✕', 'class="x"'); b += T(x, 172, m[0]); });
      return svg(400, 184, b, title + ': ' + marks.map(m => m[1] + ' at ' + m[0]).join(', '));
    },
    ruler(q) { /* q = length in quarter inches */
      const u = 19, x = i => 14 + i * u; let b = `<rect x="14" y="10" width="${q * u}" height="16" rx="3" class="f3"/><rect x="4" y="34" width="${24 * u + 20}" height="50" class="f0 ln"/>`;
      for (let i = 0; i <= 24; i++) { b += `<line x1="${x(i)}" x2="${x(i)}" y1="34" y2="${i % 4 === 0 ? 60 : i % 2 === 0 ? 52 : 45}" class="ln thin"/>`; if (i % 4 === 0) b += T(x(i), 77, i / 4); }
      return svg(24 * u + 30, 90, b, 'a strip above an inch ruler marked in quarter inches');
    },
    table(head, rows) { return `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`; },
    poly(name) {
      const P = { square: '50,20 150,20 150,120 50,120', rectangle: '20,35 180,35 180,115 20,115', rhombus: '100,10 165,70 100,130 35,70', trapezoid: '60,30 140,30 185,115 15,115', parallelogram: '60,30 190,30 145,115 15,115', triangle: '100,15 180,120 20,120', pentagon: '100,8 175,60 146,130 54,130 25,60', hexagon: '60,12 140,12 182,72 140,132 60,132 18,72' };
      return svg(200, 142, `<polygon points="${P[name]}" class="f2 ln"/>`, 'a shape');
    }
  };
  const NAMES = ['Mateo', 'Priya', 'Kai', 'Sofia', 'Omar', 'Lily', 'Diego', 'Mei', 'Ava', 'Noah', 'Zara', 'Leo', 'Amara', 'Ben'];
  Object.assign(SS, { R, pick, shuffle, some, c, range, gcd, fr, clock12, mc, multi, two, num, frac, grid, pic, NAMES });
})(typeof window !== 'undefined' ? window : globalThis);

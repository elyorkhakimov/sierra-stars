/* Two helpers in the header: the multiplication table (behind a small story problem) and the dictionary. */
(function (root) {
  'use strict';
  const SS = root.SS = root.SS || {}, { R, some, pick, NAMES } = SS;
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  /* ---------- Multiplication table ---------- */
  /* Only adding and subtracting, so a child who needs the table is never stopped by a times fact. */
  const STORIES = [
    (n, a, b) => [`${n[0]} has ${a} stickers. ${n[1]} gives ${n[0]} ${b} more. How many stickers does ${n[0]} have now?`, a + b],
    (n, a, b) => [`${n[0]} picked ${a} apples and ${n[1]} picked ${b} apples. How many apples did they pick in all?`, a + b],
    (n, a, b) => [`${n[0]} read ${a} pages on Monday and ${b} pages on Tuesday. How many pages is that in all?`, a + b],
    (n, a, b) => [`There are ${a} children on a bus. At the next stop, ${b} more get on. How many children are on the bus now?`, a + b],
    (n, a, b) => [`${n[0]} had ${a + b} marbles and gave ${b} of them to ${n[1]}. How many marbles does ${n[0]} have left?`, a],
    (n, a, b) => [`A baker made ${a + b} muffins and sold ${a} of them. How many muffins are left?`, b],
    (n, a, b) => [`${n[0]} has ${a + b} shells. ${n[1]} has ${b} fewer shells than ${n[0]}. How many shells does ${n[1]} have?`, a],
    (n, a, b) => [`A trail is ${a + b} miles long. ${n[0]} has hiked ${a} miles. How many miles are left?`, b]
  ];
  const gate = () => { const [q, a] = pick(STORIES)(some(NAMES, 2), R(12, 58), R(6, 39)); return { q, a }; };
  function openTable(d) {
    let g = gate();
    const ask = note => {
      d.innerHTML = `<h2>Solve this to open the table</h2>${note ? `<p class="note" role="status">${note}</p>` : ''}<form id="gate"><p class="big" id="gateq">${g.q}</p><div class="nums"><input id="gaten" inputmode="numeric" autocomplete="off" maxlength="4" aria-labelledby="gateq"></div><div class="acts"><button class="btn">Open the table</button><button type="button" class="link" data-shut>Close</button></div></form>`;
      const i = d.querySelector('#gaten'); i.focus();
      d.querySelector('#gate').onsubmit = e => { e.preventDefault(); const v = i.value.trim(); if (!/^\d+$/.test(v)) { i.focus(); return; } if (+v === g.a) table(); else { g = gate(); ask('Not quite. Here is a new one.'); } };
    };
    const table = () => {
      const N = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      d.innerHTML = `<h2>Multiplication table</h2><p id="fact" role="status">Tap a number to see its fact.</p><table class="times"><tr><th aria-hidden="true">×</th>${N.map(x => `<th scope="col">${x}</th>`).join('')}</tr>${N.map(y => `<tr><th scope="row">${y}</th>${N.map(x => `<td><button type="button" data-x="${x}" data-y="${y}" aria-label="${y} times ${x}">${x * y}</button></td>`).join('')}</tr>`).join('')}</table><div class="acts"><button type="button" class="btn" data-shut>Close</button></div>`;
      d.querySelector('.times').onclick = e => { const b = e.target.closest('button'); if (!b) return; const { x, y } = b.dataset; d.querySelector('#fact').innerHTML = `<b>${y} × ${x} = ${x * y}</b>`; d.querySelectorAll('.times button').forEach(k => { k.className = k === b ? 'hit' : (k.dataset.x === x && +k.dataset.y < +y) || (k.dataset.y === y && +k.dataset.x < +x) ? 'path' : ''; }); };
      d.querySelector('[data-shut]').focus();
    };
    d.onclick = e => { if (e.target.closest('[data-shut]')) d.close(); };
    d.onclose = () => { d.innerHTML = ''; };
    ask(); d.showModal(); d.querySelector('#gaten').focus();
  }

  /* ---------- Dictionary ---------- */
  const BOOKS = { e: ['sd2', "Merriam-Webster's Elementary Dictionary"], i: ['sd3', "Merriam-Webster's Intermediate Dictionary"] };
  const bare = s => String(s || '').replace(/\{(ldquo|rdquo)\}/g, '"').replace(/\{(?:sx|a_link|d_link|i_link|et_link|mat|dxt)\|([^|}]*)[^}]*\}/g, '$1').replace(/\{[^}]*\}/g, '').replace(/\s+/g, ' ').trim();
  const oneWord = s => { const w = String(s || '').replace(/’/g, "'").trim().replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '').replace(/'s$/i, ''); return w.length > 1 && w.length < 31 && /^[A-Za-z]+(?:['-][A-Za-z]+)*$/.test(w) ? w.toLowerCase() : null; };
  function example(def) { let out = ''; (function walk(x) { if (out || !Array.isArray(x) && (!x || typeof x !== 'object')) return; if (Array.isArray(x) && x[0] === 'vis' && Array.isArray(x[1]) && x[1][0]) { out = bare(x[1][0].t); return; } Object.values(x).forEach(walk); })(def); return out; }
  /* Turns the dictionary's answer into only what a child needs. */
  function digest(data, w) {
    if (!Array.isArray(data)) return { list: [], near: [] };
    if (data.every(x => typeof x === 'string')) return { list: [], near: data.slice(0, 5) };
    const id = x => x.meta.id.replace(/:\d+$/, '').toLowerCase(), mine = data.filter(x => x && x.meta && typeof x.meta.id === 'string' && (id(x) === w || (x.meta.stems || []).some(s => String(s).toLowerCase() === w)));
    const list = mine.filter(x => !x.meta.offensive).sort((a, b) => (id(b) === w) - (id(a) === w)).map(x => {
      const c = (x.cxs || [])[0], to = c && ((c.cxtis || [])[0] || {}).cxt;
      return { head: bare(x.hwi && x.hwi.hw).replace(/\*/g, '') || id(x), kind: bare(x.fl), defs: (x.shortdef || []).map(bare).filter(Boolean).slice(0, 3), ex: example(x.def), see: to ? [bare(c.cxl), bare(to).replace(/:\d+$/, '')] : null };
    }).filter(x => x.defs.length || x.see).slice(0, 3);
    return { list, near: [], hidden: !list.length && mine.some(x => x.meta.offensive) };
  }
  async function ask(book, key, w) {
    let r; try { r = await fetch(`https://www.dictionaryapi.com/api/v3/references/${BOOKS[book][0]}/json/${encodeURIComponent(w)}?key=${encodeURIComponent(key)}`, { signal: AbortSignal.timeout(10000), referrerPolicy: 'no-referrer', credentials: 'omit' }); } catch (e) { throw new Error('offline'); }
    if (!r.ok) throw new Error('busy'); const t = await r.text(); let d; try { d = JSON.parse(t); } catch (e) { throw new Error('key'); } return Object.assign(digest(d, w), { book });
  }
  const known = new Map();
  /* Elementary first. Intermediate only if the word is not there. */
  async function lookup(w, keys) {
    if (known.has(w)) return known.get(w); let first = null, err = null;
    for (const b of ['e', 'i']) if (keys[b]) { try { const r = await ask(b, keys[b], w); if (r.list.length || r.hidden) { known.set(w, r); return r; } first = first || r; } catch (e) { err = err || e; if (e.message === 'offline') break; } }
    if (err) throw err; return first || { list: [], near: [] };
  }
  /* Which dictionary does each key open? Keys pasted into the wrong boxes are switched. */
  async function testKeys(a, b) {
    const out = {}, works = async (book, k) => { try { return (await ask(book, k, 'habitat')).list.length > 0; } catch (e) { if (e.message === 'key') return false; throw e; } };
    for (const k of [a, b].filter(Boolean)) { const order = k === a ? ['e', 'i'] : ['i', 'e']; for (const book of order) if (!out[book] && await works(book, k)) { out[book] = k; break; } }
    known.clear(); return out;
  }
  const SAY = { offline: 'You need the internet to look up words.', busy: 'The dictionary is not answering right now. Try again later.', key: 'The dictionary key is not working. Ask a grown-up to check it.' };
  /* The sentence around a selection, so a saved word keeps the place it was found. */
  function sentence(range) {
    const n = range.commonAncestorContainer, el = (n.nodeType === 1 ? n : n.parentElement).closest('p,li,h1,h2,h3,th,td,label,summary,.exq,div'); if (!el) return '';
    const pre = document.createRange(); pre.selectNodeContents(el); pre.setEnd(range.startContainer, range.startOffset); return around(el.textContent, pre.toString().length);
  }
  function around(text, at) {
    const bits = []; (text.match(/[^.!?]+[.!?]*["”']?\s*|[.!?]+\s*/g) || [text]).forEach(b => { const last = bits[bits.length - 1]; if (last && /\b(Mr|Mrs|Ms|Dr|St)\.\s*$/.test(last)) bits[bits.length - 1] += b; else bits.push(b); });
    let n = 0; const hit = bits.find(b => (n += b.length) > at) || ''; const s = hit.replace(/\s+/g, ' ').trim(); return s.includes(' ') && s.length < 400 ? s : '';
  }
  /* o: { keys(), allowed(), speak(text) or null, has(word), add(word, sentence) } */
  function dictionary(o) {
    const box = document.createElement('section'); box.id = 'dict'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Dictionary'); document.body.append(box);
    let word = '', turn = 0, back = null, found = null; /* found: { w, s } when the word was selected on the page */
    const shut = () => { if (box.hidden) return; const inside = box.contains(document.activeElement); box.hidden = true; word = ''; turn++; if (inside && back && back.isConnected) back.focus(); back = null; };
    function place(r) {
      const w = box.offsetWidth, h = box.offsetHeight, W = document.documentElement.clientWidth, H = innerHeight, gap = matchMedia('(pointer:coarse)').matches ? 36 : 10; if (!r) { box.style.left = Math.max(8, W - w - 16) + 'px'; box.style.top = '70px'; return; }
      box.style.left = Math.max(8, Math.min(W - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
      box.style.top = (r.bottom + gap + h <= H - 8 ? r.bottom + gap : r.top - gap - h >= 8 ? r.top - gap - h : Math.max(8, H - h - 8)) + 'px';
    }
    function frame(r) {
      if (box.hidden || !box.firstChild) { box.innerHTML = `<div class="dtop"><form><input aria-label="Word to look up" placeholder="Type a word" maxlength="30" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn">Look up</button></form><button type="button" class="dx" aria-label="Close the dictionary">✕</button></div><div class="dadd"></div><div class="dout" aria-live="polite"></div>`;
        box.querySelector('form').onsubmit = e => { e.preventDefault(); const w = oneWord(box.querySelector('input').value); if (w) find(w); else box.querySelector('.dout').innerHTML = '<p>Type one word, using only letters.</p>'; }; }
      box.hidden = false; place(r);
    }
    async function render(w) { /* the definition as HTML, and whether the word may be collected */
      let html; try { const x = await lookup(w, o.keys());
        html = x.list.length ? x.list.map((e, i) => `<div class="dent"><h2>${esc(e.head)} ${e.kind ? `<small>${esc(e.kind)}</small>` : ''}${o.speak && !i ? '<button type="button" class="link" data-say aria-label="Hear it">🔊</button>' : ''}</h2>${e.defs.length ? `<ol>${e.defs.map(d => `<li>${esc(d)}</li>`).join('')}</ol>` : ''}${e.ex ? `<p class="dex">${esc(e.ex)}</p>` : ''}${e.see && !e.defs.length ? `<p>${esc(e.see[0])} <button type="button" class="link" data-find="${esc(e.see[1])}">${esc(e.see[1])}</button></p>` : ''}</div>`).join('')
          : x.hidden ? '<p>Ask a grown-up about this word.</p>' : `<p>That word is not in the dictionary.</p>${x.near.length ? `<p>Did you mean ${x.near.map(n => `<button type="button" class="link" data-find="${esc(n)}">${esc(n)}</button>`).join(' ')}</p>` : ''}`;
        if (x.book) html += `<p class="dby"><img src="mw-logo.png" width="50" height="50" alt="Merriam-Webster logo"><span>${BOOKS[x.book][1]}</span></p>`;
        return { html, ok: x.list.length > 0, hidden: !!x.hidden };
      } catch (e) { return { html: `<p>${SAY[e.message] || SAY.busy}</p>`, ok: false, hidden: false }; }
    }
    function offer(w) { const d = box.querySelector('.dadd'), had = o.has(w); d.innerHTML = `<button type="button" class="btn alt" data-add ${had ? 'disabled' : ''}>${had ? 'Added to vocabulary ✓' : '＋ Add to vocabulary'}</button>`; }
    async function find(w, r) {
      word = w; box.querySelector('.dadd').innerHTML = ''; const t = ++turn, out = box.querySelector('.dout'); box.querySelector('input').value = w; out.innerHTML = '<p>Looking it up…</p>';
      const x = await render(w);
      if (t !== turn) return; out.innerHTML = x.html; if (x.ok || (found && found.w === w && !x.hidden)) offer(w); out.scrollTop = 0; if (r) place(r); else if (box.offsetTop + box.offsetHeight > innerHeight) box.style.top = Math.max(8, innerHeight - box.offsetHeight - 8) + 'px';
    }
    box.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('dx')) shut(); else if ('add' in b.dataset) { if (o.add(word, found && found.w === word ? found.s : '')) offer(word); else box.querySelector('.dadd').innerHTML = '<p>This word could not be saved.</p>'; } else if (b.dataset.find) { const w = oneWord(b.dataset.find); if (w) find(w); } else if ('say' in b.dataset) o.speak(box.querySelector('.dent h2').firstChild.textContent); };
    /* Selecting one word: double-click with a mouse, or press and hold on a touch screen. */
    let timer, down = false; const later = () => { clearTimeout(timer); timer = setTimeout(check, 350); };
    function check() {
      if (down) { later(); return; } const s = getSelection(); if (!s || s.isCollapsed || !s.rangeCount || !o.allowed()) return;
      const n = s.getRangeAt(0).commonAncestorContainer, el = n.nodeType === 1 ? n : n.parentElement; if (!el || !el.closest('#app,#dict .dout') || el.closest('input,textarea') || /\S\s+\S/.test(s.toString())) return;
      const w = oneWord(s.toString()); if (!w || (!box.hidden && w === word)) return; if (el.closest('#dict')) { find(w); return; } const r = s.getRangeAt(0).getBoundingClientRect(); found = { w, s: el.closest('.vdef') ? '' : sentence(s.getRangeAt(0)) }; frame(r); find(w, r);
    }
    document.addEventListener('selectionchange', later);
    document.addEventListener('pointerdown', e => { down = e.pointerType === 'mouse'; if (!box.hidden && !box.contains(e.target) && !e.target.closest('[data-tool]')) shut(); }, true);
    ['pointerup', 'pointercancel'].forEach(k => document.addEventListener(k, () => { down = false; }, true));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
    return { shut, render, show(w) { found = null; box.innerHTML = ''; frame(); find(w); }, open(from) { if (!box.hidden) { shut(); return; } box.innerHTML = ''; found = null; frame(); back = from; box.querySelector('input').focus(); } };
  }
  SS.tools = { gate, openTable, digest, oneWord, around, dictionary, testKeys };
})(typeof window !== 'undefined' ? window : globalThis);

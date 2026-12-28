/* Scribbling on a question, like scratch paper. Notes live only in memory: nothing here touches saved progress. */
(function (root) {
  'use strict';
  const SS = root.SS = root.SS || {};
  SS.doodle = function () {
    const PEN = 3, RUB = 30, INK = '#c2255c'; let on = false, tool = 'pen', marks = [], pads = [], bar = null, room = null, watch = null, opener = null;
    /* marks: strokes in order { pad, rub, pts }, or { wipe: true }. Undo removes the last one. */
    const shown = () => marks.slice(marks.findLastIndex(m => m.wipe) + 1);
    function line(c, m, from) {
      c.globalCompositeOperation = m.rub ? 'destination-out' : 'source-over'; c.strokeStyle = c.fillStyle = INK; c.lineWidth = m.rub ? RUB : PEN; c.lineCap = c.lineJoin = 'round';
      const p = m.pts; if (p.length === 1) { c.beginPath(); c.arc(p[0][0], p[0][1], c.lineWidth / 2, 0, 7); c.fill(); return; }
      c.beginPath(); const i = Math.max(1, from || 1); c.moveTo(...p[i - 1]); for (let j = i; j < p.length; j++) c.lineTo(...p[j]); c.stroke();
    }
    function paint(pad) { const c = pad.cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, pad.cv.width, pad.cv.height); c.setTransform(pad.k, 0, 0, pad.k, 0, 0); shown().forEach(m => { if (m.pad === pad.i) line(c, m); }); }
    function fit(pad) {
      const { el, cv } = pad; cv.style.height = '0'; const w = el.clientWidth, h = Math.max(el.clientHeight, el.scrollHeight); cv.style.height = h + 'px'; if (w === pad.w && h === pad.h) return;
      pad.w = w; pad.h = h; pad.k = Math.min(devicePixelRatio || 1, 2, 12000 / Math.max(h, 1)); cv.width = Math.round(w * pad.k); cv.height = Math.round(h * pad.k); paint(pad);
    }
    /* The question card and the passage each get their own see-through sheet, so notes move with what they were written on. */
    function setUp() {
      room = document.createElement('div'); room.className = 'scratch'; room.innerHTML = '<span>Scratch space</span>'; document.querySelector('form.q').append(room);
      watch = new ResizeObserver(() => pads.forEach(fit));
      pads = [...document.querySelectorAll('form.q, .round .passage')].map((el, i) => { const cv = document.createElement('canvas'); cv.className = 'ink'; cv.setAttribute('aria-hidden', 'true'); el.classList.add('inked'); el.append(cv); const pad = { el, cv, i, w: 0, h: 0, k: 1 }; bind(pad); fit(pad); [el, ...el.children].forEach(x => { if (x !== cv) watch.observe(x); }); return pad; });
    }
    function bind(pad) {
      const { el, cv } = pad, fingers = new Map(); let m = null, scrolling = false; const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      cv.onmousedown = e => e.preventDefault(); /* no text selection while drawing */
      cv.onpointerdown = e => {
        if (!on || e.button > 0) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* pointer already gone */ } fingers.set(e.pointerId, e.clientY);
        if (fingers.size > 1) { if (m && marks[marks.length - 1] === m && m.pts.length < 12) { marks.pop(); paint(pad); } m = null; scrolling = true; return; } /* a second finger means scroll, not draw */
        m = { pad: pad.i, rub: tool === 'rub', pts: [at(e)], id: e.pointerId }; marks.push(m); line(cv.getContext('2d'), m); state();
      };
      cv.onpointermove = e => {
        if (!fingers.has(e.pointerId)) return;
        if (scrolling) { const dy = (fingers.get(e.pointerId) - e.clientY) / fingers.size; fingers.set(e.pointerId, e.clientY); const was = el.scrollTop; el.scrollTop += dy; if (el.scrollTop === was) scrollBy(0, dy); return; }
        if (!m || m.id !== e.pointerId) return; const n = m.pts.length, more = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (more.length ? more : [e]).forEach(x => m.pts.push(at(x))); line(cv.getContext('2d'), m, n);
      };
      const up = e => { fingers.delete(e.pointerId); if (m && m.id === e.pointerId) m = null; if (!fingers.size) scrolling = false; };
      cv.onpointerup = cv.onpointercancel = cv.onlostpointercapture = up;
    }
    function state() { if (!bar) return; bar.querySelectorAll('[data-d=pen],[data-d=rub]').forEach(b => b.setAttribute('aria-pressed', b.dataset.d === tool)); bar.querySelector('[data-d=undo]').disabled = !marks.length; bar.querySelector('[data-d=wipe]').disabled = !shown().length; pads.forEach(p => { p.cv.dataset.tool = tool; }); }
    function open(from) {
      if (on || !document.querySelector('form.q')) return; on = true; tool = 'pen'; opener = from; if (document.activeElement) document.activeElement.blur(); if (!pads.length) setUp(); document.body.classList.add('scribbling');
      bar = document.createElement('div'); bar.id = 'pens'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Scribble tools');
      bar.innerHTML = `<p>One finger draws. Two fingers scroll.</p><div>${[['pen', '✏️', 'Pen'], ['rub', '🧽', 'Eraser'], ['undo', '↩️', 'Undo'], ['wipe', '🗑️', 'Wipe'], ['close', '✕', 'Close']].map(b => `<button type="button" data-d="${b[0]}"><span aria-hidden="true">${b[1]}</span>${b[2]}</button>`).join('')}</div>`;
      bar.onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset.d; if (d === 'close') { close(); return; } if (d === 'undo') marks.pop(); else if (d === 'wipe') marks.push({ wipe: true }); else tool = d; if (d === 'undo' || d === 'wipe') pads.forEach(paint); state(); };
      document.body.append(bar); state();
    }
    function close() { if (!on) return; on = false; bar.remove(); bar = null; document.body.classList.remove('scribbling'); if (!shown().length) clear(); if (opener && opener.isConnected) opener.focus({ preventScroll: true }); }
    function clear() { if (watch) watch.disconnect(); pads.forEach(p => { p.cv.remove(); p.el.classList.remove('inked'); }); if (room) room.remove(); pads = []; marks = []; room = watch = null; }
    document.addEventListener('keydown', e => { if (on && e.key === 'Escape' && !document.querySelector('dialog[open]')) close(); });
    return { open, reset() { opener = null; close(); clear(); } };
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* Sierra Stars: screens, scoring, profiles and saving. */
(function () {
  'use strict';
  const SS = window.SS, { shuffle, pick, c } = SS;
  const $ = (s, el) => (el || document).querySelector(s), $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const app = $('#app');

  /* ---------- What there is to learn ---------- */
  const SKILLS = {
    mult: ['Multiply & Divide', 'math', 'Multiplication means equal groups. Division undoes it.', '6 × 7: use a fact you know. 6 × 5 = 30, and two more 6s is 12. So 30 + 12 = 42. Then you also know 42 ÷ 6 = 7.'],
    word: ['Story Problems', 'math', 'Read the story twice. Ask: What do I know? What do I need to find? What has to happen first?', '4 bags of 6 apples, and 5 get eaten. First 4 × 6 = 24. Then 24 − 5 = 19.'],
    pattern: ['Patterns & Rules', 'math', 'Look at how each number changes to become the next one. Check that your rule works every time.', '4, 7, 10, 13: each number is 3 more. The next one is 16.'],
    nbt: ['Big Numbers', 'math', 'To round, look at the digit just to the right. 5 or more rounds up. 4 or less rounds down.', 'Round 372 to the nearest hundred. The tens digit is 7, so round up to 400.'],
    frac: ['Fractions', 'math', 'The bottom number tells how many equal parts make a whole. The top number tells how many parts you have.', '1/3 is bigger than 1/8, because cutting something into 3 pieces makes bigger pieces than cutting it into 8.'],
    time: ['Time & Measuring', 'math', 'To find how long something takes, jump to the next hour first. Then jump the rest of the way.', 'From 2:45 to 3:20: jump 15 minutes to 3:00, then 20 more. That is 35 minutes.'],
    data: ['Graphs & Data', 'math', 'Before you answer, read the title, the labels, and the key or scale. One picture may stand for more than 1.', 'If ⭐ = 5 and a row has 4 stars, the row shows 4 × 5 = 20.'],
    area: ['Area & Perimeter', 'math', 'Area is the space inside. Perimeter is the distance around the edge.', 'A 6 by 3 rectangle has an area of 6 × 3 = 18 squares. Its perimeter is 6 + 3 + 6 + 3 = 18 units.'],
    shape: ['Shapes', 'math', 'Sort shapes by their sides and corners. One shape can belong to more than one group.', 'A square has 4 sides, so it is a quadrilateral. It has 4 right angles, so it is a rectangle too.'],
    task: ['Big Math Tasks', 'math', 'One story, several questions. Answers from early questions often help with later ones, so write them down.', 'If question 1 asks how many seats there are, question 2 may ask what happens when some are taken.'],
    story: ['Reading Stories', 'ela', 'Notice how a character feels, what they do, and how they change. Then go back and find the words that prove your answer.', 'If a character "stared at the floor," the author is showing that they may be sad or shy.'],
    info: ['Reading for Facts', 'ela', 'The main idea is what the whole passage is about. Details are the smaller facts that support it.', 'Headings are clues. A heading like "Staying Warm" tells you what that part will explain.'],
    listen: ['Listening', 'ela', 'Close your eyes and picture what you hear. You can play it again.', 'Listen for who is speaking, what they want, and why.'],
    vocab: ['Word Power', 'ela', 'When you meet a new word, look at the words around it. Then look inside it for parts you know.', 'unhelpful = un- (not) + help + -ful (full of). It means "not full of help."'],
    grammar: ['Grammar & Spelling', 'ela', 'Read each choice aloud in your head. Check the verb, the capitals, and the punctuation.', '"The dogs run" but "The dog runs." One dog needs the s on the verb.'],
    edit: ['Editing & Research', 'ela', 'Good writing stays on one topic, goes in a clear order, and uses facts from sources you can trust.', 'In a paragraph about penguins, a sentence about trucks does not belong.']
  };
  const MATH = Object.keys(SKILLS).filter(k => SKILLS[k][1] === 'math'), ELA = Object.keys(SKILLS).filter(k => SKILLS[k][1] === 'ela');
  const LEVELS = [['Test Level', 10], ['Harder', 20], ['Much Harder', 40]];
  const ALLWRITE = [...SS.ptasks, ...SS.ela.writing.flat()];
  const MAXSTARS = Object.keys(SKILLS).length * 9;
  const AVATARS = [['🐻', 0, 'Bear'], ['🦊', 0, 'Fox'], ['🐸', 0, 'Frog'], ['🦉', 6, 'Owl'], ['🦌', 12, 'Deer'], ['🐢', 20, 'Turtle'], ['🦋', 30, 'Butterfly'], ['🦦', 42, 'Otter'], ['🐺', 56, 'Wolf'], ['🦅', 72, 'Eagle'], ['🐋', 90, 'Whale'], ['🦁', 110, 'Mountain Lion'], ['🐉', 130, 'Dragon'], ['🦄', MAXSTARS, 'Unicorn']];
  const RANKS = [[0, 'Trail Starter'], [150, 'Pathfinder'], [500, 'Hiker'], [1200, 'Climber'], [2500, 'Ridge Runner'], [5000, 'Peak Seeker'], [9000, 'Summit Star'], [15000, 'Sierra Legend']];
  const lvStars = (p, lv, n) => Object.entries(p.stars).filter(([k, v]) => k.endsWith(':' + lv) && v >= n).length;
  const BADGES = [
    ['first', '🥾', 'First Steps', 'Finish a round', p => tot(p, 'rounds') >= 1],
    ['perfect', '🌟', 'Triple Star', 'Earn 3 stars in one round', p => Object.values(p.stars).some(v => v === 3)],
    ['r10', '🎒', 'Packed and Ready', 'Finish 10 rounds', p => tot(p, 'rounds') >= 10],
    ['r50', '🏕️', 'Base Camp', 'Finish 50 rounds', p => tot(p, 'rounds') >= 50],
    ['c100', '💯', 'Hundred Club', 'Get 100 right on the first try', p => totals(p).right >= 100],
    ['c500', '🏔️', 'Five Hundred Club', 'Get 500 right on the first try', p => totals(p).right >= 500],
    ['s3', '🔥', 'Warming Up', 'Practice 3 days in a row', p => bestStreak(p) >= 3],
    ['s7', '☀️', 'Full Week', 'Practice 7 days in a row', p => bestStreak(p) >= 7],
    ['h1', '💪', 'Brave', 'Earn 2 stars on a Harder round', p => lvStars(p, 1, 2) >= 1],
    ['m1', '🚀', 'Fearless', 'Earn 2 stars on a Much Harder round', p => lvStars(p, 2, 2) >= 1],
    ['m5', '👑', 'Summit Crew', 'Earn 2 stars on 5 Much Harder skills', p => lvStars(p, 2, 2) >= 5],
    ['math', '🧮', 'Math Explorer', 'Earn a star in every math skill', p => MATH.every(k => skillStars(p, k) > 0)],
    ['ela', '📚', 'Word Explorer', 'Earn a star in every English skill', p => ELA.every(k => skillStars(p, k) > 0)],
    ['test', '📝', 'Test Ready', 'Finish a practice test', p => tot(p, 'tests') >= 1],
    ['fix', '🔧', 'Fixer', 'Fix 10 missed questions', p => tot(p, 'fixed') >= 10],
    ['write', '✏️', 'Author', 'Finish a writing task', p => Object.keys(p.wrote).length >= 1]
  ];

  /* ---------- Saving ----------
     Counts are kept separately for each device, so moving progress between devices adds up
     correctly and importing the same code twice changes nothing. */
  const KEY = 'sierra-stars-v1';
  const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  let db, saveOK = true, raw = null;
  try { raw = localStorage.getItem(KEY); db = JSON.parse(raw); } catch (e) { if (raw === null) saveOK = false; }
  if (!db || !db.players || typeof db.players !== 'object') {
    db = { device: rid(), active: null, players: {}, sound: true };
    if (raw) { db.damaged = true; try { localStorage.setItem(KEY + '-damaged-' + Date.now(), raw); } catch (e) { /* no room */ } raw = null; } /* set unreadable progress aside; never save over the only copy */
  }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); saveOK = true; } catch (e) { saveOK = false; } };
  const save = () => { persist(); queueFolder(); };
  const newPlayer = (name, av) => ({ id: rid(), name, av, dev: {}, stars: {}, badges: {}, days: [], wrote: {}, off: {}, seen: {}, missed: [], drafts: {}, vocab: [] });
  Object.values(db.players).forEach(p => { Object.entries(newPlayer(p.name, p.av)).forEach(([k, v]) => { if (p[k] == null) p[k] = v; }); }); /* players saved by an earlier version */
  const me = () => db.players[db.active];
  const mine = p => p.dev[db.device] || (p.dev[db.device] = { points: 0, rounds: 0, tests: 0, fixed: 0, stats: {} });
  const tot = (p, k) => Object.values(p.dev).reduce((a, d) => a + (d[k] || 0), 0);
  const stat = (p, key) => Object.values(p.dev).reduce((a, d) => { const s = d.stats[key] || [0, 0]; return [a[0] + s[0], a[1] + s[1]]; }, [0, 0]);
  const totals = p => Object.values(p.dev).reduce((a, d) => { Object.values(d.stats).forEach(s => { a.right += s[0]; a.all += s[1]; }); return a; }, { right: 0, all: 0 });
  const starSum = p => Object.values(p.stars).reduce((a, b) => a + b, 0);
  const skillStars = (p, k) => [0, 1, 2].reduce((a, l) => a + (p.stars[k + ':' + l] || 0), 0);
  const dayNum = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const today = () => dayNum(new Date());
  function streak(p) { const s = new Set(p.days); let d = today(), n = 0; if (!s.has(d)) d--; while (s.has(d)) { n++; d--; } return n; }
  function bestStreak(p) { const a = [...p.days].sort((x, y) => x - y); let b = 0, r = 0; a.forEach((d, i) => { r = i && d === a[i - 1] + 1 ? r + 1 : 1; b = Math.max(b, r); }); return b; }
  const rank = p => RANKS.filter(r => tot(p, 'points') >= r[0]).pop();
  function newBadges(p) { const got = BADGES.filter(b => !p.badges[b[0]] && b[4](p)); got.forEach(b => { p.badges[b[0]] = 1; }); return got; }
  const touchDay = p => { const d = today(); if (!p.days.includes(d)) p.days.push(d); };

  /* ---------- Moving progress to another device ---------- */
  const enc = o => { let s = ''; new TextEncoder().encode(JSON.stringify(o)).forEach(b => { s += String.fromCharCode(b); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const dec = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), x => x.charCodeAt(0))));
  const pack = p => enc({ v: 1, id: p.id, name: p.name, av: p.av, dev: p.dev, stars: p.stars, badges: p.badges, days: p.days, wrote: p.wrote, off: p.off });
  function unpack(text) { /* Treat the code as untrusted: keep only known fields with sane values. */
    const m = String(text).trim().match(/(?:#add=)?([A-Za-z0-9_-]{20,})$/); if (!m) return null;
    let o; try { o = dec(m[1]); } catch (e) { return null; }
    return o && o.v === 1 ? clean(o) : null;
  }
  function clean(o) {
    if (!/^[a-z0-9]{6,20}$/.test(o.id)) return null;
    const int = (x, max) => Math.max(0, Math.min(max, Math.floor(Number(x)) || 0)), okKey = k => /^[a-z]+:[012]$/.test(k) && Object.hasOwn(SKILLS, k.split(':')[0]);
    const p = newPlayer(String(o.name || 'Player').slice(0, 20), AVATARS.some(a => a[0] === o.av) ? o.av : '🐻'); p.id = o.id;
    Object.entries(o.dev || {}).slice(0, 50).forEach(([d, x]) => { if (!/^[a-z0-9]{6,20}$/.test(d) || !x) return; const t = p.dev[d] = { points: int(x.points, 1e7), rounds: int(x.rounds, 1e6), tests: int(x.tests, 1e6), fixed: int(x.fixed, 1e6), stats: {} }; Object.entries(x.stats || {}).forEach(([k, s]) => { if (okKey(k) && Array.isArray(s)) t.stats[k] = [int(s[0], 1e6), int(s[1], 1e6)]; }); });
    Object.entries(o.stars || {}).forEach(([k, v]) => { if (okKey(k)) p.stars[k] = int(v, 3); });
    BADGES.forEach(b => { if (o.badges && o.badges[b[0]]) p.badges[b[0]] = 1; });
    if (Array.isArray(o.days)) p.days = [...new Set(o.days.map(x => int(x, 1e5)))].slice(-800);
    ALLWRITE.forEach(w => { if (o.wrote && o.wrote[w.id]) p.wrote[w.id] = 1; });
    Object.values(SS.official.ids).flat().forEach(i => { if (o.off && o.off[i]) p.off[i] = 1; });
    return p;
  }
  function merge(p, made) {
    const q = db.players[p.id]; if (!q) { db.players[p.id] = p; return; }
    SS.backup.combine(q, p, made);
    Object.entries(p.dev).forEach(([d, x]) => { const y = q.dev[d]; if (!y) { q.dev[d] = x; return; } ['points', 'rounds', 'tests', 'fixed'].forEach(k => { y[k] = Math.max(y[k], x[k]); }); Object.entries(x.stats).forEach(([k, s]) => { const t = y.stats[k] || [0, 0]; if (s[1] > t[1]) y.stats[k] = s; }); });
    Object.entries(p.stars).forEach(([k, v]) => { q.stars[k] = Math.max(q.stars[k] || 0, v); });
    Object.assign(q.badges, p.badges); Object.assign(q.wrote, p.wrote); Object.assign(q.off, p.off); q.days = [...new Set([...q.days, ...p.days])];
  }

  /* ---------- Backups ---------- */
  const KEYS = 'sierra-stars-keys', copies = SS.backup.copies, ids = ALLWRITE.map(w => w.id);
  const getKeys = () => { try { return JSON.parse(localStorage.getItem(KEYS)) || {}; } catch (e) { return {}; } };
  const setKeys = k => { try { localStorage.setItem(KEYS, JSON.stringify(k)); return true; } catch (e) { return false; } };
  const makeBackup = () => SS.backup.make(db, getKeys(), new Date());
  function download(f, type) { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([f.text], { type })); a.href = u; a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }
  const played = () => Object.values(db.players).some(p => tot(p, 'points') || Object.keys(p.drafts).length);
  const ago = t => { const n = today() - dayNum(new Date(t)); return n <= 0 ? 'today' : n === 1 ? 'yesterday' : n + ' days ago'; };
  const backupDue = () => played() && (!db.backup || today() - dayNum(new Date(db.backup)) >= 7);
  const copyNow = async kind => { try { await copies.put(kind, JSON.stringify(db)); return true; } catch (e) { return false; } };
  function readBackup(text) { const b = SS.backup.parse(text); b.players = b.players.map(o => { const p = clean(o); return p && SS.backup.extra(o, p, SKILLS, ids); }).filter(Boolean); if (!b.players.length) throw new Error('There are no players in this backup.'); return b; }
  async function restore(b) { /* all or nothing: if it cannot be saved, put everything back */
    await copyNow('restore'); const before = JSON.stringify(db);
    try { b.players.forEach(p => merge(p, b.made)); if (!me()) db.active = db.players[b.active] ? b.active : b.players[0].id; delete db.damaged; if (b.made && !db.backup) db.backup = b.made; save(); } catch (e) { saveOK = false; }
    if (!saveOK) { db = JSON.parse(before); persist(); return 'This browser could not save the backup. Nothing was changed.'; }
    const k = getKeys(), all = { ...b.keys, ...k }; if (JSON.stringify(all) !== JSON.stringify(k)) setKeys(all);
    return 'Done. The backup was combined with the progress on this device.';
  }
  function offerRestore(text) {
    let b; try { b = readBackup(text); } catch (e) { $('#bmsg').textContent = e.message; return; }
    const d = $('#tip'), n = p => Object.values(p.drafts).length;
    d.innerHTML = `<h2>Restore this backup?</h2>${b.made ? `<p>Made on ${new Date(b.made).toLocaleString()}.</p>` : ''}<ul>${b.players.map(p => `<li><b>${esc(p.name)}</b>: ${starSum(p)} stars, ${c(tot(p, 'points'))} points, ${n(p)} ${n(p) === 1 ? 'piece' : 'pieces'} of writing, ${p.missed.length} in the Fix-it box, ${p.vocab.length} vocabulary ${p.vocab.length === 1 ? 'word' : 'words'}</li>`).join('')}</ul><p>It will be combined with what is here. Stars and points never go down. If a piece of writing is different, both versions are kept.</p><div class="acts"><button class="btn" id="yes">Restore</button><button class="link" data-close>Cancel</button></div>`;
    d.showModal(); $('#yes').onclick = async () => { $('#yes').disabled = true; const m = await restore(b); d.close(); redraw(); if ($('#bmsg')) { $('#bmsg').textContent = m; $('#bmsg').scrollIntoView({ block: 'center' }); } };
  }
  /* A folder the grown-up chose (Chrome and Edge on a computer or Chromebook). One file a day for each browser; old files are never deleted. */
  let folder = null, folderOK = false, folderTimer, folderBusy = false;
  const queueFolder = () => { if (folder && folderOK) { clearTimeout(folderTimer); folderTimer = setTimeout(writeFolder, 15000); } };
  async function writeFolder() {
    clearTimeout(folderTimer); folderTimer = 0; if (!folder || !played()) return false; if (folderBusy) { queueFolder(); return false; } folderBusy = true;
    try { const f = makeBackup(), h = await folder.getFileHandle(f.name.replace('backup', 'auto').replace('.json', `-${db.device.slice(0, 4)}.json`), { create: true }), w = await h.createWritable(); await w.write(f.text); await w.close(); folderOK = true; db.backup = Date.now(); persist(); return true; } catch (e) { folderOK = false; return false; } finally { folderBusy = false; }
  }
  async function startBackups() {
    try { if (raw && played()) { const id = 'day-' + today(); if (!await copies.get(id)) await copies.put('day', raw, id); } } catch (e) { /* this browser has no room or no support for copies */ }
    try { if (played() && navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) { /* optional */ }
    try { folder = await copies.read('folder') || null; folderOK = !!folder && await folder.queryPermission({ mode: 'readwrite' }) === 'granted'; if (folderOK) await writeFolder(); } catch (e) { folderOK = false; }
    if (['players', 'home', ''].includes(location.hash.slice(1)) && me() && !$('#tip').open && !$('#table').open && !$$('#kform input,#paste').some(x => x.value)) route(true);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && folderTimer) writeFolder(); });
  const backupHTML = () => `<section class="send" id="backup"><h2>Back up everything</h2><p>${db.backup ? `Last backup: <b>${ago(db.backup)}</b>.` : '<b>No backup yet.</b>'} A backup file holds every player, with stars, points, writing, vocabulary, the Fix-it box, and the dictionary keys. Keep it somewhere private, such as your Google Drive.</p>
      <div class="acts"><button class="btn" id="bsave">Save a backup file</button><button class="btn alt" id="bopen">Restore from a file</button><input type="file" id="bfile" accept=".json,application/json" hidden></div>
      ${window.showDirectoryPicker ? `<h3>Automatic backup to a folder</h3><p>${!folder ? 'Choose a folder once, and the app saves a backup there on each day it is used.' : folderOK ? `On. Saving to the folder <b>${esc(folder.name)}</b>.` : `<b>Paused.</b> The browser needs your permission to use the folder <b>${esc(folder.name)}</b> again.`}</p><div class="acts">${folder && !folderOK ? '<button class="btn" id="fallow">Allow and back up now</button>' : ''}<button class="${folder ? 'link' : 'btn alt'}" id="fpick">${folder ? 'Choose another folder' : 'Choose a folder'}</button>${folder ? '<button class="link" id="foff">Turn off</button>' : ''}</div>` : ''}
      <details><summary>Automatic copies on this device</summary><p>These help if something is deleted by mistake. They are erased if the browser's data is cleared, so save a backup file too.</p><div id="clist"></div></details><p id="bmsg" role="status"></p></section>`;
  const redraw = () => { top(); if (location.hash === '#players') screens.players(); }; /* the child may have moved on while something slow finished */
  function bindBackup() {
    const say = m => { const x = $('#bmsg'); if (x) x.textContent = m; }, again = m => { redraw(); say(m); };
    $('#bsave').onclick = () => { const f = makeBackup(); download(f, 'application/json'); db.backup = Date.now(); save(); again(`Saved as ${f.name} in your downloads. Check that it is there, then move it somewhere safe.`); };
    $('#bopen').onclick = () => $('#bfile').click();
    $('#bfile').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (f.size > 3e7) { say('This file is too big to be a Sierra Stars backup.'); return; } let t; try { t = await f.text(); } catch (x) { say('This file could not be read.'); return; } offerRestore(t); };
    const done = async ok => { again(ok ? 'Backup saved to the folder.' : 'The folder could not be used. Try another folder.'); };
    if ($('#fpick')) $('#fpick').onclick = async () => { let h; try { h = await window.showDirectoryPicker({ id: 'sierra-stars', mode: 'readwrite' }); } catch (e) { if (e.name !== 'AbortError') say('The folder could not be opened.'); return; } const old = [folder, folderOK]; folder = h; if (!await writeFolder()) { [folder, folderOK] = old; done(false); return; } try { await copies.note('folder', h); done(true); } catch (e) { again('Backup saved, but the browser will not remember this folder.'); } };
    if ($('#fallow')) $('#fallow').onclick = async () => { let ok = false; try { ok = await folder.requestPermission({ mode: 'readwrite' }) === 'granted' && await writeFolder(); } catch (e) { /* shown below */ } done(ok); };
    if ($('#foff')) $('#foff').onclick = async () => { try { await copies.note('folder', null); } catch (e) { say('This could not be turned off. Try again.'); return; } folder = null; folderOK = false; again('Automatic backup is off. The files already saved are still in the folder.'); };
    copies.all().then(a => { const l = $('#clist'); if (!l) return; l.innerHTML = a.length ? a.map(x => `<div class="offrow"><b>${new Date(x.made).toLocaleString()}</b><span>${{ day: 'Daily copy', restore: 'Before a restore', delete: 'Before a player was deleted' }[x.kind] || 'Copy'} <button class="link" data-copy="${esc(x.id)}">Restore</button></span></div>`).join('') : '<p>No copies yet. The first one is made the next time you open the app.</p>'; $$('[data-copy]', l).forEach(b => { b.onclick = async () => { try { const x = await copies.get(b.dataset.copy); offerRestore(JSON.stringify({ ...JSON.parse(x.text), made: x.made })); } catch (e) { say('This copy could not be read.'); } }; }); }).catch(() => { const l = $('#clist'); if (l) l.innerHTML = '<p>This browser does not allow automatic copies.</p>'; });
  }

  /* ---------- Dictionary keys ---------- */
  const keysHTML = () => { const k = getKeys(), end = x => x ? `Saved, ending in <b>${esc(x.slice(-4))}</b>` : 'Not set'; return `<section class="send" id="keys"><h2>Dictionary</h2><p>With a free Merriam-Webster key, your child can select a word, or tap 📖 at the top, to see what it means. The word is sent to Merriam-Webster over the internet.</p>
      <p>Elementary: ${end(k.e)}<br>Intermediate: ${end(k.i)}</p><form id="kform"><label for="k0">Elementary Dictionary key</label><input id="k0" autocomplete="off" autocapitalize="off" spellcheck="false"><label for="k1">Intermediate Dictionary key</label><input id="k1" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="acts"><button class="btn">Test and save</button>${k.e || k.i ? '<button type="button" class="link danger" id="koff">Remove the keys</button>' : ''}</div></form><p id="kmsg" role="status"></p></section>`; };
  function bindKeys() {
    const say = m => { const x = $('#kmsg'); if (x) x.textContent = m; }, again = m => { redraw(); say(m); };
    $('#kform').onsubmit = async e => { e.preventDefault(); const a = $('#k0').value.trim(), b = $('#k1').value.trim(); if (!a && !b) { say('Paste at least one key first.'); return; } if ([a, b].some(x => x && !SS.backup.okKey(x))) { say('That does not look like a key. Copy it again from dictionaryapi.com.'); return; }
      say('Testing with the word "habitat"…'); let got; try { got = await SS.tools.testKeys(a, b); } catch (x) { say(x.message === 'offline' ? 'The test needs the internet. Nothing was saved.' : 'Merriam-Webster is not answering right now. Nothing was saved. Try again later.'); return; }
      const n = Object.keys(got).length, want = [a, b].filter(Boolean).length; if (!n) { say('Merriam-Webster did not accept that. Nothing was saved. Check that each key is for the Elementary or Intermediate Dictionary.'); return; }
      if (!setKeys({ ...getKeys(), ...got })) { say('This browser is not letting the app save the keys.'); return; } again(`${n < want ? 'One key works and was saved. The other was not accepted.' : n === 2 ? 'Both keys work and are saved.' : 'The key works and is saved.'} Save a new backup file to include ${n === 1 ? 'it' : 'them'}.`); };
    if ($('#koff')) $('#koff').onclick = () => { if (confirm('Remove the dictionary keys from this device?')) { localStorage.removeItem(KEYS); again('The keys were removed.'); } };
  }

  /* ---------- Sound and speech ---------- */
  let ac;
  function chime(notes) { if (!db.sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .1; o.frequency.value = f; o.type = 'triangle'; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .26); }); } catch (e) { /* sound is optional */ } }
  const canSpeak = 'speechSynthesis' in window;
  let talkId = 0;
  function speak(text, done) {
    if (!canSpeak) return; const id = ++talkId; speechSynthesis.cancel();
    const bits = text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]*["”]?\s*/g) || [text]; let i = 0;
    const next = () => { if (id !== talkId) return; if (i >= bits.length) { if (done) done(); return; } const u = new SpeechSynthesisUtterance(bits[i++]); u.lang = 'en-US'; u.rate = .92; u.onend = next; u.onerror = () => { if (id === talkId && done) done(true); }; speechSynthesis.speak(u); }; next();
  }
  const hush = () => { talkId++; if (canSpeak) speechSynthesis.cancel(); };
  const plain = html => { const d = document.createElement('div'); d.innerHTML = html.replace(/<br>/g, '. ').replace(/<\/p>/g, '</p> '); return d.textContent.replace(/ × /g, ' times ').replace(/ ÷ /g, ' divided by ').replace(/ − /g, ' minus '); };

  /* ---------- Building rounds ---------- */
  function fresh(p, items) { /* least-seen first, random within ties */ return shuffle(items).sort((a, b) => (p.seen[a.id] || 0) - (p.seen[b.id] || 0)); }
  const tag = (q, skill, level, set) => Object.assign(q, { skill, level, set });
  function mathQs(skill, level, n) { const out = []; let ts = []; const had = new Set(); for (let tries = 0; out.length < n && tries < 200; tries++) { if (!ts.length) ts = shuffle(SS.mathGens[skill][level]); const q = ts.pop()(), k = q.q + (q.v || '') + JSON.stringify(q.rows || ''); if (had.has(k)) continue; had.add(k); out.push(tag(q, skill, level)); } return out; }
  function setQs(p, skill, level) {
    if (skill === 'task') { const t = SS.mathTasks[level]; const k = 'task' + level; const i = (p.seen[k] || 0) % t.length; p.seen[k] = i + 1; const s = t[i](); return s.qs.map(q => tag(q, skill, level, { title: s.title, text: s.text, v: s.v })); }
    const s = fresh(p, SS.ela.passages[skill][level])[0]; p.seen[s.id] = (p.seen[s.id] || 0) + 1;
    return SS.ela.passageQs(s).map(q => tag(q, skill, level, { title: s.title, text: s.text, listen: s.listen }));
  }
  function bankQs(p, skill, level, n) { const a = fresh(p, SS.ela.bankQs(skill, level)).slice(0, n); a.forEach(q => { p.seen[q.id] = (p.seen[q.id] || 0) + 1; }); return a.map(q => tag(q, skill, level)); }
  function questions(p, skill, level, n) { return SS.mathGens[skill] ? mathQs(skill, level, n) : SS.ela.bank[skill] ? bankQs(p, skill, level, n) : setQs(p, skill, level); }

  let round = null;
  function startRound(skill, level) { round = { kind: 'practice', skill, level, qs: questions(me(), skill, level, 8), i: 0, marks: [], pts: 0 }; planOfficial(round); save(); go('round'); }
  /* Now and then a Test Level round includes a card that opens a real sample question on the official site. */
  function planOfficial(r) { const p = me(), left = SS.official.ids[r.skill].filter(i => !p.off[i]); if (r.level !== 0 || !left.length || navigator.onLine === false || Math.random() > .5) return; r.official = pick(left); r.officialAt = r.qs[0].set ? r.qs.length : 4; }
  const offTag = '<p class="tag off">◆ Official example</p>';
  function officialCard() {
    const r = round, id = r.official; r.official = null; hush(); doodle.reset();
    app.innerHTML = `<main class="card narrow">${offTag}<h1>Try a real sample question</h1><p>This one was written by the people who make the state test. It opens on their website in a new tab, so you can see what the real test looks like.</p><p>Answer it there, then come back here.</p><div class="acts"><a class="btn" id="offgo" href="${SS.official.url(id)}" target="_blank" rel="noopener noreferrer">Open the official question</a><button class="link" id="offskip">Skip</button></div><div class="acts"><button class="btn alt" id="offdone" hidden>I tried it! +10 points</button></div><p class="fine">It does not change your stars for this round.</p></main>`;
    const next = () => { r.i < r.qs.length ? ask() : finish(); }; window.scrollTo(0, 0);
    $('#offgo').onclick = () => { $('#offdone').hidden = false; }; $('#offskip').onclick = next;
    $('#offdone').onclick = () => { triedOfficial(id); r.pts += 10; next(); };
  }
  function triedOfficial(id) { const p = me(); if (!p.off[id]) { p.off[id] = 1; mine(p).points += 10; touchDay(p); chime([523, 659, 784]); save(); top(); } }
  function startTest(sub) {
    const p = me(); const qs = sub === 'math' ? [...shuffle(MATH.filter(k => k !== 'task').flatMap(k => questions(p, k, 0, 2))), ...questions(p, 'task', 0)]
      : [...questions(p, 'story', 0), ...questions(p, 'info', 0), ...questions(p, 'listen', 0), ...shuffle(['vocab', 'grammar', 'edit'].flatMap(k => questions(p, k, 0, 3)))];
    round = { kind: 'test', sub, qs, i: 0, marks: [], pts: 0, replies: [] }; save(); go('round');
  }
  function startFix() { const p = me(); round = { kind: 'fix', qs: p.missed.slice(0, 8).map(q => JSON.parse(JSON.stringify(q))), i: 0, marks: [], pts: 0 }; go('round'); }

  /* ---------- Screens ---------- */
  const starRow = (n, big) => `<span class="stars${big ? ' big' : ''}" role="img" aria-label="${n} of 3 stars">${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}">★</i>`).join('')}</span>`;
  function scene(p) { /* the avatar climbs the ridge as stars are earned */
    const f = Math.min(1, starSum(p) / MAXSTARS), pts = [[470, 204], [650, 190], [545, 166], [725, 146], [655, 126], [825, 110], [765, 94], [890, 62], [905, 30]];
    const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), L = seg.reduce((a, b) => a + b); let d = f * L, i = 0; while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
    const t = Math.min(1, d / seg[i]), x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t, trail = pts.map(q => q.join(',')).join(' ');
    return `<svg class="scene" viewBox="0 -30 1000 270" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="Mountain trail. You have climbed ${Math.round(f * 100)} percent of the way to the top.">
      <circle cx="600" cy="74" r="34" fill="#ffd166"/><path d="M0 150L130 84l90 56 130-88 120 80 110-56 150 88 270-70v176H0z" fill="#8fb6cf"/>
      <path d="M0 208L190 168l140 10 140-50 120 10 140-64 70 10L905 30l95 74v136H0z" fill="#24577a"/><path d="M905 30l-42 22 16 2 12 14 16-10 18 12 8-16 20 3z" fill="#fff"/>
      <polyline points="${trail}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
      <path d="M905 30V4l22 8-22 8" fill="#f2711c" stroke="#f2711c" stroke-width="2"/><path d="M0 222q250-28 500-6t500-10v34H0z" fill="#1c7a55"/>
      <circle cx="${x}" cy="${y - 19}" r="21" fill="#fff"/><text x="${x}" y="${y - 10}" font-size="25" text-anchor="middle">${p.av}</text></svg>`;
  }
  function suggest(p) { for (let l = 0; l < 3; l++) { const a = Object.keys(SKILLS).filter(k => (p.stars[k + ':' + l] || 0) < 2); if (a.length) { a.sort((x, y) => stat(p, x + ':' + l)[1] - stat(p, y + ':' + l)[1]); const other = p.last && SKILLS[p.last][1] === 'math' ? 'ela' : 'math'; return [a.find(k => SKILLS[k][1] === other) || a[0], l]; } } return [pick(Object.keys(SKILLS)), 2]; }
  function table(p, keys, title) {
    return `<section class="track"><div class="thead"><h2>${title}</h2>${LEVELS.map((l, i) => `<span class="lv l${i}">${l[0]}<small>${l[1]} points each</small></span>`).join('')}</div>
      ${keys.map(k => `<div class="row"><button class="name" data-learn="${k}">${SKILLS[k][0]}<small>See a tip</small></button>${LEVELS.map((l, i) => `<button class="cell l${i}" data-play="${k}:${i}" aria-label="${SKILLS[k][0]}, ${l[0]}, ${p.stars[k + ':' + i] || 0} of 3 stars"><span class="mini">${l[0]}</span>${starRow(p.stars[k + ':' + i] || 0)}</button>`).join('')}</div>`).join('')}</section>`;
  }
  const damagedHTML = () => db.damaged ? '<p class="warn">The saved progress on this device could not be read. It was set aside, not erased. To get stars back, restore a backup file or an automatic copy on the <a href="#players">players page</a>.</p>' : '';
  const screens = {
    welcome() {
      app.innerHTML = `<main class="card narrow"><h1>Welcome to Sierra Stars</h1><p>Practice for the third grade state test, then climb past it. Every right answer earns points, and every good round earns stars.</p>${damagedHTML()}
        <form id="new"><label for="nm">What should we call you?</label><input id="nm" maxlength="20" autocomplete="off" required placeholder="A nickname is great">
        <fieldset><legend>Pick an animal</legend><div class="avs">${AVATARS.filter(a => !a[1]).map((a, i) => `<label class="av"><input type="radio" name="av" value="${a[0]}" ${i ? '' : 'checked'}><span aria-label="${a[2]}">${a[0]}</span></label>`).join('')}</div></fieldset>
        <button class="btn">Start climbing</button></form><p class="fine">Everything is saved only on this device. ${Object.keys(db.players).length ? '<a href="#players">Go back to players</a>' : 'Already playing somewhere else? <a href="#players">Bring your stars here</a>'}</p></main>`;
      $('#new').onsubmit = e => { e.preventDefault(); const n = $('#nm').value.trim(); if (!n) return; const p = newPlayer(n, $('input[name=av]:checked').value); db.players[p.id] = p; db.active = p.id; save(); go('home'); };
    },
    home() {
      const p = me(), [k, l] = suggest(p), nx = RANKS.find(r => r[0] > tot(p, 'points')), s = streak(p), tried = tot(p, 'rounds') > 0;
      app.innerHTML = `<main><section class="hero">${scene(p)}<div class="hi"><h1>${tried ? 'Welcome back' : 'Hello'}, ${esc(p.name)}!</h1><p><b>${rank(p)[1]}</b>${nx ? `. ${c(nx[0] - tot(p, 'points'))} points to ${nx[1]}` : ''}${s > 1 ? `. ${s} days in a row 🔥` : ''}</p>
        <button class="btn go" data-play="${k}:${l}">${tried ? 'Next up' : 'Start with'}: ${SKILLS[k][0]}<small>${LEVELS[l][0]}</small></button></div></section>
        ${saveOK ? '' : '<p class="warn">This browser is not letting the app save. Stars will be lost when you close the page. Turn off private browsing to keep them.</p>'}
        ${backupDue() ? `<p class="due"><a href="#players">Grown-ups: ${db.backup ? `the last backup was ${ago(db.backup)}` : 'there is no backup yet'}. Save one now.</a></p>` : ''}
        <div class="extras"><button data-test="math"><b>Math practice test</b><span>23 questions, no hints</span></button><button data-test="ela"><b>English practice test</b><span>About 25 questions, no hints</span></button>
        <button data-fix ${p.missed.length ? '' : 'disabled'}><b>Fix-it box</b><span>${p.missed.length ? `${p.missed.length} to try again` : 'Empty. Nice!'}</span></button><a href="#vocabulary"><b>Vocabulary</b><span>${p.vocab.length ? `${p.vocab.length} ${p.vocab.length === 1 ? 'word' : 'words'} collected` : 'Collect new words'}</span></a><a href="#writing"><b>Writing desk</b><span>${Object.keys(p.wrote).length} of ${ALLWRITE.length} finished</span></a><a href="#ways"><b>💡 Ways to solve</b><span>See 11 ways to do math</span></a><a href="#official"><b>◆ Official examples</b><span>See real sample questions</span></a></div>
        ${table(p, MATH, 'Math')}${table(p, ELA, 'English')}</main>`;
    },
    rewards() {
      const p = me(), st = starSum(p);
      app.innerHTML = `<main class="page"><h1>Rewards</h1><p>You have <b>${st} of ${MAXSTARS} stars</b> and <b>${c(tot(p, 'points'))} points</b>. Your rank is <b>${rank(p)[1]}</b>.</p>
        <h2>Animals</h2><p>Earn stars to unlock more. Tap one to use it.</p><div class="avs wide">${AVATARS.map(a => `<button class="av ${p.av === a[0] ? 'sel' : ''}" data-av="${a[0]}" ${st < a[1] ? 'disabled' : ''} aria-pressed="${p.av === a[0]}"><span aria-hidden="true">${a[0]}</span>${a[2]}<small>${st < a[1] ? `${a[1]} stars` : p.av === a[0] ? 'Yours now' : 'Unlocked'}</small></button>`).join('')}</div>
        <h2>Badges</h2><ul class="badges">${BADGES.map(b => `<li class="${p.badges[b[0]] ? 'got' : ''}"><span aria-hidden="true">${b[1]}</span><b>${b[2]}</b><small>${b[3]}${p.badges[b[0]] ? '. Earned!' : ''}</small></li>`).join('')}</ul></main>`;
    },
    players() {
      const p = me(), t = p && totals(p);
      app.innerHTML = `<main class="page"><h1>Players and progress</h1><div class="plist">${Object.values(db.players).map(x => `<button data-switch="${x.id}" class="${x.id === db.active ? 'sel' : ''}"><span aria-hidden="true">${x.av}</span><b>${esc(x.name)}</b><small>${starSum(x)} stars${x.id === db.active ? ', playing now' : ''}</small></button>`).join('')}<a href="#welcome"><b>Add a player</b></a></div>
      ${damagedHTML()}${p ? `<h2>How ${esc(p.name)} is doing</h2><p>${t.all ? `${c(t.right)} of ${c(t.all)} questions right on the first try (${Math.round(100 * t.right / t.all)}%), in ${c(tot(p, 'rounds'))} rounds and ${tot(p, 'tests')} practice tests.` : 'No questions answered yet.'}</p>
        ${t.all ? `<div class="scroll"><table class="report"><tr><th>Skill</th>${LEVELS.map(l => `<th>${l[0]}</th>`).join('')}</tr>${Object.keys(SKILLS).map(k => `<tr><th>${SKILLS[k][0]}</th>${[0, 1, 2].map(l => { const s = stat(p, k + ':' + l), v = s[1] ? Math.round(100 * s[0] / s[1]) : null; return `<td class="${v === null ? '' : v >= 80 ? 'hi' : v >= 60 ? 'mid' : 'lo'}">${v === null ? '–' : `${v}%<small>${s[0]} of ${s[1]}</small>`}</td>`; }).join('')}</tr>`).join('')}</table></div>` : ''}
        <h2>Play on another device</h2><p>Copy this link and open it on the other device. Stars and points from both places are combined. The link does not include writing, vocabulary, the Fix-it box, or dictionary keys. To move everything, use a backup file.</p>
        <div class="copy"><input id="code" readonly aria-label="Transfer link" value="${esc(location.href.split('#')[0] + '#add=' + pack(p))}"><button class="btn" id="copy">Copy link</button></div><p class="fine">The link contains this player's nickname and scores, so share it only with yourself.</p>` : ''}
        <h2>Bring stars to this device</h2><div class="copy"><input id="paste" aria-label="Paste a transfer link" placeholder="Paste the link here"><button class="btn" id="bring">Add</button></div><p id="msg" role="status"></p>
        ${backupHTML()}${keysHTML()}
        <h2>Settings</h2><label class="check"><input type="checkbox" id="snd" ${db.sound ? 'checked' : ''}> Play sounds</label>${p ? `<button class="link danger" id="del">Delete ${esc(p.name)} from this device</button>` : ''}</main>`;
      if (p) { $('#copy').onclick = async () => { const i = $('#code'); try { await navigator.clipboard.writeText(i.value); } catch (e) { i.select(); document.execCommand('copy'); } $('#copy').textContent = 'Copied'; };
        $('#del').onclick = async () => { const kept = await copyNow('delete'); if (confirm(`Delete ${p.name} and all of their stars from this device? ${kept ? 'You can get them back from "Automatic copies on this device" until newer copies replace this one.' : 'This cannot be undone.'}`)) { delete db.players[p.id]; db.active = Object.keys(db.players)[0] || null; save(); go(db.active ? 'players' : 'welcome'); } }; }
      bindBackup(); bindKeys();
      $('#bring').onclick = () => bring($('#paste').value);
      $('#snd').onchange = e => { db.sound = e.target.checked; save(); };
    },
    writing() {
      const p = me();
      app.innerHTML = `<main class="page"><h1>Writing desk</h1><p>The real test asks you to write too. Pick a prompt, write, then check your own work. It is a good idea to read it to a grown-up.</p><h2>Full writing tasks <small>like the real test, up to 130 points each</small></h2><p>Read two sources, answer three questions, and then write a full piece. On the real test you get one of these. It could be any kind.</p>${SS.ptasks.map(t => `<button class="prompt" data-pt="${t.id}"><b>${t.kind}: ${t.name}${p.wrote[t.id] ? ' ✓' : p.drafts[t.id] ? ' (started)' : ''}</b>${t.blurb}</button>`).join('')}<h2>Short writing practice</h2><p>One prompt at a time. Open a kind to see its topics, or let the app pick one for you.</p>${SS.ela.writing.map((ws, l) => `<h2 class="t${l}">${LEVELS[l][0]} <small>${[30, 60, 120][l]} points each</small></h2><button class="btn pick" data-pick="${l}">Pick one for me</button>${[...new Set(ws.map(w => w.kind))].map(k => { const g = ws.filter(w => w.kind === k); return `<details class="kind" data-kind="${l}${k}" ${openKinds.has(l + k) ? 'open' : ''}><summary>${k} <small>${g.filter(w => p.wrote[w.id]).length} of ${g.length} finished</small></summary>${g.map(w => `<button class="prompt" data-write="${w.id}"><b>${w.name}${p.wrote[w.id] ? ' ✓' : p.drafts[w.id] ? ' (started)' : ''}</b>${w.prompt}</button>`).join('')}</details>`; }).join('')}`).join('')}${(p.older || []).length ? `<h2>Other versions</h2><p>A backup had a different version of this writing, so both were kept.</p>${p.older.map((x, i) => `<details class="kind"><summary>${ALLWRITE.find(w => w.id === x.id).name} <small>${x.made ? `backup from ${new Date(x.made).toLocaleDateString()}` : 'other version'}</small></summary><div class="ex mine">${esc(typeof x.draft === 'string' ? x.draft : [x.draft.essay, ...x.draft.short, x.draft.notes].filter(Boolean).join('\n\n'))}</div><button class="btn alt" data-older="${i}">Use this version</button></details>`).join('')}` : ''}</main>`;
      $$('[data-older]').forEach(b => { b.onclick = () => { const x = p.older[b.dataset.older], cur = p.drafts[x.id]; p.drafts[x.id] = x.draft; if (cur) p.older[b.dataset.older] = { id: x.id, made: 0, draft: cur }; else p.older.splice(b.dataset.older, 1); save(); go((SS.ptasks.some(t => t.id === x.id) ? 'pt-' : 'write-') + x.id); }; });
      $$('.kind[data-kind]').forEach(d => { d.ontoggle = () => openKinds[d.open ? 'add' : 'delete'](d.dataset.kind); });
      $$('[data-pick]').forEach(b => { b.onclick = () => { const ws = SS.ela.writing[b.dataset.pick], left = ws.filter(w => !p.wrote[w.id]), from = left.length ? left : ws; go('write-' + from[Math.floor(Math.random() * from.length)].id); }; });
    },
    vocabulary() {
      const p = me(), k = getKeys(), list = [...p.vocab].sort(vsort === 'az' ? (a, b) => a.w.localeCompare(b.w) : (a, b) => b.at - a.at || a.w.localeCompare(b.w));
      const mark = x => { const i = x.s.toLowerCase().replace(/’/g, "'").indexOf(x.w); return i < 0 ? esc(x.s) : `${esc(x.s.slice(0, i))}<b>${esc(x.s.slice(i, i + x.w.length))}</b>${esc(x.s.slice(i + x.w.length))}`; };
      app.innerHTML = `<main class="page"><h1>Vocabulary</h1>${list.length ? `<p>You have collected <b>${list.length} ${list.length === 1 ? 'word' : 'words'}</b>. Can you say what each one means before you open it?</p><div class="acts sort" role="group" aria-label="Sort the words"><button class="btn ${vsort === 'new' ? '' : 'alt'}" data-sort="new" aria-pressed="${vsort === 'new'}">Newest first</button><button class="btn ${vsort === 'az' ? '' : 'alt'}" data-sort="az" aria-pressed="${vsort === 'az'}">A to Z</button></div>` : `<p>No words yet. ${k.e || k.i ? 'When you meet a new word, double-click it, or press and hold it. Then tap <b>Add to vocabulary</b>.' : 'A grown-up needs to set up the dictionary first, on the <a href="#players">players page</a>.'}</p>`}
        ${list.map(x => `<details class="kind wayrow vword" data-w="${esc(x.w)}"><summary>${esc(x.w)} <small>${x.at ? new Date(x.at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : ''}</small></summary>${x.s ? `<p class="vfrom">You found it here: ${mark(x)}</p>` : ''}<div class="vdef dout" aria-live="polite"></div><button class="link danger" data-drop>Remove this word</button></details>`).join('')}</main>`;
      $$('[data-sort]').forEach(b => { b.onclick = () => { vsort = b.dataset.sort; screens.vocabulary(); $(`[data-sort=${vsort}]`).focus(); }; });
      $$('.vword').forEach(d => { const w = d.dataset.w, out = $('.vdef', d); let state = '';
        d.ontoggle = async () => { if (!d.open || state) return; if (!k.e && !k.i) { out.innerHTML = '<p>A grown-up needs to set up the dictionary to show what it means.</p>'; return; } state = 'busy'; out.innerHTML = '<p>Looking it up…</p>'; const r = await dict.render(w); out.innerHTML = r.html; state = r.ok ? 'done' : ''; };
        d.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('say' in b.dataset) speak(w); else if (b.dataset.find) dict.show(b.dataset.find.toLowerCase()); else if ('drop' in b.dataset && confirm(`Remove "${w}" from your vocabulary?`)) { p.vocab = p.vocab.filter(x => x.w !== w); save(); screens.vocabulary(); } }; });
    },
    official() {
      const p = me(), list = keys => keys.map(k => `<div class="offrow"><b>${SKILLS[k][0]}</b><span>${SS.official.ids[k].map((id, i) => `<a href="${SS.official.url(id)}" target="_blank" rel="noopener noreferrer" data-off="${id}" aria-label="${SKILLS[k][0]}, official example ${i + 1}${p.off[id] ? ', tried' : ''}">◆ ${i + 1}${p.off[id] ? ' ✓' : ''}</a>`).join('')}</span></div>`).join('');
      app.innerHTML = `<main class="page"><h1>Official examples</h1>${offTag}<p>These are real sample questions from the makers of the state test. Each one opens on their website in a new tab. You earn 10 points the first time you open each one.</p><p>You will also see this ◆ label now and then during Test Level rounds.</p><h2>Math</h2>${list(MATH)}<h2>English</h2>${list(ELA)}<p class="fine">The questions belong to Smarter Balanced and stay on its website, which has its own privacy policy and uses its own visitor tracking. Sierra Stars is not connected with Smarter Balanced.</p></main>`;
      $$('[data-off]').forEach(a => { a.onclick = () => { triedOfficial(a.dataset.off); if (!a.textContent.includes('✓')) a.textContent += ' ✓'; }; });
    },
    ways() {
      const p = me(), last = {}, likes = p.likes || {}, fav = Object.keys(SS.WAYS).filter(k => likes[k]).sort((a, b) => likes[b] - likes[a])[0];
      app.innerHTML = `<main class="page"><h1>Ways to solve</h1><p>Good problem solvers know more than one way. If you get stuck, try a different one. You can also use a second way to check your answer.</p>${fav ? `<p>You pick <b>${SS.WAYS[fav][0]}</b> most often. Which one could you try next?</p>` : ''}
        ${Object.entries(SS.WAYS).map(([k, w]) => `<details class="kind wayrow" data-way="${k}"><summary>${w[0]}</summary><p>${w[1]}</p><div class="wayex"></div><div class="acts"><button type="button" class="btn alt">Another example</button></div></details>`).join('')}</main>`;
      $$('.wayrow').forEach(d => {
        const k = d.dataset.way;
        const draw = () => { const { x, w } = SS.wayExample(k, last[k]); last[k] = x; $('.wayex', d).innerHTML = `<div class="exq"><b>${x.q}</b>${x.v || ''}</div><ol class="steps">${w.steps.map(s => `<li>${s}</li>`).join('')}</ol><p class="exa"><b>Answer:</b> ${show(x, x.a)}</p>`; };
        d.ontoggle = () => { if (d.open && !last[k]) draw(); };
        $('.btn', d).onclick = draw;
      });
    },
    round: () => round ? ask() : go('home')
  };
  const openKinds = new Set(); let vsort = 'new';
  /* The "show me one like this" drawer: a different problem, solved one step at a time. It never changes points or stars. */
  const helpHTML = label => `<details class="help"><summary>💡 ${label}</summary><div class="helpin"></div></details>`;
  function bindHelp(q, intro) {
    const d = $('.help'); if (!d) return; let x = null, n = 1, ways = [], wi = 0, seen = new Set(), liked = null; const box = $('.helpin', d);
    if (!SS.example(q)) { d.remove(); return; }
    const answer = () => x.answer !== undefined ? x.answer : show(x, x.a);
    const fresh = () => { x = SS.example(q, x); ways = SS.waysOf(x); wi = 0; seen = new Set([0]); liked = null; x.list = ways[0].steps; n = 1; draw(); };
    function draw(focus) {
      const all = n >= x.list.length, a = answer(), choices = x.t === 'mc' || x.t === 'multi' ? `<p class="fine">Choices: ${x.opts.join(' &nbsp;•&nbsp; ')}</p>` : '';
      box.innerHTML = `<p class="fine">${intro}</p><div class="exq">${x.answer !== undefined && x.v && !x.v.startsWith('<svg') ? `<p>${x.v}</p><b>${x.q}</b>` : `<b>${x.q}</b>${x.v || ''}`}${choices}</div>${ways.length > 1 ? `<div class="way"><b>Way ${wi + 1} of ${ways.length}: ${ways[wi].title}</b>${ways[wi].title === SS.WAYS[ways[wi].key][0] ? `<p class="fine">${SS.WAYS[ways[wi].key][1]}</p>` : ''}</div>` : ''}<ol class="steps">${x.list.slice(0, n).map(s => `<li>${s}</li>`).join('')}</ol>${all && a ? `<p class="exa"><b>Answer:</b> ${a}</p>` : ''}${all && ways.length > 1 && seen.size === ways.length ? `<div class="easy"><b>${liked === null ? 'Which way was easier for you?' : `You chose "${ways[liked].title}." Good to know! Try it on yours.`}</b>${liked === null ? `<p class="fine">There is no wrong answer.</p><div class="acts">${ways.map((w, i) => `<button type="button" class="link" data-like="${i}">${w.title}</button>`).join('')}</div>` : ''}</div>` : ''}${all ? `<p>${ways.length > 1 && seen.size < ways.length ? 'There is more than one way to solve this. Want to see another?' : 'Now try yours. You can do this!'}</p>` : ''}
        <div class="acts">${all ? '' : `<button type="button" class="btn" data-h="next">Next step</button><button type="button" class="link" data-h="all">Show all steps</button>`}${ways.length > 1 ? `<button type="button" class="${all && seen.size < ways.length ? 'btn' : all ? 'btn alt' : 'link'}" data-h="way">${seen.size < ways.length ? 'Show me another way' : 'See the ways again'}</button>` : ''}<button type="button" class="${all ? 'btn alt' : 'link'}" data-h="new">Another example</button>${canSpeak ? '<button type="button" class="link" data-h="say">🔊 Read it to me</button>' : ''}</div>`;
      if (focus) { const l = $('.steps li:last-child', box); l.tabIndex = -1; l.focus({ preventScroll: true }); $('.acts', box).scrollIntoView({ block: 'nearest' }); }
    }
    box.onclick = e => { const k = e.target.closest('[data-like]'); if (k) { liked = +k.dataset.like; const p = me(), key = ways[liked].key; p.likes = p.likes || {}; p.likes[key] = (p.likes[key] || 0) + 1; save(); draw(); return; } const b = e.target.closest('[data-h]'); if (!b) return; const h = b.dataset.h; if (h === 'say') { speak(plain((x.v && !/^<(svg|table)/.test(x.v) ? x.v + '. ' : '') + x.q + '. ' + x.list.slice(0, n).join(' '))); return; } hush(); if (h === 'way') { wi = (wi + 1) % ways.length; seen.add(wi); x.list = ways[wi].steps; n = 1; draw(); $('.way', box).scrollIntoView({ block: 'nearest' }); return; } if (h === 'new') { fresh(); $('.steps', box).scrollIntoView({ block: 'nearest' }); return; } n = h === 'all' ? x.list.length : n + 1; draw(true); };
    d.ontoggle = () => { if (d.open && !x) fresh(); if (!d.open) hush(); };
  }
  function canShareFile() { try { return !!(navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.txt', { type: 'text/plain' })] })); } catch (e) { return false; } }
  const sendHTML = () => `<section class="send"><h2>Send for assessment</h2><p>Get feedback on this writing with help from a grown-up and an AI chat. This makes a file with the task, the writing, and grading instructions for the AI.</p>
      <div class="acts"><button class="btn" id="send">${canShareFile() ? 'Send the file' : 'Save the file and open an email'}</button><button class="link" id="dl">Only save the file</button><button class="link" id="cp">Copy it as text</button></div><p id="smsg" role="status"></p>
      <details><summary>Instructions for grown-ups</summary><ol><li>${canShareFile() ? 'Press <b>Send the file</b> and choose Mail, Messages, or another app. The file is attached for you.' : 'Press the button. The file is saved to your Downloads folder and a new email opens. <b>Attach the file yourself</b>, because a web page is not allowed to do that part.'}</li><li>Send it to the person who uses an AI chat. That can be you.</li><li>That person opens a new chat, attaches the file, and types: <b>Please follow the instructions in this file.</b></li><li>Read the answer first. Part 1 is for you, with scores out of 10. Part 2 is written for your child.</li></ol>
      <p><b>Which AI?</b> Tested with Claude Sonnet 5.6 and Claude Haiku 5.5. ChatGPT and others have not been tested yet, but the steps are the same.</p><p><b>Privacy:</b> the file does not include the player's nickname. Check the writing for real names or addresses before you send it. The email service and the AI company will receive what you send. The app itself sends nothing.</p><p>AI feedback can be wrong. It is a rough guide, not an official score.</p></details></section>`;
  function bindSend(make) {
    const keep = f => download(f, 'text/plain;charset=utf-8');
    const mail = f => { location.href = 'mailto:?subject=' + encodeURIComponent('Writing to assess') + '&body=' + encodeURIComponent(`Please attach the file "${f.name}" from the Downloads folder.\n\nTo assess it: open an AI chat, attach the file, and type "Please follow the instructions in this file."`); };
    $('#send').onclick = async () => { const f = make(); if (!f) return;
      if (canShareFile()) { try { await navigator.share({ files: [new File([f.text], f.name, { type: 'text/plain' })], title: 'Writing to assess' }); $('#smsg').textContent = 'Done. The steps for the next part are in the instructions below.'; return; } catch (e) { if (e.name === 'AbortError') { $('#smsg').textContent = 'Not sent. You can try again any time.'; return; } } }
      keep(f); mail(f); $('#smsg').textContent = `Saved as ${f.name}. Attach it to the email before you send it.`; };
    $('#dl').onclick = () => { const f = make(); if (f) { keep(f); $('#smsg').textContent = `Saved as ${f.name} in your downloads.`; } };
    $('#cp').onclick = async () => { const f = make(); if (!f) return; try { await navigator.clipboard.writeText(f.text); $('#smsg').textContent = 'Copied. Paste it into an AI chat or an email.'; } catch (e) { $('#smsg').textContent = 'Copying is blocked here. Save the file instead.'; } };
  }
  function writeOne(id) {
    const p = me(), l = SS.ela.writing.findIndex(a => a.some(w => w.id === id)), w = SS.ela.writing[l].find(x => x.id === id);
    app.innerHTML = `<main class="page"><p class="tag l${l}">${w.kind}, ${LEVELS[l][0]}</p><h1>${w.name}</h1><p class="big">${w.prompt}</p>${(w.src || []).map(id => SS.ela.passages.info.flat().find(x => x.id === id)).map(s => `<details class="kind"><summary>Read "${s.title}"</summary><div class="reading">${s.text}</div></details>`).join('')}${helpHTML('Show me how a writer builds one')}<textarea id="tx" aria-label="Your writing" rows="14" placeholder="Start writing here">${esc(p.drafts[id] || '')}</textarea><p id="wc" class="fine"></p>
      <h2>Check your work</h2>${w.checks.map(x => `<label class="check"><input type="checkbox"> ${x}</label>`).join('')}<div class="acts"><button class="btn" id="fin">I am finished</button><a href="#writing" class="link">Save and go back</a></div><p id="msg" role="status"></p>${sendHTML()}</main>`;
    const tx = $('#tx'), n = () => (tx.value.trim().match(/\S+/g) || []).length, up = () => { $('#wc').textContent = `${n()} words. Try for at least ${w.min}. Your writing saves by itself.`; };
    up(); tx.oninput = () => { p.drafts[id] = tx.value; save(); up(); };
    bindHelp({ write: w.kind }, 'This writer has a <b>different</b> topic. Watch how the piece is built. Then use your own ideas for yours.');
    bindSend(() => { if (n() < 10) { $('#smsg').textContent = 'Write a little more first, so there is something to give feedback on.'; return null; } return { name: SS.assess.name(w, new Date()), text: SS.assess.file(w, l, tx.value) }; });
    $('#fin').onclick = () => { if (n() < w.min) { $('#msg').textContent = `You need ${w.min - n()} more words. Could you add a detail or an example?`; return; } if ($$('.check input').some(b => !b.checked)) { $('#msg').textContent = 'Read your writing again and check every box when it is true.'; return; }
      const first = !p.wrote[id]; p.wrote[id] = 1; const pts = first ? [30, 60, 120][l] : 0; mine(p).points += pts; touchDay(p); const b = newBadges(p); save(); chime([523, 659, 784]); top();
      $('#msg').innerHTML = `<b>${first ? `You earned ${pts} points!` : 'Saved!'}</b> ${b.map(x => `New badge: ${x[1]} ${x[2]}.`).join(' ')} Now read it aloud to someone.`; };
  }

  /* ---------- Full writing task: sources, notes, Part 1 questions, Part 2 writing, then results ---------- */
  function fullTask(id) {
    const p = me(), t = SS.ptasks.find(x => x.id === id), blank = () => ({ part: 1, notes: '', match: t.match.map(() => [false, false]), short: ['', ''], essay: '' }), d = p.drafts[id] || blank();
    const words = s => (s.trim().match(/\S+/g) || []).length, put = () => { p.drafts[id] = d; save(); };
    const matchRight = () => t.match.filter((m, i) => m[1] === d.match[i][0] && m[2] === d.match[i][1]).length;
    const sources = `<aside class="passage sources"><div class="tabs" role="tablist">${['Source #1', 'Source #2', 'Notes'].map((x, i) => `<button role="tab" id="tab${i}" aria-controls="pane${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${x}</button>`).join('')}</div>${t.sources.map((s, i) => `<div role="tabpanel" id="pane${i}" aria-labelledby="tab${i}" ${i ? 'hidden' : ''}><p class="fine">${s.intro}</p><h2>${s.title}</h2>${s.text}</div>`).join('')}<div role="tabpanel" id="pane2" aria-labelledby="tab2" hidden><p class="fine">Write down facts you may want to use, and which source they came from.</p><textarea id="notes" rows="14" aria-label="Your notes">${esc(d.notes)}</textarea></div></aside>`;
    const part1 = `<section class="card"><p class="tag l0">${t.kind}, Part 1</p><h1>${t.name}</h1><h2>Your task</h2><p>${t.scene}</p><p>Read both sources with care. You can go back to them at any time, and you can take notes. Then answer the three questions. In Part 2, you will write ${/^[aeiou]/.test(t.piece) ? 'an' : 'a'} ${t.piece}.</p>
      <h2>Question 1</h2><p>Check the boxes to match each idea with the source or sources that support it. Some ideas may have more than one source.</p><table class="tf"><tr><td></td><th>Source #1</th><th>Source #2</th></tr>${t.match.map((m, i) => `<tr><th>${m[0]}</th>${[0, 1].map(j => `<td><label><input type="checkbox" data-m="${i}${j}" aria-label="Source #${j + 1}" ${d.match[i][j] ? 'checked' : ''}></label></td>`).join('')}</tr>`).join('')}</table>
      ${t.short.map((q, i) => `<h2>Question ${i + 2}</h2><p>${q.q}</p><textarea data-s="${i}" rows="6" aria-label="Answer to question ${i + 2}">${esc(d.short[i])}</textarea>`).join('')}
      <p class="fine">Take as long as you need. Your work saves by itself, so you can stop and come back.</p><div class="acts"><button class="btn" id="p2">Go to Part 2</button><a class="link" href="#writing">Save and go back</a></div><p id="pmsg" role="status"></p></section>`;
    const part2 = `<section class="card"><p class="tag l0">${t.kind}, Part 2</p><h1>${t.name}</h1><h2>Your assignment</h2><p>${t.assign}</p><h2>Remember</h2><p>A well-written ${t.piece}</p><ul>${t.remember.map(x => `<li>${x}</li>`).join('')}</ul><p>Plan first, then write, and then read it again and fix it. Your ${t.piece} should be several paragraphs long. You can still use the sources and your notes.</p>
      ${helpHTML('Show me how a writer builds one')}<textarea id="essay" rows="20" spellcheck="true" aria-label="Your ${t.piece}" placeholder="Start writing here">${esc(d.essay)}</textarea><p id="wc" class="fine"></p><div class="acts"><button class="btn" id="fin">I am finished</button><a class="link" href="#writing">Save and go back</a></div><p id="pmsg" role="status"></p></section>`;
    if (d.part === 3) { results(); return; }
    app.innerHTML = `<main class="round split task">${sources}${d.part === 1 ? part1 : part2}</main>`;
    const tabs = $$('[role=tab]'), openTab = i => tabs.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; $('#pane' + j).hidden = i !== j; });
    tabs.forEach((b, i) => { b.onclick = () => { openTab(i); $('.sources').scrollTop = 0; }; b.onkeydown = e => { const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? 2 : 0; if (k) { openTab((i + k) % 3); tabs[(i + k) % 3].focus(); } }; });
    $('#notes').oninput = e => { d.notes = e.target.value; put(); };
    if (d.part === 1) {
      $$('[data-m]').forEach(x => { x.onchange = () => { d.match[x.dataset.m[0]][x.dataset.m[1]] = x.checked; put(); }; });
      $$('[data-s]').forEach(x => { x.oninput = () => { d.short[x.dataset.s] = x.value; put(); $('#pmsg').textContent = ''; }; });
      $('#p2').onclick = () => { if (d.match.some(m => !m[0] && !m[1])) { $('#pmsg').textContent = 'In question 1, check at least one source for every idea.'; return; } if (d.short.some(s => words(s) < 5)) { $('#pmsg').textContent = 'Answer questions 2 and 3 in full sentences first.'; return; } if (!confirm('Go to Part 2? You will not be able to change your Part 1 answers.')) return; d.part = 2; touchDay(p); put(); fullTask(id); window.scrollTo(0, 0); };
      return;
    }
    bindHelp({ write: t.kind }, 'This writer has a <b>different</b> topic. Watch how the piece is built. Then use your own ideas and the sources for yours.');
    const es = $('#essay'), up = () => { $('#wc').textContent = `${words(es.value)} words. Your writing saves by itself.`; };
    up(); es.oninput = () => { d.essay = es.value; put(); up(); $('#pmsg').textContent = ''; };
    $('#fin').onclick = () => {
      if (words(d.essay) < t.min) { $('#pmsg').textContent = `This task needs several paragraphs. Write at least ${t.min - words(d.essay)} more words. Could you add a detail from a source?`; return; }
      if (!confirm('Are you finished? Read it one more time before you say yes.')) return;
      d.part = 3; const first = !p.wrote[id], pts = first ? matchRight() * 10 + 100 : 0; p.wrote[id] = 1; mine(p).points += pts; touchDay(p); const b = newBadges(p); put(); top(); chime([523, 659, 784]); results(pts, b); window.scrollTo(0, 0);
    };
    function results(pts, b) {
      app.innerHTML = `<main class="page"><p class="tag l0">${t.kind}: ${t.name}</p><h1>You finished the whole task!</h1>${pts ? `<p class="pts">+${pts} points</p>` : ''}<ul class="won">${(b || []).map(x => `<li><span aria-hidden="true">${x[1]}</span> New badge: <b>${x[2]}</b></li>`).join('')}</ul>
        <h2>Question 1: ${matchRight()} of ${t.match.length} right</h2><div class="scroll"><table class="report"><tr><th>Idea</th><th>You chose</th><th>Answer</th></tr>${t.match.map((m, i) => { const say = a => ['Source #1', 'Source #2'].filter((_, j) => a[j]).join(' and '); return `<tr><th>${m[0]}</th><td class="${m[1] === d.match[i][0] && m[2] === d.match[i][1] ? 'hi' : 'lo'}">${say(d.match[i])}</td><td>${say(m.slice(1))}</td></tr>`; }).join('')}</table></div><p>${t.matchWhy}</p>
        ${t.short.map((q, i) => `<h2>Question ${i + 2}</h2><p>${q.q}</p><div class="ex mine">${esc(d.short[i])}</div><p><b>A good answer could include:</b></p><ul>${q.key.map(k => `<li>${k}</li>`).join('')}</ul>`).join('')}
        <h2>Your ${t.piece}</h2><div class="ex mine">${esc(d.essay)}</div>${sendHTML()}
        <div class="acts"><a class="btn" href="#writing">Back to the Writing desk</a><button class="link" id="again">Edit my ${t.piece}</button><button class="link danger" id="fresh">Start this task over</button></div></main>`;
      bindSend(() => ({ name: SS.assess.name(t, new Date()), text: SS.assess.file(t, 0, d.essay, { short: d.short, matchRight: matchRight() }) }));
      $('#again').onclick = () => { d.part = 2; put(); fullTask(id); window.scrollTo(0, 0); };
      $('#fresh').onclick = () => { if (confirm('Erase your answers and writing for this task and start over?')) { delete p.drafts[id]; save(); fullTask(id); window.scrollTo(0, 0); } };
    }
  }

  /* ---------- Asking a question ---------- */
  function ask() {
    hush(); $$('.fall').forEach(x => x.remove()); const r = round, q = r.qs[r.i], test = r.kind === 'test'; r.tries = 0; r.done = false; dict.shut(); doodle.reset(); top();
    const s = q.set, showWords = s && (!s.listen || !canSpeak);
    const passage = s ? `<article class="passage" tabindex="0" aria-label="Passage"><h2>${s.title}</h2>${s.listen ? `<button class="btn play" id="play" ${canSpeak ? '' : 'hidden'}>▶ Play</button><p class="fine" id="lnote">${canSpeak ? 'Listen first. You can play it as many times as you like.' : 'This browser cannot read aloud, so ask someone to read this to you.'}</p>` : ''}<div id="words" ${showWords ? '' : 'hidden'}>${s.text}${s.v || ''}</div></article>` : '';
    let input;
    if (q.t === 'mc') input = `<div class="opts" role="radiogroup" aria-label="Choices">${q.opts.map((o, i) => `<label class="opt"><input type="radio" name="o" value="${i}"><span>${o}</span></label>`).join('')}</div>`;
    else if (q.t === 'two') input = q.parts.map((x, j) => `<div class="part"><h2>Part ${'AB'[j]}</h2>${j ? `<p class="prompt-text">${x.q}</p>` : ''}<div class="opts" role="radiogroup" aria-label="Part ${'AB'[j]} choices">${x.opts.map((o, i) => `<label class="opt"><input type="radio" name="g${j}" value="${i}"><span>${o}</span></label>`).join('')}</div></div>`).join('');
    else if (q.t === 'multi') input = `<div class="opts">${q.opts.map((o, i) => `<label class="opt"><input type="checkbox" name="o" value="${i}"><span>${o}</span></label>`).join('')}</div>`;
    else if (q.t === 'num') input = `<div class="nums"><input id="n" inputmode="numeric" autocomplete="off" aria-label="Your answer" maxlength="9">${q.unit ? `<span>${q.unit}</span>` : ''}</div>`;
    else if (q.t === 'frac') input = `<div class="fin"><input id="n" inputmode="numeric" autocomplete="off" aria-label="Top number" maxlength="4"><hr><input id="d" inputmode="numeric" autocomplete="off" aria-label="Bottom number" maxlength="4"></div>`;
    else input = `<table class="tf"><tr><td></td>${q.cols.map(x => `<th>${x}</th>`).join('')}</tr>${q.rows.map((x, i) => `<tr><th>${x}</th>${q.cols.map((y, j) => `<td><label><input type="radio" name="g${i}" value="${j}" aria-label="${y}"></label></td>`).join('')}</tr>`).join('')}</table>`;
    app.innerHTML = `<main class="round ${s ? 'split' : ''}"><div class="bar"><button class="link" id="quit">Leave</button><div class="prog" role="progressbar" aria-label="Question ${r.i + 1} of ${r.qs.length}" aria-valuemin="0" aria-valuemax="${r.qs.length}" aria-valuenow="${r.i}">${r.qs.map((_, i) => `<i class="${i < r.i ? (test ? 'done' : r.marks[i] === 1 ? 'ok' : r.marks[i] ? 'half' : 'no') : i === r.i ? 'now' : ''}"></i>`).join('')}</div><span>${r.i + 1} of ${r.qs.length}</span><button class="scrib" id="scrib"><span aria-hidden="true">✏️</span> Scribble</button></div>
      ${passage}<form class="q card" novalidate><p class="tag l${q.level}">${SKILLS[q.skill][0]}${test ? '' : ', ' + LEVELS[q.level][0]}</p><h1 class="prompt-text" tabindex="-1">${q.q}</h1>${canSpeak && !(s && !s.listen) ? '<button type="button" class="link say" id="say">🔊 Read it to me</button>' : ''}${q.v || ''}${input}<div id="fb" role="status"></div><div class="acts"><button class="btn" id="ok">${test ? 'Next' : 'Check'}</button></div>${test ? '' : helpHTML('Show me how to solve one like this')}</form></main>`;
    if (!test) bindHelp(q, 'This is a <b>different</b> problem. Using it does not take away any points.');
    window.scrollTo(0, 0); const f = $('form.q'); $('#scrib').onclick = () => { dict.shut(); doodle.open($('#scrib')); };
    f.onsubmit = e => { e.preventDefault(); r.done ? advance() : submit(q); };
    f.oninput = () => { if (!r.done) $$('.miss', f).forEach(x => x.classList.remove('miss')); };
    $('#quit').onclick = () => { if (r.i === 0 || confirm(test ? 'Leave the practice test? Your answers will not be saved.' : 'Leave this round? You keep your points, but the round will not earn stars.')) { round = null; hush(); go('home'); } };
    if ($('#say')) $('#say').onclick = () => speak(plain(q.q) + '. ' + (q.opts || q.rows || (q.parts || []).flatMap((x, j) => [...(j ? [x.q] : []), ...x.opts])).map(plain).join('. '));
    if ($('#play')) $('#play').onclick = () => { const b = $('#play'); if (b.dataset.on) { hush(); b.dataset.on = ''; b.textContent = '▶ Play again'; return; } b.dataset.on = 1; b.textContent = '■ Stop'; speak(plain(s.text), err => { if (!b.isConnected) return; b.dataset.on = ''; b.textContent = '▶ Play again'; if (err) { $('#words').hidden = false; $('#lnote').textContent = 'The voice is not working here, so you can read the words instead.'; } }); };
    const n = $('#n'); if (n && !s && matchMedia('(pointer:fine)').matches) n.focus(); else $('.prompt-text').focus({ preventScroll: true });
  }
  function read(q) { /* returns null when the answer is not complete */
    if (q.t === 'mc') { const x = $('input[name=o]:checked'); return x && +x.value; }
    if (q.t === 'multi') { const a = $$('input[name=o]:checked').map(x => +x.value); return a.length ? a : null; }
    const int = s => { s = $(s).value.replace(/[,\s$]/g, ''); return /^\d+$/.test(s) ? +s : null; };
    if (q.t === 'num') return int('#n');
    if (q.t === 'frac') { const a = [int('#n'), int('#d')]; return a[0] === null || !a[1] ? null : a; }
    const g = (q.rows || q.parts).map((_, i) => { const x = $(`input[name=g${i}]:checked`); return x ? +x.value : null; }); return g.includes(null) ? null : g;
  }
  const right = (q, a) => q.t === 'frac' ? a[0] * q.a[1] === a[1] * q.a[0] : JSON.stringify(a) === JSON.stringify(q.a);
  const show = (q, a) => q.t === 'mc' ? q.opts[a] : q.t === 'multi' ? a.map(i => q.opts[i]).join('; ') : q.t === 'frac' ? SS.fr(a[0], a[1]) : q.t === 'num' ? c(a) + (q.unit ? ' ' + q.unit : '') : q.t === 'two' ? q.parts.map((x, i) => `<b>Part ${'AB'[i]}:</b> ${x.opts[a[i]]}`).join('<br>') : q.rows.map((x, i) => `${x} <b>${q.cols[a[i]]}</b>`).join('<br>');
  function record(q, first) { const p = me(), k = q.skill + ':' + q.level, s = mine(p).stats, t = s[k] || (s[k] = [0, 0]); t[1]++; if (first) t[0]++; touchDay(p); }
  function keepMissed(q) { const p = me(), k = x => x.q + (x.v || '') + (x.set ? x.set.title : ''); const o = JSON.parse(JSON.stringify(q)); p.missed = p.missed.filter(x => k(x) !== k(o)); p.missed.push(o); if (p.missed.length > 40) p.missed.shift(); }
  function submit(q) {
    const r = round, p = me(), fb = $('#fb'), a = read(q);
    if (a === null) { fb.innerHTML = `<p class="note">${q.t === 'grid' ? 'Choose an answer in every row.' : q.t === 'two' ? 'Answer both parts.' : q.t === 'num' ? 'Type a whole number.' : q.t === 'frac' ? 'Type a top number and a bottom number.' : 'Choose an answer first.'}</p>`; return; }
    const ok = right(q, a);
    if (r.kind === 'test') { r.marks.push(ok ? 1 : 0); r.replies.push(a); r.i++; r.i < r.qs.length ? ask() : finishTest(); return; }
    r.tries++;
    if (!ok && r.tries === 1) { chime([330, 294]); $$('input:checked,#n,#d').forEach(x => (x.closest('.opt') || x).classList.add('miss')); fb.innerHTML = `<div class="hint"><b>Not yet. Here is a hint.</b><p>${q.hint}</p>${$('.help') && !$('.help').open ? '<button type="button" class="link" id="seeone">💡 Show me how to solve one like this</button>' : ''}</div>`; if ($('#seeone')) $('#seeone').onclick = () => { $('.help').open = true; $('#seeone').remove(); setTimeout(() => $('.help').scrollIntoView({ block: 'start', behavior: 'smooth' }), 60); }; $('#ok').textContent = 'Try again'; record(q, false); fb.scrollIntoView({ block: 'nearest' }); return; }
    if (r.tries === 1) record(q, true);
    const mark = ok ? (r.tries === 1 ? 1 : .5) : 0, pts = Math.round(LEVELS[q.level][1] * mark); r.marks.push(mark); r.pts += pts; mine(p).points += pts; r.done = true;
    if (r.kind === 'fix') { if (ok) { const i = p.missed.findIndex(x => x.q === q.q && (x.v || '') === (q.v || '')); if (i >= 0) p.missed.splice(i, 1); mine(p).fixed++; } } else if (mark < 1) keepMissed(q);
    save(); top();
    $$('form.q input').forEach(x => { x.disabled = true; });
    if (q.t === 'mc' || q.t === 'multi') $$('.opt').forEach((x, i) => { x.classList.remove('miss'); if ([].concat(q.a).includes(i)) x.classList.add('yes'); else if ($('input', x).checked) x.classList.add('miss'); });
    if (q.t === 'two') $$('.part').forEach((d, j) => $$('.opt', d).forEach((x, i) => { x.classList.remove('miss'); if (i === q.a[j]) x.classList.add('yes'); else if ($('input', x).checked) x.classList.add('miss'); }));
    chime(ok ? [523, 659, 784] : [330, 294]);
    fb.innerHTML = `<div class="${ok ? 'good' : 'hint'}"><b>${ok ? `${r.tries === 1 ? pick(['Yes!', 'You got it!', 'Exactly right!', 'Great thinking!']) : 'You worked it out!'} +${pts} points` : 'Here is how it works.'}</b>${ok ? '' : `<p>Answer: ${show(q, q.a)}</p>`}<p>${q.why}</p></div>`;
    if (q.set && q.set.listen && r.i === r.qs.length - 1) $('#words').hidden = false;
    $('#ok').textContent = r.i + 1 < r.qs.length ? 'Next question' : 'See my stars'; $('#ok').focus(); $('#ok').scrollIntoView({ block: 'nearest' });
  }
  function advance() { round.i++; if (round.official && round.i === round.officialAt) { officialCard(); return; } round.i < round.qs.length ? ask() : finish(); }
  function endHTML(b, before) { const p = me(), un = AVATARS.filter(a => a[1] > before && a[1] <= starSum(p)); return [...b.map(x => `<li><span aria-hidden="true">${x[1]}</span> New badge: <b>${x[2]}</b></li>`), ...un.map(a => `<li><span aria-hidden="true">${a[0]}</span> New animal: <b>${a[2]}</b></li>`)].join(''); }
  function finish() {
    hush(); doodle.reset(); const r = round, p = me(), score = r.marks.reduce((a, b) => a + b, 0) / r.marks.length, before = starSum(p), ones = r.marks.filter(x => x === 1).length; mine(p).rounds++;
    if (r.kind === 'fix') { const b = newBadges(p); save(); top(); const fixed = r.marks.filter(x => x).length; app.innerHTML = `<main class="card narrow end"><h1>You fixed ${fixed} of ${r.marks.length}!</h1><p>Going back to hard questions is how you get stronger.</p><p class="pts">+${r.pts} points</p><ul class="won">${endHTML(b, before)}</ul><div class="acts">${p.missed.length ? '<button class="btn" data-fix>Keep fixing</button>' : ''}<a class="link" href="#home">Back to the trail</a></div></main>`; round = null; return; }
    const st = score >= .9 ? 3 : score >= .8 ? 2 : score >= .6 ? 1 : 0, k = r.skill + ':' + r.level, best = p.stars[k] || 0; p.stars[k] = Math.max(best, st); p.last = r.skill;
    const b = newBadges(p); save(); top(); if (st) chime([523, 659, 784, 1047].slice(0, st + 1));
    const up = st >= 2 && r.level < 2, down = st === 0 && r.level > 0;
    app.innerHTML = `<main class="card narrow end">${starRow(st, true)}<h1>${['Good practice!', 'You earned a star!', 'Two stars. Strong work!', 'Three stars! Amazing!'][st]}</h1><p>${ones} of ${r.marks.length} right on the first try in ${SKILLS[r.skill][0]}, ${LEVELS[r.level][0]}.${st < best ? ' Your best is still saved.' : ''}</p>${r.pts ? `<p class="pts">+${r.pts} points</p>` : ''}
      <ul class="won">${endHTML(b, before)}</ul>${st < 3 ? `<p>${st === 0 ? 'Read the tip, then try again. ' : ''}${st < 2 ? 'Missed questions are waiting in your Fix-it box.' : 'Get almost every one right on the first try for three stars.'}</p>` : ''}
      <div class="acts">${up ? `<button class="btn" data-play="${r.skill}:${r.level + 1}">Climb to ${LEVELS[r.level + 1][0]}</button>` : down ? `<button class="btn" data-play="${r.skill}:${r.level - 1}">Practice ${LEVELS[r.level - 1][0]}</button>` : ''}<button class="btn ${up || down ? 'alt' : ''}" data-play="${k}">Play again</button>${st === 0 ? `<button class="link" data-learn="${r.skill}">See the tip</button>` : ''}<a class="link" href="#home">Back to the trail</a></div></main>`;
    if (st === 3 && !matchMedia('(prefers-reduced-motion:reduce)').matches) for (let i = 0; i < 26; i++) { const s = document.createElement('i'); s.className = 'fall'; s.textContent = '★'; s.style.cssText = `left:${Math.random() * 100}vw;animation-delay:${Math.random() * .8}s;font-size:${14 + Math.random() * 22}px`; s.onanimationend = () => s.remove(); document.body.append(s); }
    round = null;
  }
  function finishTest() {
    hush(); doodle.reset(); const r = round, p = me(), before = starSum(p), n = r.marks.filter(x => x).length, by = {}; r.pts = n * 10;
    r.qs.forEach((q, i) => { record(q, !!r.marks[i]); if (!r.marks[i]) keepMissed(q); const t = by[q.skill] || (by[q.skill] = [0, 0]); t[1]++; t[0] += r.marks[i]; });
    const d = mine(p); d.points += r.pts; d.tests++; const b = newBadges(p); save(); top(); chime([523, 659, 784]);
    const pct = Math.round(100 * n / r.qs.length), weak = Object.entries(by).filter(x => x[1][0] < x[1][1]).sort((a, z) => a[1][0] / a[1][1] - z[1][0] / z[1][1])[0], miss = r.qs.map((q, i) => [q, i]).filter(x => !r.marks[x[1]]);
    app.innerHTML = `<main class="page"><h1>You got ${n} of ${r.qs.length} right</h1><p>${pct >= 85 ? 'You are ready for more. Try the Harder rounds next.' : pct >= 60 ? 'Good work. A little practice on the skills below will help.' : 'Now you know what to practice. That is what this test is for.'} <b>+${r.pts} points</b></p><ul class="won">${endHTML(b, before)}</ul>
      <h2>Skill by skill</h2><table class="report">${Object.entries(by).map(([k, t]) => `<tr><th>${SKILLS[k][0]}</th><td class="${t[0] === t[1] ? 'hi' : t[0] / t[1] >= .5 ? 'mid' : 'lo'}">${t[0]} of ${t[1]}</td></tr>`).join('')}</table>
      <div class="acts">${weak ? `<button class="btn" data-play="${weak[0]}:0">Practice ${SKILLS[weak[0]][0]}</button>` : ''}<a class="link" href="#home">Back to the trail</a></div>
      ${miss.length ? `<h2>Look back at these</h2>${miss.map(([q, i]) => `<details class="back"><summary>${q.q.replace(/<br>/g, ' ')}</summary>${q.v || ''}<p>You said: ${show(q, r.replies[i])}</p><p>Answer: ${show(q, q.a)}</p><p>${q.why}</p></details>`).join('')}` : ''}
      <p class="fine">This is practice, not an official score. The real test changes its questions as you go and reports a scale score.</p></main>`;
    round = null; window.scrollTo(0, 0);
  }

  /* ---------- Header tools: off in practice tests, and no dictionary while a Word Power question is open ---------- */
  const testing = () => !!round && round.kind === 'test' && round.i < round.qs.length;
  const wordsOK = () => { const k = getKeys(), q = round && round.qs[round.i]; return !!(k.e || k.i) && !testing() && !(q && q.skill === 'vocab'); };
  const doodle = SS.doodle();
  const dict = SS.tools.dictionary({ keys: getKeys, allowed: wordsOK, speak: canSpeak ? speak : null,
    has: w => !!me() && me().vocab.some(x => x.w === w), add: (w, s) => { const p = me(); if (!p) return false; if (!p.vocab.some(x => x.w === w)) { p.vocab.push({ w, at: Date.now(), s: s || '' }); save(); if (!saveOK) { p.vocab.pop(); return false; } } return true; } });

  /* ---------- Shell ---------- */
  function top() { const p = me(); $('#top').innerHTML = `<a class="logo" href="#home">Sierra <span>★</span> Stars</a>${p ? `<nav><a href="#rewards" class="count" aria-label="${starSum(p)} stars, ${tot(p, 'points')} points. Open rewards"><b>★ ${starSum(p)}</b><b>${c(tot(p, 'points'))} <small>points</small></b></a>${testing() ? '' : `<button class="tool" data-tool="times" aria-label="Multiplication table" title="Multiplication table"><b aria-hidden="true">3×4</b></button>${wordsOK() ? '<button class="tool" data-tool="words" aria-label="Dictionary" title="Dictionary"><span aria-hidden="true">📖</span></button>' : ''}`}<a href="#players" class="who" aria-label="Players and progress"><span aria-hidden="true">${p.av}</span></a></nav>` : ''}`; }
  function go(v) { if (location.hash === '#' + v) route(); else location.hash = v; }
  function bring(text) { const p = unpack(text); if (!p) { const m = $('#msg'); if (m) m.textContent = 'That link does not look right. Copy the whole link and try again.'; return false; } if (!confirm(`Add ${p.name} (${starSum(p)} stars, ${c(tot(p, 'points'))} points) to this device?`)) return false; merge(p); db.active = p.id; save(); go('home'); return true; }
  function route(still) {
    hush(); dict.shut(); doodle.reset(); const h = location.hash.slice(1);
    if (h.startsWith('add=')) { const t = h; history.replaceState(null, '', '#players'); if (bring('#' + t)) return; }
    let v = location.hash.slice(1) || 'home'; if (v !== 'round') round = null;
    if (v.startsWith('write-') && me() && SS.ela.writing.flat().some(w => 'write-' + w.id === v)) { top(); writeOne(v.slice(6)); window.scrollTo(0, 0); return; }
    if (v.startsWith('pt-') && me() && SS.ptasks.some(t => 'pt-' + t.id === v)) { top(); fullTask(v.slice(3)); window.scrollTo(0, 0); return; }
    if (!Object.hasOwn(screens, v)) v = 'home'; if (!me() && v !== 'players') v = 'welcome';
    top(); screens[v](); if (v !== 'round' && still !== true) window.scrollTo(0, 0);
  }
  function learn(k) { const d = $('#tip'), p = me(), l = [0, 1, 2].find(i => (p.stars[k + ':' + i] || 0) < 2) ?? 2; d.innerHTML = `<h2>${SKILLS[k][0]}</h2><p>${SKILLS[k][2]}</p><div class="ex"><b>Example</b><p>${SKILLS[k][3]}</p></div><div class="acts"><button class="btn" data-play="${k}:${l}">Practice ${LEVELS[l][0]}</button><button class="link" data-close>Close</button></div>`; d.showModal(); }
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.tool === 'times') { hush(); dict.shut(); SS.tools.openTable($('#table')); return; } if (d.tool === 'words') { dict.open(b); return; }
    if (d.play) { $('#tip').close(); const [k, l] = d.play.split(':'); startRound(k, +l); }
    else if (d.learn) learn(d.learn); else if ('close' in d) $('#tip').close();
    else if (d.test) startTest(d.test); else if ('fix' in d) startFix();
    else if (d.av) { me().av = d.av; save(); route(); } else if (d.switch) { db.active = d.switch; save(); go('home'); }
    else if (d.write) go('write-' + d.write); else if (d.pt) go('pt-' + d.pt);
  });
  window.addEventListener('hashchange', () => route());
  route(); startBackups();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();

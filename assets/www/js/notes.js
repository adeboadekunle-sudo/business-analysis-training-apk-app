// Text size control and per-page notes (lessons, course units, project phases, skills and lectures).
(function(){
'use strict';
let A = null;
const SIZES = [0.85, 1, 1.15, 1.3, 1.5, 1.75];
const $ = (root, s) => root.querySelector(s);

// ---------- text size ----------
function scale(){ const v = +(A && A.S().textScale) || 1; return SIZES.includes(v) ? v : 1; }
function applyScale(){ document.documentElement.style.setProperty('--rs', scale()); }
function setScale(v){ A.S().textScale = v; A.save(); applyScale(); document.querySelectorAll('.textbar').forEach(syncBar); }
function syncBar(bar){
  const i = SIZES.indexOf(scale());
  const r = bar.querySelector('input'); if (r) r.value = i;
  const v = bar.querySelector('.tb-val'); if (v) v.textContent = Math.round(scale() * 100) + '%';
  bar.querySelector('[data-ts="-"]').disabled = i <= 0;
  bar.querySelector('[data-ts="+"]').disabled = i >= SIZES.length - 1;
}
function textBar(){
  return `<div class="textbar" role="group" aria-label="Text size">
    <button class="tb-btn" data-ts="-" aria-label="Smaller text"><span style="font-size:12px">A</span>−</button>
    <input type="range" min="0" max="${SIZES.length - 1}" step="1" aria-label="Text size">
    <button class="tb-btn" data-ts="+" aria-label="Larger text"><span style="font-size:17px">A</span>+</button>
    <span class="tb-val">100%</span>
    <button class="tb-reset" data-ts="0" aria-label="Reset text size">Reset</button></div>`;
}
function bindBar(bar){
  if (!bar || bar._b) return; bar._b = 1;
  const step = d => { const i = SIZES.indexOf(scale()); setScale(SIZES[Math.max(0, Math.min(SIZES.length - 1, i + d))]); };
  bar.querySelector('[data-ts="-"]').onclick = () => step(-1);
  bar.querySelector('[data-ts="+"]').onclick = () => step(1);
  bar.querySelector('[data-ts="0"]').onclick = () => setScale(1);
  bar.querySelector('input').oninput = e => setScale(SIZES[+e.target.value]);
  syncBar(bar);
}

// ---------- notes storage ----------
function store(){ const S = A.S(); return (S.notes = S.notes || {}); }
function get(key){ const n = store()[key]; return n ? n.t : ''; }
function put(key, text){ const N = store(); if (text.trim()) N[key] = { t: text, u: Date.now() }; else delete N[key]; A.save(); }
function info(key){
  const [k, a, b] = key.split(':');
  if (k === 'L') { const m = MODULES.find(x => x.id === a), L = m && m.lessons[+b]; return L ? { title: L.title, sub: m.title, path: `module/${a}/${b}` } : null; }
  if (k === 'P') { const c = CASES.find(x => x.id === a), P = c && c.phases[+b]; return P ? { title: A.plain(P.title), sub: c.title, path: `case/${a}/${b}` } : null; }
  if (k === 'K') { const s = SKILLS.find(x => x.id === a); return s ? { title: s.name, sub: 'Skill', path: `skill/${a}` } : null; }
  return null;
}
const words = t => (t.match(/\S+/g) || []).length;
const when = u => { const d = new Date(u), now = new Date(); return d.toDateString() === now.toDateString() ? 'today ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString('en-GB'); };
function share(text, subject){
  try { if (window.AndroidUI && AndroidUI.share) { AndroidUI.share(text, subject); return; } } catch(e) {}
  A.copy(text, 'Notes copied');
}
function noteText(key){ const i = info(key) || { title: key, sub: '' }; return `${i.title}${i.sub ? ' – ' + i.sub : ''}\n\n${get(key)}`; }

// Remember the last text selected inside lesson content (tapping a button can clear the selection)
let lastSel = { t: '', at: 0 };
document.addEventListener('selectionchange', () => {
  const s = window.getSelection(); const t = s ? String(s).trim() : '';
  if (!t) return;
  const node = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement);
  if (node && node.closest && node.closest('.lesson, .lx-slide')) lastSel = { t, at: Date.now() };
});

function appendTo(ta, text){
  const cur = ta.value.replace(/\s+$/, '');
  ta.value = (cur ? cur + '\n\n' : '') + text + '\n';
  ta.dispatchEvent(new Event('input')); ta.focus();
  ta.selectionStart = ta.selectionEnd = ta.value.length;
}
function autoGrow(ta){ ta.style.height = 'auto'; ta.style.height = Math.min(480, Math.max(110, ta.scrollHeight + 2)) + 'px'; }

function panel(key){
  return `<div class="notes-box" data-notes="${key}">
    <div class="nb-head"><span class="nb-title">${ICON('pen',16)}My notes</span><span class="nb-meta"></span></div>
    <textarea aria-label="My notes for this page" placeholder="Write your notes for this page… Tip: select text in the lesson, then tap “Add selection” to quote it."></textarea>
    <div class="nb-actions">
      <button class="btn ghost sm" data-nb="sel">${ICON('plus',14)}Add selection</button>
      <button class="btn ghost sm" data-nb="copy">${ICON('copy',14)}Copy</button>
      <button class="btn ghost sm" data-nb="share">${ICON('external',14)}Share</button>
      <button class="btn ghost sm" data-nb="all">${ICON('list',14)}All notes</button>
    </div></div>`;
}
function bindPanel(box){
  if (!box || box._b) return; box._b = 1;
  const key = box.dataset.notes, ta = box.querySelector('textarea'), meta = box.querySelector('.nb-meta');
  const paint = () => { const n = store()[key]; meta.textContent = n ? `${words(n.t)} words · saved ${when(n.u)}` : 'Not started'; };
  ta.value = get(key); autoGrow(ta); paint();
  let tmr = null;
  ta.oninput = () => { autoGrow(ta); clearTimeout(tmr); meta.textContent = 'Saving…'; tmr = setTimeout(() => { put(key, ta.value); paint(); }, 400); };
  ta.onblur = () => { clearTimeout(tmr); put(key, ta.value); paint(); };
  box.querySelector('[data-nb="sel"]').onclick = () => {
    const s = window.getSelection(); let t = s ? String(s).trim() : '';
    if (!t && Date.now() - lastSel.at < 120000) t = lastSel.t;
    if (!t) return A.toast('Select some text in the lesson first');
    lastSel = { t: '', at: 0 }; appendTo(ta, '“' + t.replace(/\s+/g, ' ') + '”');
  };
  box.querySelector('[data-nb="copy"]').onclick = () => { put(key, ta.value); if (!ta.value.trim()) return A.toast('No notes yet'); A.copy(noteText(key), 'Notes copied'); };
  box.querySelector('[data-nb="share"]').onclick = () => { put(key, ta.value); if (!ta.value.trim()) return A.toast('No notes yet'); share(noteText(key), 'My notes'); };
  box.querySelector('[data-nb="all"]').onclick = () => { put(key, ta.value); A.go('notes'); };
}

// Fill placeholders after each page render
function mount(root){
  applyScale();
  root.querySelectorAll('[data-textbar]').forEach(el => { el.outerHTML = textBar(); });
  root.querySelectorAll('.textbar').forEach(bindBar);
  root.querySelectorAll('[data-notes-slot]').forEach(el => { el.outerHTML = panel(el.dataset.notesSlot); });
  root.querySelectorAll('.notes-box').forEach(bindPanel);
}

// ---------- all notes page ----------
function notesPage(){
  A.setTitle('My notes', true); A.setTab('learn');
  const view = document.getElementById('view');
  const all = () => Object.entries(store()).map(([k, n]) => ({ k, n, i: info(k) })).filter(x => x.i).sort((a, b) => b.n.u - a.n.u);
  view.innerHTML = `<div class="page-head"><div class="eyebrow">Your study notes</div><h2>My notes</h2>
    <div class="small muted">Notes you write on lessons, course units, project phases, skills and video lectures. Saved on this device.</div></div>
    <div class="searchbox">${ICON('search',18)}<input id="nq" placeholder="Search your notes…" aria-label="Search notes"></div>
    <div id="nl"></div>
    <div class="btns"><button class="btn ghost" id="nCopy">${ICON('copy',15)}Copy all</button><button class="btn" id="nShare">${ICON('external',15)}Share all</button></div>`;
  const draw = q => {
    const list = all().filter(x => !q || (x.i.title + ' ' + x.i.sub + ' ' + x.n.t).toLowerCase().includes(q.toLowerCase()));
    document.getElementById('nl').innerHTML = list.length
      ? `<div class="list">${list.map(x => A.row(x.i.path, A.iconTile('pen'), `${A.esc(x.i.sub)} · ${words(x.n.t)} words · ${when(x.n.u)}`, A.esc(x.i.title), A.esc(x.n.t.length > 140 ? x.n.t.slice(0, 140) + '…' : x.n.t))).join('')}</div>`
      : `<div class="empty">${q ? 'No notes match your search' : 'No notes yet. Open any lesson or lecture and use the My notes box.'}</div>`;
  };
  document.getElementById('nq').oninput = e => draw(e.target.value); draw('');
  const text = () => 'MY NOTES – ' + APP_NAME + '\n\n' + all().map(x => `${x.i.title} (${x.i.sub})\n${x.n.t.trim()}`).join('\n\n----------------------------------------\n\n');
  document.getElementById('nCopy').onclick = () => { if (!all().length) return A.toast('No notes yet'); A.copy(text(), 'All notes copied'); };
  document.getElementById('nShare').onclick = () => { if (!all().length) return A.toast('No notes yet'); share(text(), 'My notes'); };
}

window.Notes = {
  init(app){ A = app; app.routes.notes = notesPage; applyScale(); },
  mount, textBar, bindBar, panel, bindPanel, appendTo, applyScale, get, put, count(){ return Object.keys(store()).filter(info).length; },
  keyFor(kind, doneKey){ return (kind === 'case' ? 'P:' : kind === 'skills' ? 'K:' : 'L:') + doneKey; },
  slot(key){ return `<div data-notes-slot="${key}"></div>`; },
  bar(){ return '<div data-textbar></div>'; }
};
})();

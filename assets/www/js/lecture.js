// Video lectures: each lesson / project phase becomes a narrated slide lecture.
// Slides build up in time with British English narration (native TTS), with captions, a seek bar and auto-play.
(function(){
'use strict';
const CFG_KEY = 'ba_academy_lecture';
let cfg = { cc: true, muted: false };
try { Object.assign(cfg, JSON.parse(localStorage.getItem(CFG_KEY) || '{}')); } catch(e) {}
const saveCfg = () => { try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch(e) {} };

let H = null;            // host hooks from app.js
let st = null;           // current lecture state
const WPM = 155;         // normal British speaking pace (words per minute) at rate 1.0

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtTime = ms => { const s = Math.max(0, Math.round(ms/1000)); return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0'); };
const words = t => (String(t).match(/\S+/g) || []).length;
const rate = () => (window.Speech ? Speech.rate : 1) || 1;
const durOf = t => { const m = /^\[\[pause:(\d+)\]\]$/.exec(t); return m ? +m[1] : Math.round(words(t) / (WPM * rate()) * 60000) + 450; };
const isCode = el => el.tagName === 'PRE' && /SELECT |FROM |[{}]|=IF\(|=XLOOKUP|POST \/|GET \/|[─│┌└├▶◀]|\{\{|^\s*[A-Z_]+\s*\(/m.test(el.textContent);

// ---------- sources: module lessons or project phases ----------
function source(kind, id){
  if (kind === 'module') {
    const m = MODULES.find(x => x.id === id); if (!m) return null;
    const n = MODULES.indexOf(m) + 1;
    return { kind, id, name: m.title, label: 'Module ' + H.pad(n), unit: 'Lesson', spoken: `Module ${n}, ${m.title}.`,
      items: m.lessons.map(l => ({ title: l.title, html: l.html })), doneKey: i => id + ':' + i, store: 'lessons',
      next: () => { const nx = MODULES[MODULES.indexOf(m) + 1]; return nx ? { kind:'module', id: nx.id, title: nx.title } : null; },
      pagePath: i => `module/${id}/${i}` };
  }
  if (kind === 'course') return window.Study ? Study.courseSource(id) : null;
  if (kind === 'skills') {
    return { kind, id: 'all', name: 'Skills a business analyst needs', label: 'BA skills', unit: 'Skill', spoken: 'BA skills series.',
      items: SKILLS.map(sk => ({ title: sk.name, html: H.skillHtml(sk) })), doneKey: i => SKILLS[i].id, store: 'skillsSeen',
      next: () => null, pagePath: i => `skill/${SKILLS[i].id}` };
  }
  const c = CASES.find(x => x.id === id); if (!c) return null;
  return { kind, id, name: c.title, label: 'Project', unit: 'Phase', spoken: `Project walkthrough: ${c.title}.`,
    items: c.phases.map(p => ({ title: H.plain(p.title).replace(/^\d+\.\s*/, ''), html: p.html })), doneKey: i => id + ':' + i, store: 'phases',
    next: () => { const nx = CASES[CASES.indexOf(c) + 1]; return nx ? { kind:'case', id: nx.id, title: nx.title } : null; },
    pagePath: i => `case/${id}/${i}` };
}

// Rough runtime for listings (no DOM needed)
function estimateMs(html){
  const text = String(html).replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
  return Math.round(words(text) / WPM * 60000) + 25000;
}

// ---------- slide building ----------
function weight(node){
  const t = (node.textContent || '').length;
  if (node.querySelector && node.querySelector('table')) return 1.2 + node.querySelectorAll('tbody tr').length * 0.75;
  if (node.tagName === 'PRE') return 1 + (node.textContent.split('\n').length) * 0.28;
  if (node.tagName === 'UL' || node.tagName === 'OL') return node.children.length * 0.8 + t / 400;
  return 0.6 + t / 220;
}
function splitList(node, size){
  const kids = [...node.children], parts = [];
  for (let i = 0; i < kids.length; i += size) {
    const l = node.cloneNode(false);
    if (node.tagName === 'OL') l.setAttribute('start', String(i + 1));
    kids.slice(i, i + size).forEach(k => l.appendChild(k.cloneNode(true)));
    parts.push(l);
  }
  return parts;
}
function splitTable(node, size){
  const table = node.querySelector('table'); if (!table) return [node];
  const rows = [...table.querySelectorAll('tbody tr')]; if (rows.length <= size + 1) return [node];
  const parts = [];
  for (let i = 0; i < rows.length; i += size) {
    const w = node.cloneNode(true), tb = w.querySelector('tbody');
    tb.innerHTML = ''; rows.slice(i, i + size).forEach(r => tb.appendChild(r.cloneNode(true)));
    parts.push(w);
  }
  return parts;
}
function buildSlides(src, i){
  const item = src.items[i];
  const tmp = document.createElement('div'); tmp.innerHTML = H.clean(item.html);
  tmp.querySelectorAll('details').forEach(d => d.open = true);
  const blocks = [];
  [...tmp.children].forEach(n => {
    if ((n.tagName === 'UL' || n.tagName === 'OL') && n.children.length > 6) blocks.push(...splitList(n, 5));
    else if (n.classList.contains('tbl')) blocks.push(...splitTable(n, 6));
    else blocks.push(n);
  });
  const slides = [{ type: 'title' }];
  let cur = null;
  const MAX = 6.5;
  const open = heading => { cur = { type: 'content', heading, nodes: [], w: 0 }; slides.push(cur); };
  blocks.forEach(n => {
    if (n.tagName === 'H3' || n.tagName === 'H4') { open(n.textContent.trim()); return; }
    const w = weight(n);
    if (!cur) open(item.title);
    else if (cur.nodes.length && cur.w + w > MAX) open(cur.heading.replace(/ \(continued\)$/, '') + ' (continued)');
    cur.nodes.push(n); cur.w += w;
  });
  slides.push({ type: 'end' });
  return slides.filter(s => s.type !== 'content' || s.nodes.length);
}

function renderSlide(src, i, s, k, total, covered, upNext){
  const el = document.createElement('section');
  el.className = 'lx-slide lx-' + s.type;
  const item = src.items[i];
  const crumb = `<div class="lx-crumb"><span>${esc(src.label)}</span><span>${esc(src.unit)} ${i + 1} of ${src.items.length}</span></div>`;
  if (s.type === 'title') {
    el.innerHTML = `<div class="lx-title-wrap">
      <div class="lx-eyebrow">${esc(src.label)} · ${esc(src.unit)} ${i + 1} of ${src.items.length}</div>
      <h1 class="lx-h1">${esc(item.title)}</h1>
      <div class="lx-sub">${esc(src.name)}</div>
      <div class="lx-brand">${LOGO(18)} Business Analysis Academy · Video lecture</div></div>`;
  } else if (s.type === 'end') {
    el.innerHTML = `${crumb}<h2 class="lx-h2">Summary</h2>
      <div class="lx-body"><p class="lx-lead">In this ${esc(src.unit.toLowerCase())} we covered:</p>
      <ul class="lx-recap">${covered.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
      ${upNext ? `<p class="lx-next"><span>Up next</span>${esc(upNext)}</p>` : ''}</div>`;
  } else {
    el.innerHTML = `${crumb}<h2 class="lx-h2">${esc(s.heading)}</h2><div class="lx-body"></div>`;
    const body = el.querySelector('.lx-body');
    s.nodes.forEach(n => body.appendChild(n.cloneNode(true)));
  }
  el.dataset.k = k; el.dataset.total = total;
  return el;
}

// Build the narration timeline. Slides must be in the (off-screen) document so innerText reflects layout.
function buildTimeline(src, i){
  const slides = buildSlides(src, i);
  const covered = [...new Set(slides.filter(s => s.type === 'content').map(s => s.heading.replace(/ \(continued\)$/, '')))];
  const upNextIdx = i + 1 < src.items.length ? src.items[i + 1].title : null;
  const nx = !upNextIdx && src.next();
  const upNext = upNextIdx || (nx ? nx.title : null);
  const stash = document.getElementById('lxStash');
  stash.innerHTML = '';
  const tl = [], els = [];
  slides.forEach((s, k) => {
    const el = renderSlide(src, i, s, k, slides.length, covered, upNext);
    stash.appendChild(el); els.push(el);
    const add = (node, text) => tl.push({ slide: k, el: node, text, dur: durOf(text) });
    if (s.type === 'title') {
      add(el.querySelector('.lx-h1'), `${src.spoken} ${src.unit} ${i + 1}: ${item(src, i).title}.`);
    } else if (s.type === 'end') {
      const list = covered.length > 1 ? covered.slice(0, -1).join(', ') + ', and ' + covered[covered.length - 1] : (covered[0] || '');
      add(el.querySelector('.lx-lead'), list ? `To summarise, in this ${src.unit.toLowerCase()} we covered ${Reader.speakable(list)}.` : 'That brings us to the end of this lecture.');
      if (upNext) add(el.querySelector('.lx-next'), `Up next: ${Reader.speakable(upNext)}.`);
      add(el.querySelector('.lx-lead'), '[[pause:1200]]');
    } else {
      const h = el.querySelector('.lx-h2');
      if (!/ \(continued\)$/.test(s.heading) && s.heading !== item(src, i).title) add(h, Reader.speakable(s.heading) + '.');
      Reader.chunks(el.querySelector('.lx-body')).forEach(c => {
        if (isCode(c.el)) {
          add(c.el, 'Take a moment to study the example on screen.');
          add(c.el, `[[pause:${Math.min(9000, 2500 + c.el.textContent.split('\n').length * 350)}]]`);
        } else add(c.el, c.text);
      });
      if (!tl.some(t => t.slide === k)) add(h, Reader.speakable(s.heading) + '.');
    }
  });
  let acc = 0; tl.forEach(t => { t.at = acc; acc += t.dur; });
  return { slides, els, tl, total: acc };
}
const item = (src, i) => src.items[i];

// ---------- player ----------
function ui(){ return document.getElementById('lx'); }
function q(sel){ const r = ui(); return r ? r.querySelector(sel) : null; }

function showSlide(k){
  if (st.slideShown === k) return;
  st.slideShown = k;
  const stage = q('#lxSlideHost');
  stage.innerHTML = ''; stage.appendChild(st.els[k]);
  st.els[k].classList.remove('lx-in'); void st.els[k].offsetWidth; st.els[k].classList.add('lx-in');
  q('#lxStage').scrollTop = 0;
}
function reveal(idx){
  const t = st.tl[idx]; if (!t) return;
  showSlide(t.slide);
  const isHead = el => el.classList.contains('lx-h2') || el.classList.contains('lx-h1');
  const seen = new Set(st.tl.filter((x, j) => j <= idx && x.slide === t.slide).map(x => x.el));
  st.tl.forEach(x => { if (x.slide !== t.slide) return; x.el.classList.remove('lx-cur'); if (!isHead(x.el)) x.el.classList.toggle('lx-pend', !seen.has(x.el)); });
  t.el.classList.add('lx-cur');
  const stage = q('#lxStage'), r = t.el.getBoundingClientRect(), sr = stage.getBoundingClientRect();
  if (r.bottom > sr.bottom - 70 || r.top < sr.top) stage.scrollTo({ top: stage.scrollTop + (r.top - sr.top) - sr.height * 0.35, behavior: 'smooth' });
  const cap = q('#lxCap');
  const isPause = /^\[\[pause/.test(t.text);
  cap.textContent = isPause ? '' : t.text;
  cap.classList.toggle('show', cfg.cc && !isPause && !!t.text);
}
function prepSlides(){
  // hide all narrated blocks until spoken
  st.tl.forEach(x => { if (!x.el.classList.contains('lx-h2') && !x.el.classList.contains('lx-h1')) x.el.classList.add('lx-pend'); x.el.classList.remove('lx-cur'); });
}
function elapsed(){
  if (!st) return 0;
  const t = st.tl[st.idx]; if (!t) return st.total;
  const within = st.playing ? Math.min(t.dur, Date.now() - st.idxStart) : 0;
  return t.at + within;
}
function updateControls(){
  if (!st || !ui()) return;
  const e = elapsed();
  q('#lxTime').textContent = `${fmtTime(e)} / ${fmtTime(st.total)}`;
  const seek = q('#lxSeek'); if (!st.seeking) { seek.max = st.total; seek.value = e; }
  q('#lxFill').style.width = (st.total ? e / st.total * 100 : 0) + '%';
  q('#lxPlay').innerHTML = ICON(st.playing ? 'pause' : 'play', 22);
  q('#lxPlay').setAttribute('aria-label', st.playing ? 'Pause' : 'Play');
  q('#lxBig').classList.toggle('show', !st.playing && !st.ended);
  q('#lxCC').classList.toggle('on', cfg.cc);
  q('#lxMute').innerHTML = ICON(cfg.muted ? 'mute' : 'volume', 20);
  q('#lxRate').textContent = (rate() === 1 ? '1×' : rate().toFixed(2).replace(/0$/,'') + '×');
  const t = st.tl[st.idx]; if (t) q('#lxSlideNo').textContent = `Slide ${t.slide + 1} / ${st.slides.length}`;
}
function onStart(i){
  if (!st) return;
  st.idx = i; st.idxStart = Date.now();
  reveal(i); updateControls();
}
function stopAudio(){ clearTimeout(st && st.timer); if (window.Speech) Speech.stop(); }
function play(from){
  if (!st) return;
  stopAudio();
  st.ended = false; hideNextCard();
  st.idx = Math.max(0, Math.min(from, st.tl.length - 1));
  st.playing = true; st.idxStart = Date.now();
  keepAwake(true);
  const texts = st.tl.map(x => x.text);
  const speechOk = !cfg.muted && window.Speech && Speech.status() !== -1;
  if (speechOk) {
    Speech.speak(texts, st.idx, { onStart: i => onStart(i), onEnd: () => ended() });
    onStart(st.idx);
  } else {
    if (!cfg.muted && !st.warned) { st.warned = true; H.toast('Narration unavailable – playing with captions'); }
    const g = ++st.gen;
    const step = i => {
      if (!st || g !== st.gen || !st.playing) return;
      if (i >= st.tl.length) return ended();
      onStart(i);
      st.timer = setTimeout(() => step(i + 1), st.tl[i].dur);
    };
    step(st.idx);
  }
  updateControls();
}
function pause(){
  if (!st) return;
  st.gen++; st.playing = false; stopAudio(); keepAwake(false); updateControls();
}
function seekTo(idx, autoplay){
  if (!st) return;
  idx = Math.max(0, Math.min(idx, st.tl.length - 1));
  if (autoplay ?? st.playing) play(idx);
  else { st.idx = idx; st.idxStart = Date.now(); reveal(idx); updateControls(); }
}
function slideStart(k){ return st.tl.findIndex(t => t.slide === k); }
function prevSlide(){
  const cur = st.tl[st.idx].slide, first = slideStart(cur);
  seekTo(st.idx > first + 1 || cur === 0 ? first : slideStart(cur - 1));
}
function nextSlide(){
  const cur = st.tl[st.idx].slide;
  if (cur + 1 < st.slides.length) seekTo(slideStart(cur + 1));
  else nextLecture();
}
function ended(){
  if (!st) return;
  st.playing = false; st.ended = true; keepAwake(false);
  st.idx = st.tl.length - 1; reveal(st.idx); updateControls();
  const S = H.S(); (S[st.src.store] = S[st.src.store] || {})[st.src.doneKey(st.i)] = 1; H.save();
  const nxt = st.i + 1 < st.src.items.length;
  const nx = !nxt && st.src.next();
  showNextCard(nxt ? `${st.src.unit} ${st.i + 2}: ${st.src.items[st.i + 1].title}` : nx ? `${nx.kind === 'module' ? 'Next module' : 'Next project'}: ${nx.title}` : null);
}
let countdown = null;
function showNextCard(label){
  const card = q('#lxNext'); if (!card) return;
  if (!label) {
    card.innerHTML = `<div class="lx-nx-t">${st.src.kind === 'module' ? 'Module complete' : 'Project complete'}</div><div class="lx-nx-b"><button class="btn ghost sm" id="lxReplay">${ICON('reset',15)}Replay</button><button class="btn sm" id="lxExit">Done</button></div>`;
    card.classList.add('show');
    card.querySelector('#lxReplay').onclick = () => play(0);
    card.querySelector('#lxExit').onclick = () => history.back();
    return;
  }
  let n = 6;
  const paint = () => { card.innerHTML = `<div class="lx-nx-k">Up next in ${n}s</div><div class="lx-nx-t">${esc(label)}</div>
    <div class="lx-nx-b"><button class="btn ghost sm" id="lxCancel">Cancel</button><button class="btn sm" id="lxGo">${ICON('play',14)}Play now</button></div>`;
    card.querySelector('#lxCancel').onclick = () => { clearInterval(countdown); card.classList.remove('show'); };
    card.querySelector('#lxGo').onclick = () => { clearInterval(countdown); nextLecture(); }; };
  paint(); card.classList.add('show');
  clearInterval(countdown);
  countdown = setInterval(() => { n--; if (n <= 0) { clearInterval(countdown); nextLecture(); } else paint(); }, 1000);
}
function hideNextCard(){ clearInterval(countdown); const c = q('#lxNext'); if (c) c.classList.remove('show'); }
function nextLecture(){
  hideNextCard();
  if (st.i + 1 < st.src.items.length) location.replace(`#/lecture/${st.src.kind}/${st.src.id}/${st.i + 1}`);
  else { const nx = st.src.next(); if (nx) location.replace(`#/lecture/${nx.kind}/${nx.id}/0`); else history.back(); }
}
function keepAwake(on){ try { if (window.AndroidUI && AndroidUI.keepScreenOn) AndroidUI.keepScreenOn(on); } catch(e) {} }

function playlist(){
  const sheet = q('#lxList');
  if (sheet.classList.contains('show')) { sheet.classList.remove('show'); return; }
  const S = H.S(); S[st.src.store] = S[st.src.store] || {};
  sheet.innerHTML = `<div class="lx-list-h"><b>${esc(st.src.name)}</b><button class="rb" id="lxListClose" aria-label="Close list">${ICON('close',18)}</button></div>` +
    st.src.items.map((it, j) => `<button class="lx-li ${j === st.i ? 'on' : ''}" data-j="${j}"><span class="lx-li-n">${S[st.src.store][st.src.doneKey(j)] ? ICON('check',14) : j + 1}</span><span class="lx-li-t">${esc(it.title)}</span><span class="lx-li-d">${fmtTime(estimateMs(it.html))}</span></button>`).join('');
  sheet.classList.add('show');
  sheet.querySelector('#lxListClose').onclick = () => sheet.classList.remove('show');
  sheet.querySelectorAll('[data-j]').forEach(b => b.onclick = () => location.replace(`#/lecture/${st.src.kind}/${st.src.id}/${b.dataset.j}`));
}

// ---------- route ----------
function open(kind, id, idx){
  const src = source(kind, id);
  if (!src) return H.go('lectures');
  const i = Math.max(0, Math.min(+idx || 0, src.items.length - 1));
  stop();
  if (window.Reader && Reader.isActive()) Reader.stop();
  document.body.classList.add('lecture-mode');
  const S = H.S(); S.last = { go: `lecture/${kind}/${id}/${i}`, label: `Lecture – ${src.name} – ${src.items[i].title}` }; H.save();
  const view = document.getElementById('view');
  view.innerHTML = `<div class="lx" id="lx">
    <div class="lx-top">
      <button class="rb" id="lxClose" aria-label="Close lecture">${ICON('back',22)}</button>
      <div class="lx-top-t"><b>${esc(src.items[i].title)}</b><span>${esc(src.label)} · ${esc(src.name)}</span></div>
      <button class="rb txt" id="lxTextBtn" aria-label="Text size">Aa</button>
      <button class="rb" id="lxNotesBtn" aria-label="My notes for this lecture">${ICON('pen',19)}</button>
      <button class="rb" id="lxListBtn" aria-label="Lecture list">${ICON('list',20)}</button>
    </div>
    <div class="lx-stage" id="lxStage"><div id="lxSlideHost"></div></div>
    <div class="lx-cap" id="lxCap" aria-live="polite"></div>
    <button class="lx-big" id="lxBig" aria-label="Play">${ICON('play',34)}</button>
    <div class="lx-nextcard" id="lxNext"></div>
    <div class="lx-sheet" id="lxList"></div>
    <div class="lx-pop" id="lxText"><div class="lx-pop-h"><b>Slide text size</b><button class="rb" data-close="lxText" aria-label="Close">${ICON('close',18)}</button></div>${Notes.textBar()}</div>
    <div class="lx-sheet lx-notes" id="lxNotes"><div class="lx-list-h"><b>My notes · ${esc(src.items[i].title)}</b><button class="rb" data-close="lxNotes" aria-label="Close notes">${ICON('close',18)}</button></div>
      <div style="padding:12px 14px">${Notes.panel(Notes.keyFor(kind, src.doneKey(i)))}
      <button class="btn ghost block sm" id="lxCapNote" style="margin-top:8px">${ICON('plus',14)}Add what’s being said now</button></div></div>
    <div class="lx-ctrl">
      <div class="lx-seek"><div class="lx-rail"><i id="lxFill"></i><div id="lxTicks"></div></div><input type="range" id="lxSeek" min="0" value="0" step="100" aria-label="Seek"></div>
      <div class="lx-row">
        <button class="rb" id="lxPrev" aria-label="Previous slide">${ICON('skipBack',20)}</button>
        <button class="rb main" id="lxPlay" aria-label="Play">${ICON('play',22)}</button>
        <button class="rb" id="lxNextBtn" aria-label="Next slide">${ICON('skipFwd',20)}</button>
        <div class="lx-time"><span id="lxTime">0:00 / 0:00</span><span id="lxSlideNo"></span></div>
        <button class="rb txt" id="lxRate" aria-label="Playback speed">1×</button>
        <button class="rb txt" id="lxCC" aria-label="Captions">CC</button>
        <button class="rb" id="lxMute" aria-label="Mute narration">${ICON('volume',20)}</button>
      </div>
    </div></div>`;
  const built = buildTimeline(src, i);
  st = Object.assign(built, { src, i, idx: 0, playing: false, ended: false, gen: 0, slideShown: -1, idxStart: Date.now() });
  prepSlides();
  q('#lxTicks').innerHTML = st.slides.map((_, k) => { const f = st.tl[slideStart(k)]; return f && k ? `<b style="left:${f.at / st.total * 100}%"></b>` : ''; }).join('');
  reveal(0); updateControls();
  // controls
  q('#lxClose').onclick = () => history.back();
  q('#lxPlay').onclick = () => st.playing ? pause() : (st.ended ? play(0) : play(st.idx));
  q('#lxBig').onclick = () => play(st.ended ? 0 : st.idx);
  q('#lxStage').onclick = e => { if (window.getSelection && String(window.getSelection()).trim()) return; if (!e.target.closest('a,button,input,details')) (st.playing ? pause() : play(st.idx)); };
  q('#lxPrev').onclick = prevSlide;
  q('#lxNextBtn').onclick = nextSlide;
  q('#lxListBtn').onclick = playlist;
  const toggle = (idSel, on) => { const el = q(idSel); el.classList.toggle('show', on ?? !el.classList.contains('show')); };
  q('#lxTextBtn').onclick = () => { toggle('#lxNotes', false); toggle('#lxText'); };
  q('#lxNotesBtn').onclick = () => { toggle('#lxText', false); toggle('#lxNotes'); };
  ui().querySelectorAll('[data-close]').forEach(b => b.onclick = () => toggle('#' + b.dataset.close, false));
  Notes.bindBar(q('#lxText .textbar')); Notes.bindPanel(q('#lxNotes .notes-box'));
  q('#lxCapNote').onclick = () => {
    const t = st.tl[st.idx]; if (!t || /^\[\[pause/.test(t.text)) return H.toast('Nothing is being said right now');
    Notes.appendTo(q('#lxNotes textarea'), `[Slide ${t.slide + 1}] ${t.text}`); H.toast('Added to notes');
  };
  q('#lxCC').onclick = () => { cfg.cc = !cfg.cc; saveCfg(); reveal(st.idx); updateControls(); };
  q('#lxMute').onclick = () => { cfg.muted = !cfg.muted; saveCfg(); if (st.playing) play(st.idx); else updateControls(); H.toast(cfg.muted ? 'Narration muted – captions on' : 'Narration on'); if (cfg.muted && !cfg.cc) { cfg.cc = true; saveCfg(); updateControls(); } };
  q('#lxRate').onclick = () => {
    const r = rate(), nr = r < 0.95 ? 1 : r < 1.05 ? 1.15 : 0.85;
    Reader.setRate(nr);
    const at = st.idx; Object.assign(st, (() => { let acc = 0; st.tl.forEach(t => { t.dur = durOf(t.text); t.at = acc; acc += t.dur; }); return { total: acc }; })());
    q('#lxTicks').innerHTML = st.slides.map((_, k) => { const f = st.tl[slideStart(k)]; return f && k ? `<b style="left:${f.at / st.total * 100}%"></b>` : ''; }).join('');
    if (st.playing) play(at); else updateControls();
    H.toast(nr === 1 ? 'Normal pace' : nr > 1 ? 'Faster' : 'Slower');
  };
  const seek = q('#lxSeek');
  seek.oninput = () => { st.seeking = true; const v = +seek.value; const k = Math.max(0, st.tl.findIndex(t => t.at + t.dur > v)); q('#lxTime').textContent = `${fmtTime(v)} / ${fmtTime(st.total)}`; q('#lxFill').style.width = (v / st.total * 100) + '%'; reveal(k); };
  seek.onchange = () => { st.seeking = false; const v = +seek.value; const k = Math.max(0, st.tl.findIndex(t => t.at + t.dur > v)); seekTo(k); };
  clearInterval(open.tick); open.tick = setInterval(() => { if (st && st.playing) updateControls(); }, 250);
  setTimeout(() => { if (st && st.src === src) play(0); }, 350);
}

function stop(){
  if (!st) { document.body.classList.remove('lecture-mode'); return; }
  st.gen++; st.playing = false; stopAudio(); hideNextCard(); keepAwake(false);
  clearInterval(open.tick);
  st = null;
  document.body.classList.remove('lecture-mode');
  const stash = document.getElementById('lxStash'); if (stash) stash.innerHTML = '';
}

// ---------- library page ----------
const WATCH = {
  m1:['what does a business analyst do','BABOK knowledge areas explained'], m2:['SWOT and PESTLE analysis explained','root cause analysis 5 whys fishbone'],
  m15:['business analysis planning and monitoring BABOK'], m3:['stakeholder analysis power interest grid','RACI matrix explained'],
  m4:['requirements elicitation techniques business analyst','how to run a requirements workshop'], m5:['how to write good requirements functional non-functional','MoSCoW prioritisation explained'],
  m6:['BPMN 2.0 tutorial for beginners','as-is to-be process mapping'], m16:['lean six sigma DMAIC explained','robotic process automation process selection'],
  m7:['use case diagram and specification tutorial','entity relationship diagram tutorial'], m19:['REST API explained for business analysts','system integration patterns explained'],
  m8:['user stories and acceptance criteria Gherkin','user story mapping explained'], m17:['design thinking process explained','customer journey mapping tutorial'],
  m9:['business case NPV ROI payback explained','cost benefit analysis tutorial'], m18:['decision matrix and decision tree analysis','risk register RAID log explained'],
  m10:['requirements traceability matrix tutorial','change control impact analysis'], m11:['user acceptance testing for business analysts','benefits realisation management'],
  m12:['public sector tender evaluation MEAT','how to write an RFP'], m13:['SQL for business analysts','data migration source to target mapping'],
  m20:['prompt engineering guide for beginners','how large language models work'], m21:['retrieval augmented generation explained','AI agents explained','how to evaluate LLM applications'],
  m14:['business analyst interview questions STAR method','ECBA CCBA CBAP certification overview']
};
function watchLinks(id, title){
  const qs = WATCH[id] || [title + ' tutorial'];
  return qs.map(qq => ({ q: qq, url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(qq) }));
}
function openExternal(url){
  try { if (window.AndroidUI && AndroidUI.openExternal) { AndroidUI.openExternal(url); return; } } catch(e) {}
  window.open(url, '_blank', 'noopener');
}

window.Lecture = {
  init(host){ H = host;
    if (!document.getElementById('lxStash')) { const d = document.createElement('div'); d.id = 'lxStash'; d.className = 'lx-stash'; d.setAttribute('aria-hidden','true'); document.body.appendChild(d); }
    H.routes.lecture = (kind, id, i) => { H.setTab(kind === 'case' ? 'projects' : 'learn'); open(kind, id, i); };
    H.routes.lectures = library;
  },
  isActive(){ return !!st; },
  stop,
  estimateMs, fmtTime, watchLinks, openExternal,
  watchButton(kind, id, i){ return `<button class="btn" data-go="lecture/${kind}/${id}/${i}" aria-label="Watch video lecture">${ICON('video',16)}Watch lecture</button>`; }
};

function library(tab){
  H.setTitle('Video lectures', true); H.setTab('learn');
  const S = H.S();
  const view = document.getElementById('view');
  const proj = tab === 'projects', skl = tab === 'skills', crs = tab === 'course';
  const modRow = m => {
    const n = MODULES.indexOf(m) + 1, ms = m.lessons.reduce((a, l) => a + estimateMs(l.html), 0);
    const done = m.lessons.filter((_, j) => S.lessons[m.id + ':' + j]).length;
    return `<div class="li" data-go="lecture/module/${m.id}/${Math.min(done, m.lessons.length - 1)}"><div class="tile lx-thumb">${ICON('play',16)}</div><div class="body">
      <div class="meta">Module ${H.pad(n)} · ${m.lessons.length} lectures · ${Math.round(ms / 60000)} min</div><div class="t">${esc(m.title)}</div>
      ${done ? `<div class="progress"><i style="width:${done / m.lessons.length * 100}%"></i></div>` : ''}</div><span class="chev">${ICON('chev',18)}</span></div>`;
  };
  const caseRow = c => {
    const ms = c.phases.reduce((a, p) => a + estimateMs(p.html), 0);
    const done = c.phases.filter((_, j) => S.phases[c.id + ':' + j]).length;
    return `<div class="li" data-go="lecture/case/${c.id}/${Math.min(done, c.phases.length - 1)}"><div class="tile" style="color:${c.color};background:color-mix(in srgb,${c.color} 12%,var(--surface));border-color:transparent">${ICON(CASE_ICON[c.id] || 'folder',18)}</div><div class="body">
      <div class="meta">${c.phases.length} lectures · ${Math.round(ms / 60000)} min</div><div class="t">${esc(c.title)}</div>
      ${done ? `<div class="progress"><i style="width:${done / c.phases.length * 100}%"></i></div>` : ''}</div><span class="chev">${ICON('chev',18)}</span></div>`;
  };
  const totalMod = MODULES.reduce((a, m) => a + m.lessons.reduce((b, l) => b + estimateMs(l.html), 0), 0);
  const totalCase = CASES.reduce((a, c) => a + c.phases.reduce((b, p) => b + estimateMs(p.html), 0), 0);
  view.innerHTML = `<div class="page-head"><div class="eyebrow">Watch &amp; listen</div><h2>Video lectures</h2>
    <div class="small muted">Narrated slide lectures in a British English voice, with captions. They build up in step with the narration and play on to the next lesson automatically.</div></div>
    <div class="seg"><button class="${crs ? 'on' : ''}" data-go="lectures/course">Course</button><button class="${proj || skl || crs ? '' : 'on'}" data-go="lectures">Topics · ${Math.round(totalMod / 3600000 * 10) / 10} h</button><button class="${proj ? 'on' : ''}" data-go="lectures/projects">Projects · ${Math.round(totalCase / 3600000 * 10) / 10} h</button><button class="${skl ? 'on' : ''}" data-go="lectures/skills">Skills · ${SKILLS.length}</button></div>
    <div class="list">${crs ? COURSE.map(c => `<div class="li" data-go="lecture/course/${c.n}/0"><div class="tile lx-thumb">${ICON('play',16)}</div><div class="body"><div class="meta">Module ${H.pad(c.n)} · ${c.units.length} lectures · ${Math.round(c.units.reduce((a, r) => { const m = MODULES.find(x => x.id === r[0]); return a + (m && m.lessons[r[1]] ? estimateMs(m.lessons[r[1]].html) : 0); }, 0) / 60000)} min</div><div class="t">${esc(c.title)}</div></div><span class="chev">${ICON('chev',18)}</span></div>`).join('') : skl ? SKILLS.map((sk, j) => `<div class="li" data-go="lecture/skills/all/${j}"><div class="tile lx-thumb">${ICON('play',16)}</div><div class="body"><div class="meta">Skill ${j + 1} · ${fmtTime(estimateMs(H.skillHtml(sk)))}</div><div class="t">${esc(sk.name)}</div></div><span class="chev">${ICON('chev',18)}</span></div>`).join('') : proj ? CASES.map(caseRow).join('') : MODULES.map(modRow).join('')}</div>
    <p class="small muted">Lectures continue where you left off. ${skl ? 'Each skill lecture covers why it matters, how to apply it and a worked example.' : `Finishing a lecture marks that ${proj ? 'phase' : 'lesson'} complete.`}</p>`;
}
})();

// Read-aloud: British English voice at normal pace.
// Uses Android's native TTS via window.AndroidTTS in the app; falls back to the Web Speech API in a browser.
(function(){
'use strict';
const KEY = 'ba_academy_tts';
let cfg = { rate: 1.0, voice: '' };
try { Object.assign(cfg, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(e) {}
const saveCfg = () => { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch(e) {} };

const native = () => window.AndroidTTS;
let items = [];      // [{el, text}]
let idx = 0, playing = false, gen = 0, title = '';

// ---------- turn page content into speakable text ----------
function speakable(t){
  return String(t)
    .replace(/([^.!?:;,\s])[ \t]*\n+\s*/g,'$1. ')
    .replace(/\be\.g\./gi,'for example').replace(/\bi\.e\./gi,'that is').replace(/\betc\./gi,'etcetera')
    .replace(/\bvs\.?(?=\s)/gi,'versus').replace(/\bAS-IS\b/g,'as is').replace(/\bTO-BE\b/g,'to be')
    .replace(/→|⟶|▶|➜/g,' to ').replace(/←|◀/g,' from ').replace(/↔/g,' to and from ')
    .replace(/(\d)k\b/g,'$1 thousand').replace(/(\d)m\b/g,'$1 million').replace(/(\d)\s?h\b/g,'$1 hours')
    .replace(/Σ/g,' sum of ').replace(/·/g,'. ').replace(/\s=\s/g,' equals ').replace(/\s>\s/g,' more than ').replace(/\s<\s/g,' less than ')
    .replace(/≥/g,' at least ').replace(/≤/g,' at most ').replace(/≈/g,' approximately ')
    .replace(/±/g,' plus or minus ').replace(/×/g,' times ').replace(/÷/g,' divided by ')
    .replace(/−(?=\s*[£\d])/g,'minus ').replace(/−/g,' - ')
    .replace(/(\d)\s*–\s*(\d)/g,'$1 to $2')
    .replace(/[─-◿☀-➿⬀-⯿️‍]|[\u{1F000}-\u{1FAFF}]/gu,' ')
    .replace(/[│┌┐└┘├┤┬┴┼‖|]/g,' ').replace(/[_*#`]/g,' ')
    .replace(/\s+/g,' ').trim();
}
function splitLong(text, max){
  if (text.length <= max) return [text];
  const out = []; let cur = '';
  text.split(/(?<=[.!?;:])\s+/).forEach(s => {
    if ((cur + ' ' + s).length > max && cur) { out.push(cur); cur = s; } else cur = cur ? cur + ' ' + s : s;
  });
  if (cur) out.push(cur);
  return out.flatMap(c => c.length > max ? c.match(new RegExp('.{1,' + max + '}(\\s|$)','g')) : [c]);
}
function push(el, raw){
  const t = speakable(raw);
  if (t && /[a-z0-9]/i.test(t)) splitLong(t, 1500).forEach(x => items.push({el, text:x}));
}
function cellText(c){ return (c.innerText || c.textContent || '').trim(); }
function walk(node){
  if (node.nodeType !== 1) return;
  const tag = node.tagName, cls = node.classList;
  if (/^(TEXTAREA|INPUT|SELECT|BUTTON|SCRIPT|STYLE)$/.test(tag) || cls.contains('phase-nav') || cls.contains('no-read')) return;
  if (tag === 'DETAILS' && !node.open) {
    const s = node.querySelector('summary'); if (s && !/^show\b/i.test(cellText(s))) push(s, cellText(s));
    return;
  }
  if (tag === 'TABLE') {
    const heads = [...node.querySelectorAll('thead th')].map(cellText);
    node.querySelectorAll('tbody tr').forEach(tr => {
      const cells = [...tr.children].map(cellText);
      const useHeads = heads.length === cells.length && heads.some(h => h);
      const parts = cells.map((c,i) => !c || c === '—' || c === '–' ? '' : (useHeads && heads[i] && (i > 0 || /^[\d.,%£-]+$/.test(c)) ? heads[i] + ': ' + c : c)).filter(Boolean);
      push(tr, parts.join('. ') + '.');
    });
    return;
  }
  if (cls.contains('flow')) { push(node, [...node.querySelectorAll('.step')].map(cellText).join(', then ') + '.'); return; }
  if (cls.contains('swim')) {
    node.querySelectorAll('.lane').forEach(l => {
      const ln = l.querySelector('.ln'), steps = [...l.querySelectorAll('.step')].map(cellText);
      push(l, (ln ? cellText(ln) + ': ' : '') + steps.join(', then ') + '.');
    });
    return;
  }
  if (/^(H1|H2|H3|H4|P|LI|PRE|SUMMARY)$/.test(tag) || cls.contains('callout') || cls.contains('story') ||
      (node.parentElement && node.parentElement.classList.contains('matrix'))) {
    push(node, cellText(node)); return;
  }
  // Element with its own loose text (e.g. "<b>Q1.</b> question…"): read it as one block, minus controls & hidden answers
  if ([...node.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) {
    const c = node.cloneNode(true);
    c.querySelectorAll('textarea,input,select,button,script,style,details:not([open])').forEach(x => x.remove());
    push(node, c.textContent); return;
  }
  const kids = [...node.children];
  if (kids.length) kids.forEach(walk); else push(node, cellText(node));
}

// ---------- player UI ----------
function bar(){
  let b = document.getElementById('readerBar');
  if (b) return b;
  b = document.createElement('div');
  b.id = 'readerBar'; b.className = 'reader-bar'; b.setAttribute('role','region'); b.setAttribute('aria-label','Read aloud player');
  b.innerHTML = `<button class="rb" id="rbPrev" aria-label="Previous section">${ICON('skipBack',18)}</button>
    <button class="rb main" id="rbPlay" aria-label="Pause">${ICON('pause',18)}</button>
    <button class="rb" id="rbNext" aria-label="Next section">${ICON('skipFwd',18)}</button>
    <div class="rb-info"><b id="rbTitle"></b><span id="rbPos"></span><div class="rb-track"><i id="rbTrack"></i></div></div>
    <button class="rb" id="rbClose" aria-label="Stop reading">${ICON('close',18)}</button>`;
  document.body.appendChild(b);
  b.querySelector('#rbPrev').onclick = () => jump(idx - 1);
  b.querySelector('#rbNext').onclick = () => jump(idx + 1);
  b.querySelector('#rbPlay').onclick = () => playing ? pause() : play(idx);
  b.querySelector('#rbClose').onclick = () => stop();
  return b;
}
function updateBar(){
  const b = bar();
  b.classList.add('show');
  document.body.classList.add('reading-on');
  b.querySelector('#rbPlay').innerHTML = ICON(playing ? 'pause' : 'play', 18);
  b.querySelector('#rbTrack').style.width = (items.length ? Math.round((Math.min(idx+1, items.length)) / items.length * 100) : 0) + '%';
  b.querySelector('#rbPlay').setAttribute('aria-label', playing ? 'Pause' : 'Play');
  b.querySelector('#rbTitle').textContent = title;
  b.querySelector('#rbPos').textContent = `Section ${Math.min(idx+1, items.length)} of ${items.length} · British English · ${rateLabel()}`;
}
function highlight(i){
  document.querySelectorAll('.reading').forEach(e => e.classList.remove('reading'));
  const it = items[i]; if (!it || !it.el) return;
  it.el.classList.add('reading');
  const r = it.el.getBoundingClientRect();
  if (r.top < 70 || r.bottom > window.innerHeight - 150) it.el.scrollIntoView({block:'center', behavior:'smooth'});
}
function rateLabel(){ return cfg.rate < 0.95 ? 'slower' : cfg.rate > 1.05 ? 'faster' : 'normal pace'; }

// ---------- playback ----------
let webVoice = null;
function pickWebVoice(){
  if (!window.speechSynthesis) return null;
  const vs = speechSynthesis.getVoices().filter(v => /^en[-_]GB/i.test(v.lang));
  return vs.find(v => v.name === cfg.voice) || vs.find(v => v.localService) || vs[0] || null;
}
function webSpeak(i, g){
  if (g !== gen || i >= items.length) { if (g === gen) finished(); return; }
  idx = i; highlight(i); updateBar();
  const u = new SpeechSynthesisUtterance(items[i].text);
  u.lang = 'en-GB'; u.rate = cfg.rate; u.pitch = 1;
  webVoice = webVoice || pickWebVoice(); if (webVoice) u.voice = webVoice;
  u.onend = () => { if (g === gen && playing) webSpeak(i + 1, g); };
  u.onerror = () => { if (g === gen && playing) webSpeak(i + 1, g); };
  speechSynthesis.speak(u);
}
function play(from){
  if (!items.length) return;
  idx = Math.max(0, Math.min(from, items.length - 1));
  playing = true; gen++;
  const n = native();
  if (n) {
    const st = n.getStatus();
    if (st === -1) { playing = false; window.toast && toast('Text-to-speech is not available on this device'); return; }
    if (st === 2) { window.toast && toast('British English voice not installed – opening voice settings'); n.installVoiceData(); }
    n.setRate(cfg.rate);
    n.speakChunks(JSON.stringify(items.map(x => x.text)), idx, 'g' + gen + '_');
    highlight(idx); updateBar();
  } else if (window.speechSynthesis) {
    speechSynthesis.cancel(); webSpeak(idx, gen);
  } else {
    playing = false; window.toast && toast('Read aloud is not supported here');
  }
  updateBar();
}
function pause(){
  playing = false; gen++;
  if (native()) native().stop(); else if (window.speechSynthesis) speechSynthesis.cancel();
  updateBar();
}
function jump(i){
  if (i < 0 || i >= items.length) return;
  if (playing) play(i); else { idx = i; highlight(i); updateBar(); }
}
function finished(){
  playing = false; idx = items.length - 1; updateBar();
  document.querySelectorAll('.reading').forEach(e => e.classList.remove('reading'));
  const nb = document.getElementById('doneBtn');
  window.toast && toast(nb ? 'Finished reading. Tap “Mark complete” to continue.' : 'Finished reading');
}
function stop(){
  gen++; playing = false;
  if (native()) native().stop(); else if (window.speechSynthesis) speechSynthesis.cancel();
  document.querySelectorAll('.reading').forEach(e => e.classList.remove('reading'));
  const b = document.getElementById('readerBar'); if (b) b.classList.remove('show');
  document.body.classList.remove('reading-on');
  items = []; idx = 0;
}

// ---------- shared speech engine (used by the lecture player) ----------
let sgen = 0, sh = null;
function sStop(){ sgen++; sh = null; if (native()) native().stop(); else if (window.speechSynthesis) speechSynthesis.cancel(); }
window.Speech = {
  status(){ if (native()) return native().getStatus(); return window.speechSynthesis ? 1 : -1; },
  get rate(){ return cfg.rate; },
  /** Speak texts[start..]; h = {onStart(i), onEnd()}. "[[pause:ms]]" items are silent gaps. */
  speak(texts, start, h){
    if (items.length) stop();
    sgen++; const g = sgen; sh = Object.assign({ total: texts.length }, h);
    const n = native();
    if (n) {
      if (n.getStatus() === 2) n.installVoiceData();
      n.setRate(cfg.rate); n.speakChunks(JSON.stringify(texts), start, 's' + g + '_');
      return true;
    }
    if (!window.speechSynthesis) return false;
    speechSynthesis.cancel();
    const step = i => {
      if (g !== sgen) return;
      if (i >= texts.length) { const hh = sh; sh = null; hh && hh.onEnd && hh.onEnd(); return; }
      sh.onStart && sh.onStart(i);
      const pm = /^\[\[pause:(\d+)\]\]$/.exec(texts[i]);
      if (pm) { setTimeout(() => step(i + 1), +pm[1]); return; }
      const u = new SpeechSynthesisUtterance(texts[i]);
      u.lang = 'en-GB'; u.rate = cfg.rate; u.pitch = 1;
      webVoice = webVoice || pickWebVoice(); if (webVoice) u.voice = webVoice;
      u.onend = () => step(i + 1); u.onerror = () => step(i + 1);
      speechSynthesis.speak(u);
    };
    step(start);
    return true;
  },
  stop: sStop
};

// Events from native TTS: ids look like "g<gen>_<index>" (reader) or "s<gen>_<index>" (lecture)
window.ttsEvent = function(type, id){
  if (type === 'status') return;
  const sm = /^s(\d+)_(\d+)$/.exec(id || '');
  if (sm) {
    if (+sm[1] !== sgen || !sh) return;
    const i = +sm[2];
    if (type === 'start') sh.onStart && sh.onStart(i);
    else if ((type === 'done' || type === 'error') && i === sh.total - 1) { const hh = sh; sh = null; hh.onEnd && hh.onEnd(); }
    return;
  }
  const m = /^g(\d+)_(\d+)$/.exec(id || ''); if (!m || +m[1] !== gen) return;
  const i = +m[2];
  if (type === 'start') { idx = i; highlight(i); updateBar(); }
  else if ((type === 'done' || type === 'error') && i === items.length - 1) finished();
};

// ---------- public API ----------
window.Reader = {
  /** Read the given root elements (in order). */
  start(roots, heading){
    if (window.Lecture && Lecture.isActive()) Lecture.stop();
    stop();
    title = heading || 'Read aloud';
    (Array.isArray(roots) ? roots : [roots]).filter(Boolean).forEach(walk);
    if (!items.length) { window.toast && toast('Nothing to read on this page'); return; }
    play(0);
  },
  stop, pause,
  isActive(){ return items.length > 0; },
  get rate(){ return cfg.rate; },
  setRate(r){ cfg.rate = r; saveCfg(); if (native()) native().setRate(r); if (playing) play(idx); else if (items.length) updateBar(); },
  get voice(){ return cfg.voice; },
  setVoice(v){ cfg.voice = v; saveCfg(); webVoice = null; if (native()) native().setVoice(v); },
  voices(){
    if (native()) { try { return JSON.parse(native().getVoices()); } catch(e) { return []; } }
    return window.speechSynthesis ? speechSynthesis.getVoices().filter(v => /^en[-_]GB/i.test(v.lang)).map(v => v.name) : [];
  },
  status(){
    if (native()) return native().getStatus();
    return window.speechSynthesis ? 1 : -1;
  },
  installVoice(){ if (native()) native().installVoiceData(); },
  sample(){
    const d = document.createElement('div');
    d.innerHTML = '<p>Hello. This is the British English reader for Business Analysis Academy, speaking at your chosen pace. A business analyst asks why before what, and what before how.</p>';
    stop(); title = 'Voice sample';
    walk(d.firstChild); play(0);
  },
  _items(){ return items.map(x => x.text); },
  /** Build speakable chunks [{el,text}] from elements without starting playback. */
  chunks(roots){
    const saved = items; items = [];
    (Array.isArray(roots) ? roots : [roots]).filter(Boolean).forEach(walk);
    const out = items; items = saved; return out;
  },
  speakable
};
// Apply saved settings once the native engine is available
if (native()) { try { native().setRate(cfg.rate); if (cfg.voice) native().setVoice(cfg.voice); } catch(e) {} }
if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { webVoice = null; };
})();

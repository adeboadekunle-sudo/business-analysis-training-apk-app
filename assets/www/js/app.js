(function(){
'use strict';
const $ = s => document.querySelector(s);
const view = $('#view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------- storage ----------
const KEY = 'ba_academy_v1';
let S = {lessons:{}, phases:{}, ex:{}, quiz:{}, moscow:null, last:null, theme:null};
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} };

window.toast = toast;
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),1600); }

// ---------- theme ----------
const isDark = () => S.theme ? S.theme==='dark' : matchMedia('(prefers-color-scheme: dark)').matches;
let coverUp = true;
function applyTheme(){
  if(S.theme) document.documentElement.setAttribute('data-theme',S.theme); else document.documentElement.removeAttribute('data-theme');
  const dark = isDark();
  $('#themeBtn').innerHTML = ICON(dark ? 'sun' : 'moon', 20);
  const bar = getComputedStyle(document.documentElement).getPropertyValue('--toolbar').trim() || (dark ? '#222428' : '#FFFFFF');
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = bar;
  try { if (window.AndroidUI) AndroidUI.setSystemBars(coverUp ? '#0E2A47' : bar, coverUp ? false : !dark); } catch(e) {}
}
applyTheme();
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme); } catch(e) {}
$('#themeBtn').onclick = () => { S.theme = isDark() ? 'light' : 'dark'; save(); applyTheme(); };
$('#backBtn').innerHTML = ICON('back', 22);
$('#brandMark').innerHTML = LOGO(28);
document.querySelectorAll('#tabs button').forEach(b => { b.innerHTML = ICON(b.dataset.i, 22) + `<span>${b.textContent}</span>`; });

// ---------- content helpers ----------
const clean = h => String(h)
  .replace(/🔴/g,'<span class="rag r">Red</span>').replace(/🟠/g,'<span class="rag a">Amber</span>').replace(/🟢/g,'<span class="rag g">Green</span>')
  .replace(/✅️?/g,'<span class="mk ok">✓</span>').replace(/⚠️?/g,'<span class="mk warn">!</span>').replace(/❌/g,'<span class="mk bad">✕</span>')
  .replace(/👉\s*/g,'').replace(/⭐\s*/g,'').replace(/✍️\s*/g,'').replace(/🏆\s*/g,'');
const plain = t => String(t).replace(/[⭐✍️🏆]️?\s*/gu,'').trim();
const pad = n => String(n).padStart(2,'0');
const listenBtn = `<button class="btn ghost listen-btn" id="listenBtn" aria-label="Listen to this page read aloud">${ICON('volume',16)}Listen</button>`;
const row = (go, tile, meta, t, s, extra='') => `<div class="li" data-go="${go}">${tile}<div class="body">${meta?`<div class="meta">${meta}</div>`:''}<div class="t">${t}</div>${s?`<div class="s">${s}</div>`:''}${extra}</div><span class="chev">${ICON('chev',18)}</span></div>`;
const iconTile = (name, cls='') => `<div class="tile ${cls}">${ICON(name,19)}</div>`;

// ---------- progress helpers ----------
const totalLessons = () => MODULES.reduce((n,m)=>n+m.lessons.length,0);
const doneLessons = () => Object.keys(S.lessons).length;
const modDone = m => m.lessons.filter((_,i)=>S.lessons[m.id+':'+i]).length;
const totalPhases = () => CASES.reduce((n,c)=>n+c.phases.length,0);
const casePct = c => Math.round(c.phases.filter((_,i)=>S.phases[c.id+':'+i]).length / c.phases.length * 100);
const overallPct = () => Math.round((doneLessons()+Object.keys(S.phases).length) / (totalLessons()+totalPhases()) * 100);
const bar = p => `<div class="progress"><i style="width:${p}%"></i></div>`;

// ---------- router ----------
const routes = {};
function go(h){ location.hash = '#/' + h; }
function setTitle(t, back){ $('#title').textContent = t; $('#backBtn').style.display = back ? 'flex' : 'none'; $('#brand').style.display = back ? 'none' : 'flex'; }
function setTab(r){ document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on', b.dataset.r===r)); }
// Study time tracking (for the learning log). Counts time on learning pages, capped per visit.
const STUDY = /^(module|course|case|lecture|skill|quiz|mock|cards|oral|output|tool)$/;
let visit = null;
function logTime(){
  if (!visit) return;
  const secs = Math.min(1200, Math.round((Date.now() - visit.t) / 1000));
  if (STUDY.test(visit.r) && secs >= 5) { S.time = S.time || {}; const d = new Date().toISOString().slice(0, 10); S.time[d] = (S.time[d] || 0) + secs; save(); }
  visit = null;
}
document.addEventListener('visibilitychange', () => { if (document.hidden) logTime(); else visit = { r: (location.hash.replace(/^#\/?/, '') || 'home').split('/')[0], t: Date.now() }; });
function render(){
  logTime(); visit = { r: (location.hash.replace(/^#\/?/, '') || 'home').split('/')[0], t: Date.now() };
  if (window.Reader && Reader.isActive()) Reader.stop();
  if (window.Lecture) Lecture.stop();
  const parts = (location.hash.replace(/^#\/?/,'') || 'home').split('/');
  const fn = routes[parts[0]] || routes.home;
  fn(...parts.slice(1));
  Notes.mount(view);
  window.scrollTo(0,0);
  const lb = document.getElementById('listenBtn');
  if (lb) lb.onclick = () => {
    const h = view.querySelector('.title-row h2');
    const lesson = view.querySelector('.lesson');
    const roots = lesson ? [h, lesson] : [h, ...view.querySelectorAll('.card')];
    Reader.start(roots, $('#title').textContent + ' – ' + (h ? h.textContent : ''));
  };
}
window.addEventListener('hashchange', render);
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => go(b.dataset.r));
$('#backBtn').onclick = () => history.back();
window.appBack = function(){
  const h = location.hash.replace(/^#\/?/,'');
  if (h && h !== 'home') { history.back(); return true; }
  return false;
};
view.addEventListener('click', e => {
  const ex = e.target.closest('[data-ext]');
  if (ex) { Lecture.openExternal(ex.dataset.ext); return; }
  const el = e.target.closest('[data-go]');
  if (el) go(el.dataset.go);
});

// ---------- HOME ----------
routes.home = function(){
  setTitle(APP_NAME, false); setTab('home');
  const p = overallPct();
  const last = S.last;
  const qBest = Object.values(S.quiz).length ? Math.max(...Object.values(S.quiz)) : 0;
  view.innerHTML = `
  <div class="dash">
    <div class="dash-top">
      <div class="eyebrow">Your learning</div>
      <h2>${p ? 'Your progress' : 'Welcome'}</h2>
      <p class="small muted" style="margin:0">Learn the craft, then practise end to end on realistic projects.</p>
      <div class="meter-row"><div class="progress"><i style="width:${p}%"></i></div><b>${p}%</b></div>
    </div>
    <div class="dash-stats">
      <div><b>${doneLessons()}<span class="muted" style="font-size:12px">/${totalLessons()}</span></b><span>Lessons</span></div>
      <div><b>${COURSE.filter(c => Study.outStatus(c) === 'done').length}<span class="muted" style="font-size:12px">/${COURSE.length}</span></b><span>Outputs</span></div>
      <div><b>${Math.max(qBest, ...(S.mocks || []).map(m => m.pct))}%</b><span>Best exam score</span></div>
    </div>
  </div>
  ${last ? `<div class="list">${row(last.go, iconTile('resume','accent'), 'Continue where you left off', esc(plain(last.label)), '')}</div>` : ''}
  <div class="section-title">Sample projects <a href="javascript:void 0" data-go="projects">See all ${CASES.length}</a></div>
  <div class="list">${CASES.slice(0,3).map(caseRow).join('')}</div>
  <div class="section-title">Quick access</div>
  <div class="list">
    ${row('course/1', iconTile('book','accent'), '', 'Business analysis course', `${COURSE.length} modules with practical outputs`)}
    ${row('exams', iconTile('award','accent'), '', 'Exam preparation', 'BCS, IIBA, AgileBA and PMI-PBA guides and timed mocks')}
    ${row('lectures', iconTile('video','accent'), '', 'Video lectures', `${totalLessons()+totalPhases()} narrated lectures with captions`)}
    ${row('skills', iconTile('award'), '', 'Skills a BA needs', `${SKILLS.length} skills with how to apply them · rate yourself`)}
    ${row('module/m1/0', iconTile('target'), '', 'Start with the foundations', 'What business analysts do and why it matters')}
    ${row('quiz', iconTile('quiz'), '', 'Quiz', `${QUIZ.length} questions · best ${qBest}%`)}
    ${row('templates', iconTile('file'), '', 'Templates', `${TEMPLATES.length} ready-to-copy BA templates`)}
    ${row('glossary', iconTile('list'), '', 'Glossary', `${GLOSSARY.length} terms`)}
  </div>
  <div class="section-title">Suggested learning path</div>
  <div class="panel small">
    <ol style="margin:0;padding-left:18px;line-height:1.6">
      <li><b>Foundations</b>: foundations, strategy, planning, stakeholders, elicitation, requirements</li>
      <li>Project: <b>CRM Implementation</b> (beginner-friendly, full lifecycle)</li>
      <li><b>Modelling &amp; improvement</b>: process modelling, process improvement &amp; automation, use cases &amp; data, integration</li>
      <li>Projects: <b>Invoice Processing Automation</b> and <b>ERP Finance &amp; Procurement</b></li>
      <li><b>Agile &amp; product</b>: Agile BA, UX &amp; product discovery</li>
      <li>Projects: <b>Mobile Banking App</b> and <b>Patient Booking</b></li>
      <li><b>Value &amp; control</b>: business case, decision &amp; risk, traceability, UAT &amp; transition</li>
      <li>Projects: <b>Data &amp; BI Platform</b> and <b>Cloud Migration</b></li>
      <li><b>Procurement</b> module, then the <b>IT Service Tender</b> project</li>
      <li><b>AI for BAs</b>: Prompting &amp; AI, then AI Engineering (try the AI prompt builder in Tools)</li>
      <li>Data &amp; SQL and Career modules, the full exam and all exercises</li>
    </ol></div>`;
};

function caseRow(c){
  const p = casePct(c);
  const tile = `<div class="tile" style="color:${c.color};background:color-mix(in srgb,${c.color} 12%,var(--surface));border-color:transparent">${ICON(CASE_ICON[c.id]||'folder',19)}</div>`;
  const meta = [c.domain, c.level, c.phases.length+' phases'].filter(Boolean).map(esc).join(' · ');
  return row(`case/${c.id}/0`, tile, meta, esc(c.title), esc(c.tagline), p ? bar(p) : '');
}

// ---------- LEARN ----------
const GROUPS = [
  ['Foundations & practice', ['m1','m28','m2','m22','m15','m3','m4','m5']],
  ['Modelling & design', ['m6','m16','m7','m19','m26']],
  ['Agile & product', ['m8','m23','m17']],
  ['Value & control', ['m9','m27','m18','m10','m11']],
  ['Certification frameworks', ['m24','m25','m12']],
  ['Data & AI', ['m13','m20','m21']],
  ['Career', ['m14']]
];
function moduleRow(m){
  const i = MODULES.indexOf(m), d = modDone(m), n = m.lessons.length;
  const tile = d===n ? `<div class="tile done">${ICON('check',18)}</div>` : `<div class="tile${d?' accent':''}">${pad(i+1)}</div>`;
  const meta = `Module ${pad(i+1)} · ${esc(m.level)} · ${m.mins} min · ${d}/${n} lessons`;
  return row(`module/${m.id}/0`, tile, meta, esc(m.title), esc(m.summary), d && d<n ? bar(d/n*100) : '');
}
routes.learn = function(){
  setTitle('Learn', false); setTab('learn');
  const placed = new Set(GROUPS.flatMap(g=>g[1]));
  const extra = MODULES.filter(m=>!placed.has(m.id)).map(m=>m.id);
  const groups = extra.length ? GROUPS.concat([['More', extra]]) : GROUPS;
  const outs = COURSE.filter(c => Study.outStatus(c) === 'done').length;
  view.innerHTML = `<div class="page-head"><div class="eyebrow">Course</div><h2>Business analysis course</h2>
    <div class="small muted">${COURSE.length} modules, each ending with a practical output · aligned to BCS, IIBA, AgileBA and PMI-PBA</div></div>
    <div class="list">${COURSE.map(Study.courseRow).join('')}</div>
    <div class="list">${row('notes', iconTile('pen','accent'), 'Your work', 'My notes', `${Notes.count()} pages with notes · search, copy or share`)}${row('portfolio', iconTile('file','accent'), 'Your work', 'Practical output portfolio', `${outs}/${COURSE.length} outputs complete · copy or share`)}</div>
    <div class="section-title">Watch, practise and develop</div>
    <div class="list">${row('lectures', iconTile('video','accent'), 'Watch & listen', 'Video lectures', `Every lesson as a narrated lecture · about ${Math.round(MODULES.reduce((a,m)=>a+m.lessons.reduce((b,l)=>b+Lecture.estimateMs(l.html),0),0)/3600000)} hours`)}${row('skills', iconTile('award'), 'Competency framework', 'Skills a BA needs', `${SKILLS.length} skills · how to apply them · self-assessment`)}</div>
    <div class="page-head" style="margin-top:22px"><div class="eyebrow">Topic library</div><h2>All topics</h2>
    <div class="small muted">${MODULES.length} topic modules · ${totalLessons()} lessons · ${doneLessons()} completed. The course draws its units from here.</div></div>` +
    groups.map(([g, ids]) => `<div class="section-title">${esc(g)}</div><div class="list">${ids.map(id=>MODULES.find(m=>m.id===id)).filter(Boolean).map(moduleRow).join('')}</div>`).join('');
};

routes.module = function(id, li){
  const m = MODULES.find(x=>x.id===id); if(!m) return go('learn');
  const i = Math.min(+li||0, m.lessons.length-1), L = m.lessons[i];
  const idx = MODULES.indexOf(m);
  setTitle(m.title, true); setTab('learn');
  S.last = {go:`module/${id}/${i}`, label:`${m.title} – ${L.title}`}; save();
  const k = id+':'+i, done = !!S.lessons[k];
  const next = i < m.lessons.length-1 ? `module/${id}/${i+1}` : (MODULES[idx+1] ? `module/${MODULES[idx+1].id}/0` : 'learn');
  view.innerHTML = `
  <div class="phase-nav">${m.lessons.map((l,j)=>`<button class="chip ${j===i?'on':''} ${S.lessons[id+':'+j]?'done':''}" data-go="module/${id}/${j}">${j+1}. ${esc(l.title)}</button>`).join('')}</div>
  <div class="eyebrow">Module ${pad(idx+1)} · Lesson ${i+1} of ${m.lessons.length}</div>
  <div class="title-row"><h2>${esc(L.title)}</h2></div>
  <div class="page-actions">${Lecture.watchButton('module', id, i)}${listenBtn}</div>
  ${Notes.bar()}
  <div class="lesson">${clean(L.html)}</div>
  ${Notes.slot(`L:${id}:${i}`)}
  <div class="btns">
    ${i>0?`<button class="btn ghost" data-go="module/${id}/${i-1}">${ICON('prev',16)}Previous</button>`:''}
    <button class="btn" id="doneBtn">${done?`${ICON('check',16)}Completed · Next`:'Mark complete'}${ICON('next',16)}</button>
  </div>
  ${skillsForModule(m.id).length ? `<div class="section-title">Skills you’ll build</div>${skillChips(skillsForModule(m.id))}` : ''}
  <div class="section-title">Further watching</div>
  <div class="list yt">${Lecture.watchLinks(m.id, m.title).map(w=>`<div class="li" data-ext="${esc(w.url)}">${iconTile('play')}<div class="body"><div class="t">${esc(w.q.charAt(0).toUpperCase()+w.q.slice(1))}</div><div class="s">YouTube search · opens outside the app</div></div><span class="chev">${ICON('external',16)}</span></div>`).join('')}</div>`;
  $('#doneBtn').onclick = () => { S.lessons[k]=1; save(); if(i===m.lessons.length-1) toast('Module complete'); go(next); };
  enhanceChips();
};

function enhanceChips(){ const on=document.querySelector('.chip.on'); if(on) on.scrollIntoView({inline:'center',block:'nearest'}); }

// ---------- PROJECTS ----------
routes.projects = function(){
  setTitle('Projects', false); setTab('projects');
  view.innerHTML = `<div class="page-head"><div class="eyebrow">Case studies</div><h2>End-to-end sample projects</h2>
  <div class="small muted">Follow each project from problem to benefits. Every phase shows the techniques and deliverables used, with exercises and model answers at the end.</div></div>
  <div class="list">${CASES.map(caseRow).join('')}</div>
  <div class="section-title">How to use these projects</div>
  <div class="panel small"><ol style="padding-left:18px;margin:0;line-height:1.6">
  <li>Read the brief, then pause and try to list the stakeholders yourself.</li>
  <li>Compare your thinking with the phase content.</li><li>Attempt the exercises before revealing the model answers.</li>
  <li>Recreate the key deliverables (BRD, BPMN, business case) as portfolio pieces.</li></ol></div>`;
};

routes.case = function(id, pi){
  const c = CASES.find(x=>x.id===id); if(!c) return go('projects');
  setTitle(c.title, true); setTab('projects');
  const isEx = pi === 'ex';
  const i = isEx ? -1 : Math.min(+pi||0, c.phases.length-1);
  S.last = {go:`case/${id}/${isEx?'ex':i}`, label:`${c.title} – ${isEx?'Exercises':plain(c.phases[i].title)}`}; save();
  const chips = c.phases.map((p,j)=>`<button class="chip ${j===i?'on':''} ${S.phases[id+':'+j]?'done':''}" data-go="case/${id}/${j}">${esc(plain(p.title))}</button>`).join('')
    + `<button class="chip ${isEx?'on':''}" data-go="case/${id}/ex">Exercises</button>`;
  let body;
  if (isEx) {
    body = `<div class="eyebrow">${esc(c.title)}</div><div class="title-row"><h2>Exercises</h2>${listenBtn}</div><p class="muted small">Write your answer first, then reveal the model answer.</p>` +
      c.exercises.map((e,j)=>{ const k=id+':'+j; return `<div class="card"><b>Q${j+1}.</b> ${e.q}
        <textarea rows="3" data-ex="${k}" placeholder="Your answer…" style="margin-top:8px">${esc(S.ex[k]||'')}</textarea>
        <details><summary>Show model answer</summary><div>${clean(e.a)}</div></details></div>`; }).join('') +
      `<button class="btn ghost block" data-go="projects">${ICON('prev',16)}Back to projects</button>`;
  } else {
    const P = c.phases[i], k = id+':'+i, done = !!S.phases[k];
    const next = i < c.phases.length-1 ? `case/${id}/${i+1}` : `case/${id}/ex`;
    const head = i===0 ? `<div class="case-head" style="--cc:${c.color}"><div class="tile">${ICON(CASE_ICON[c.id]||'folder',20)}</div><div><h2>${esc(c.title)}</h2><p>${esc(c.org)}</p></div></div>
      ${T(['Item','Detail'],c.facts)}
      ${skillsForCase(c.id).length ? `<div class="small muted" style="margin:10px 0 4px;font-weight:600">Skills applied in this project</div>${skillChips(skillsForCase(c.id))}` : ''}` : '';
    body = `${head}<div class="eyebrow">Phase ${i+1} of ${c.phases.length}</div><div class="title-row"><h2>${esc(plain(P.title))}</h2></div>
      <div class="page-actions">${Lecture.watchButton('case', id, i)}${listenBtn}</div>
      ${Notes.bar()}
      <div class="lesson">${clean(P.html)}</div>
      ${Notes.slot(`P:${id}:${i}`)}
      <div class="btns">${i>0?`<button class="btn ghost" data-go="case/${id}/${i-1}">${ICON('prev',16)}Previous</button>`:''}
      <button class="btn" id="doneBtn">${done?`${ICON('check',16)}Done · Next`:'Mark done'}${ICON('next',16)}</button></div>`;
    setTimeout(()=>{ $('#doneBtn').onclick = () => { S.phases[k]=1; save(); go(next); }; });
  }
  view.innerHTML = `<div class="phase-nav">${chips}</div>${body}`;
  view.querySelectorAll('textarea[data-ex]').forEach(t => t.oninput = () => { S.ex[t.dataset.ex]=t.value; save(); });
  enhanceChips();
};

// ---------- QUIZ ----------
let Q = null;
const cats = () => [...new Set(QUIZ.map(q=>q.c))];
routes.quiz = function(mode){
  setTab('exams');
  if (mode === 'run' && Q) return quizQuestion();
  if (mode === 'result' && Q) return quizResult();
  setTitle('Practice by topic', true);
  const qrow = (id, icon, t, s) => `<div class="li" id="${id}">${iconTile(icon)}<div class="body"><div class="t">${t}</div><div class="s">${s}</div></div><span class="chev">${ICON('chev',18)}</span></div>`;
  view.innerHTML = `<div class="page-head"><div class="eyebrow">Assessment</div><h2>Test your knowledge</h2>
    <div class="small muted">${QUIZ.length} questions across ${cats().length} topics, each with an explanation.</div></div>
  <div class="list">
    ${qrow('qMixed','shuffle','Mixed quiz',`15 random questions · best ${S.quiz.Mixed||0}%`)}
    ${qrow('qAll','award','Full exam',`All ${QUIZ.length} questions · best ${S.quiz.All||0}%`)}
  </div>
  <div class="section-title">By topic</div>
  <div class="list">${cats().map(c=>{ const n=QUIZ.filter(q=>q.c===c).length, b=S.quiz[c]||0;
    return `<div class="li" data-cat="${esc(c)}"><div class="body"><div class="t">${esc(c)}</div><div class="s">${n} questions</div></div>${b?`<span class="badge">${b}%</span>`:''}<span class="chev">${ICON('chev',18)}</span></div>`; }).join('')}</div>`;
  $('#qMixed').onclick = () => startQuiz('Mixed', shuffle(QUIZ.slice()).slice(0,15));
  $('#qAll').onclick = () => startQuiz('All', shuffle(QUIZ.slice()));
  view.querySelectorAll('[data-cat]').forEach(el => el.onclick = () => startQuiz(el.dataset.cat, shuffle(QUIZ.filter(q=>q.c===el.dataset.cat))));
};
function shuffle(a){ for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
function startQuiz(name, qs){ Q = {name, qs, i:0, score:0, answers:[]}; go('quiz/run'); }
function quizQuestion(){
  const q = Q.qs[Q.i];
  setTitle(`${Q.name === 'All' ? 'Full exam' : Q.name === 'Mixed' ? 'Mixed quiz' : Q.name}`, true);
  view.innerHTML = `<div class="row small muted"><span class="eyebrow" style="flex:1">Question ${Q.i+1} of ${Q.qs.length}</span><span class="eyebrow">Score ${Q.score}</span></div>${bar(Q.i/Q.qs.length*100)}
  <div style="margin-top:14px"><span class="badge">${esc(q.c)}</span></div><h3 style="margin-top:8px;font-size:17px;line-height:1.4">${esc(q.q)}</h3>
  <div id="opts">${q.o.map((o,j)=>`<button class="opt" data-j="${j}"><span class="k">${'ABCD'[j]}</span><span>${esc(o)}</span></button>`).join('')}</div><div id="fb"></div>`;
  view.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (Q.answers[Q.i] !== undefined) return;
    const j = +b.dataset.j; Q.answers[Q.i] = j;
    const ok = j === q.a; if (ok) Q.score++;
    view.querySelectorAll('.opt').forEach((x,xi)=>{ if(xi===q.a) x.classList.add('right'); else if(xi===j) x.classList.add('wrong'); });
    const last = Q.i === Q.qs.length-1;
    $('#fb').innerHTML = `<div class="callout ${ok?'tip':'warn'}"><b>${ok?'Correct':'Not quite'}</b>${esc(q.w)}</div>
      <button class="btn block" id="nextQ">${last?'See results':'Next question'}${ICON('next',16)}</button>`;
    $('#nextQ').onclick = () => { if(last){ go('quiz/result'); } else { Q.i++; quizQuestion(); window.scrollTo(0,0);} };
  });
}
function quizResult(){
  setTitle('Results', true);
  const pct = Math.round(Q.score/Q.qs.length*100);
  if (pct > (S.quiz[Q.name]||0)) { S.quiz[Q.name] = pct; save(); }
  const wrong = Q.qs.map((q,i)=>({q,a:Q.answers[i]})).filter(x=>x.a!==x.q.a);
  view.innerHTML = `<div class="dash"><div class="dash-top" style="text-align:center"><div class="eyebrow">${esc(Q.name==='All'?'Full exam':Q.name==='Mixed'?'Mixed quiz':Q.name)}</div>
    <div style="font-size:40px;font-weight:700;font-variant-numeric:tabular-nums;line-height:1.2;color:${pct>=80?'var(--ok)':pct>=60?'var(--warn)':'var(--bad)'}">${pct}%</div>
    <div class="small muted">${Q.score} of ${Q.qs.length} correct · ${pct>=80?'Excellent':pct>=60?'Good – review the questions you missed below':'Keep practising – revisit the related modules'}</div></div></div>
  ${wrong.length?`<div class="section-title">Review (${wrong.length})</div>`+wrong.map(x=>`<div class="card"><b>${esc(x.q.q)}</b>
    <p class="small" style="margin-bottom:4px"><span class="neg">Your answer: ${x.a===undefined?'—':esc(x.q.o[x.a])}</span><br><span class="pos">Correct: ${esc(x.q.o[x.q.a])}</span></p><p class="small muted" style="margin:0">${esc(x.q.w)}</p></div>`).join(''):''}
  <div class="btns"><button class="btn ghost" data-go="quiz">Quiz menu</button><button class="btn" id="retry">${ICON('reset',16)}Retry</button></div>`;
  $('#retry').onclick = () => startQuiz(Q.name, shuffle(Q.qs.slice()));
}

// ---------- TOOLS ----------
routes.tools = function(){
  setTitle('Tools', false); setTab('tools');
  const tools = [
    ['npv','calc','NPV, ROI & payback calculator','Build a business case cash flow'],
    ['tender','scale','Tender evaluation scorer','MEAT quality, price and social value scoring'],
    ['moscow','board','MoSCoW prioritisation board','Prioritise your requirements'],
    ['reqcheck','search','Requirement quality checker','Find ambiguous wording'],
    ['stake','users','Stakeholder grid builder','Place stakeholders on power and interest'],
    ['story','pen','User story builder','Generate a story with Gherkin criteria'],
    ['prompt','message','AI prompt builder','Build a structured prompt for BA tasks'],
  ];
  view.innerHTML = `<div class="page-head"><div class="eyebrow">Toolkit</div><h2>Interactive tools</h2></div>
   <div class="list">${tools.map(t=>row(`tool/${t[0]}`, iconTile(t[1]), '', t[2], t[3])).join('')}</div>
   <div class="section-title">Reference</div>
   <div class="list">${row('notes', iconTile('pen'), '', 'My notes', `${Notes.count()} pages with notes · search and export`)}${row('templates', iconTile('file'), '', 'Templates', `${TEMPLATES.length} ready-to-copy BA templates`)}${row('glossary', iconTile('list'), '', 'Glossary', `${GLOSSARY.length} terms`)}</div>
   <div class="section-title">Read aloud · British English</div>
   <div class="panel" id="ttsCard">
     <p class="small muted" style="margin-top:0">Tap <b>Listen</b> on any lesson, project phase or exercise page to hear it read in a British English voice. The section being read is highlighted.</p>
     <label>Pace</label>
     <select id="ttsRate"><option value="0.85">Slower</option><option value="1">Normal (recommended)</option><option value="1.15">Faster</option></select>
     <label>British voice</label><select id="ttsVoice"></select>
     <div id="ttsStatus" class="small" style="margin-top:8px"></div>
     <div class="btns"><button class="btn ghost" id="ttsSample">${ICON('play',14)}Play sample</button><button class="btn ghost" id="ttsStop">${ICON('stop',14)}Stop</button></div>
   </div>
   <div class="section-title">Appearance</div>
   <div class="panel"><label style="margin-top:0">Reading text size</label>${Notes.textBar()}<label>Theme</label>
     <select id="themeSel"><option value="">Match device</option><option value="light">Light</option><option value="dark">Dark</option></select></div>
   <div class="section-title">Data</div><button class="btn ghost block" id="reset">${ICON('reset',16)}Reset all progress</button>`;
  const ts = $('#themeSel'); ts.value = S.theme || ''; ts.onchange = () => { S.theme = ts.value || null; save(); applyTheme(); };
  const rateSel = $('#ttsRate'); rateSel.value = String(Reader.rate); if (!rateSel.value) rateSel.value = '1';
  rateSel.onchange = () => Reader.setRate(parseFloat(rateSel.value));
  const fillVoices = () => {
    const vs = Reader.voices(), sel = $('#ttsVoice'); if (!sel) return;
    sel.innerHTML = '<option value="">Automatic (best British voice)</option>' + vs.map(v=>`<option ${v===Reader.voice?'selected':''}>${esc(v)}</option>`).join('');
    const st = Reader.status();
    $('#ttsStatus').innerHTML = st === 1 ? `<span class="pos">British English voice ready${vs.length?` (${vs.length} available)`:''}</span>`
      : st === 2 ? '<span class="neg">British English voice data is not installed.</span> <a href="javascript:void 0" id="ttsInstall">Install it</a>'
      : st === 0 ? '<span class="muted">Starting the speech engine…</span>' : '<span class="neg">Text-to-speech is not available on this device.</span>';
    const ins = $('#ttsInstall'); if (ins) ins.onclick = () => Reader.installVoice();
  };
  $('#ttsVoice').onchange = e => Reader.setVoice(e.target.value);
  $('#ttsSample').onclick = () => Reader.sample();
  $('#ttsStop').onclick = () => Reader.stop();
  fillVoices(); setTimeout(fillVoices, 1200);
  $('#reset').onclick = () => { if(confirm('Reset all progress, notes and scores?')){ const th=S.theme; S={lessons:{},phases:{},ex:{},quiz:{},moscow:null,last:null,theme:th}; save(); toast('Progress reset'); } };
};

// ---------- SKILLS ----------
const ratings = () => (S.skills = S.skills || {});
const catOf = id => SKILL_CATS.find(c => c[0] === id) || SKILL_CATS[0];
function skillHtml(sk){
  const c = CASES.find(x => x.id === sk.example.c);
  const ph = c && c.phases[sk.example.p];
  return `<p><b>${esc(sk.summary)}</b></p>
  <h3>Why it matters</h3><p>${esc(sk.why)}</p>
  <h3>What good looks like</h3>${T(['Level','You can…'], [['Foundation', esc(sk.levels[0])], ['Practitioner', esc(sk.levels[1])], ['Expert', esc(sk.levels[2])]])}
  <h3>How to apply it</h3><ol>${sk.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
  <h3>Worked example${c ? ': ' + esc(c.title) : ''}</h3><div class="story">${esc(sk.example.t)}</div>
  ${ph ? `<p class="no-read small"><a href="javascript:void 0" data-go="case/${c.id}/${sk.example.p}">Open “${esc(plain(ph.title))}” in the ${esc(c.title)} project</a></p>` : ''}
  <h3>Common mistakes</h3><ul>${sk.pitfalls.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
  <h3>Practise it</h3><ul>${sk.practice.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
  <h3>Tools and techniques</h3><p>${esc(sk.tools)}</p>`;
}
const skillChips = list => `<div class="chips-row">${list.map(sk => `<button class="badge link" data-go="skill/${sk.id}">${esc(sk.name)}</button>`).join('')}</div>`;
const skillsForModule = id => SKILLS.filter(sk => sk.modules.includes(id));
const skillsForCase = id => SKILLS.filter(sk => sk.cases.includes(id));
const ratingTile = sk => { const r = ratings()[sk.id] || 0;
  return r ? `<div class="tile${r >= 3 ? ' done' : ' accent'}">${r}<span style="font-size:9px;opacity:.7">/4</span></div>` : `<div class="tile">${ICON(catOf(sk.cat)[2], 18)}</div>`; };

routes.skills = function(){
  setTitle('Skills', true); setTab('learn');
  const R = ratings(), rated = SKILLS.filter(sk => R[sk.id]);
  const catBars = SKILL_CATS.map(([id, name]) => {
    const list = SKILLS.filter(sk => sk.cat === id), r = list.filter(sk => R[sk.id]);
    const avg = r.length ? r.reduce((a, sk) => a + R[sk.id], 0) / r.length : 0;
    return `<div class="skbar"><div class="skbar-l"><span>${esc(name)}</span><b>${r.length ? avg.toFixed(1) + ' / 4' : '–'}</b></div><div class="progress"><i style="width:${avg / 4 * 100}%"></i></div></div>`;
  }).join('');
  const focus = rated.slice().sort((a, b) => R[a.id] - R[b.id]).filter(sk => R[sk.id] < 4).slice(0, 3);
  const focusHtml = rated.length < 5
    ? `<div class="callout"><b>Get your development plan</b>Rate yourself on at least five skills (open a skill and choose a level). We’ll then suggest the three to focus on next and the modules that build them.</div>`
    : `<div class="list">${focus.map(sk => { const m = MODULES.find(x => x.id === sk.modules[0]);
        return row(`skill/${sk.id}`, ratingTile(sk), `Focus area · you rated ${SKILL_LEVELS[R[sk.id]]}`, esc(sk.name), m ? `Start with: ${esc(m.title)}` : ''); }).join('')}</div>`;
  view.innerHTML = `<div class="page-head"><div class="eyebrow">Competency framework</div><h2>Skills a business analyst needs</h2>
    <div class="small muted">${SKILLS.length} skills in ${SKILL_CATS.length} groups. Each explains why it matters, what good looks like, step-by-step how to apply it, a worked example from the projects, and how to practise.</div></div>
    <div class="panel"><div class="row" style="justify-content:space-between"><b>Your skills profile</b><span class="small muted">${rated.length}/${SKILLS.length} rated</span></div>${catBars}</div>
    <div class="section-title">Focus next</div>${focusHtml}
    <div class="list">${row('lecture/skills/all/0', iconTile('video','accent'), 'Watch & listen', 'Skills lecture series', `All ${SKILLS.length} skills as narrated lectures`)}</div>
    ${SKILL_CATS.map(([id, name]) => `<div class="section-title">${esc(name)}</div><div class="list">${SKILLS.filter(sk => sk.cat === id).map(sk =>
      row(`skill/${sk.id}`, ratingTile(sk), R[sk.id] ? 'Self-rating: ' + SKILL_LEVELS[R[sk.id]] : 'Not rated yet', esc(sk.name), esc(sk.summary))).join('')}</div>`).join('')}
    <div class="section-title">What employers expect</div>
    ${T(['Career stage','Typical expectation'], [
      ['Junior / associate BA','Developing in listening, writing, requirements, modelling and tools; aware of the rest'],
      ['Business analyst','Proficient in requirements, listening, facilitation, writing, modelling, process and Agile; developing in business case, data and stakeholder influence'],
      ['Senior / lead BA','Proficient across all groups; expert in three or four, typically stakeholder influence, facilitation, business acumen and problem solving'],
      ['Product / strategic roles','Expert in business acumen, decision making, presenting and digital mindset']])}`;
};

routes.skill = function(id){
  const i = SKILLS.findIndex(sk => sk.id === id); if (i < 0) return go('skills');
  const sk = SKILLS[i], R = ratings(), cat = catOf(sk.cat);
  setTitle(sk.name, true); setTab('learn');
  S.last = { go: `skill/${id}`, label: `Skill – ${sk.name}` }; save();
  const mods = sk.modules.map(m => MODULES.find(x => x.id === m)).filter(Boolean);
  const cs = sk.cases.map(c => CASES.find(x => x.id === c)).filter(Boolean);
  const prev = SKILLS[i - 1], next = SKILLS[i + 1];
  view.innerHTML = `<div class="eyebrow">${esc(cat[1])} · Skill ${i + 1} of ${SKILLS.length}</div>
    <div class="title-row"><h2>${esc(sk.name)}</h2></div>
    <div class="page-actions"><button class="btn" data-go="lecture/skills/all/${i}">${ICON('video',16)}Watch lecture</button>${listenBtn}</div>
    <div class="panel"><div class="small" style="font-weight:600;margin-bottom:6px">Rate yourself</div>
      <div class="seg rate">${[1,2,3,4].map(n => `<button class="${R[id] === n ? 'on' : ''}" data-rate="${n}">${SKILL_LEVELS[n]}</button>`).join('')}</div>
      <div class="small muted" style="margin-top:-2px">Aware: know what it is · Developing: done it with help · Proficient: do it independently · Expert: coach others</div></div>
    ${Notes.bar()}
    <div class="lesson">${skillHtml(sk)}</div>
    ${Notes.slot(`K:${id}`)}
    <div class="section-title">Build this skill</div>
    <div class="list">${mods.map(m => row(`module/${m.id}/0`, `<div class="tile">${pad(MODULES.indexOf(m) + 1)}</div>`, 'Module', esc(m.title), esc(m.summary))).join('')}</div>
    <div class="section-title">Applied in these projects</div>
    <div class="list">${cs.map(caseRow).join('')}</div>
    <div class="btns">${prev ? `<button class="btn ghost" data-go="skill/${prev.id}">${ICON('prev',16)}Previous</button>` : ''}${next ? `<button class="btn ghost" data-go="skill/${next.id}">Next skill${ICON('next',16)}</button>` : `<button class="btn ghost" data-go="skills">All skills</button>`}</div>`;
  view.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => {
    const n = +b.dataset.rate; R[id] = R[id] === n ? 0 : n; if (!R[id]) delete R[id]; save();
    view.querySelectorAll('[data-rate]').forEach(x => x.classList.toggle('on', +x.dataset.rate === R[id]));
    toast(R[id] ? `Rated ${SKILL_LEVELS[R[id]]}` : 'Rating cleared');
  });
};
window.skillHtml = skillHtml;

routes.tool = function(t){ setTab('tools'); (TOOLS[t] || routes.tools)(); };
const fmt = n => (n<0?'−':'') + '£' + Math.abs(Math.round(n)).toLocaleString('en-GB');
const TOOLS = {};

TOOLS.npv = function(){
  setTitle('NPV / ROI calculator', true);
  const rows = [[180000,0],[95000,210000],[95000,260000],[95000,280000]];
  view.innerHTML = `<div class="eyebrow">Tool</div><h2>Business case calculator</h2><p class="small muted">Pre-filled with the CRM project. Edit costs and benefits per year.</p>
  <label>Discount rate (%)</label><input id="rate" type="number" value="8" step="0.5">
  <div class="tbl"><table style="min-width:0"><thead><tr><th>Year</th><th>Costs £</th><th>Benefits £</th></tr></thead><tbody id="cf"></tbody></table></div>
  <div class="btns"><button class="btn ghost" id="addY">${ICON('plus',16)}Add year</button><button class="btn ghost" id="rmY">Remove year</button></div>
  <div class="card" id="out" style="margin-top:12px"></div>`;
  const cf = $('#cf');
  const draw = () => { cf.innerHTML = rows.map((r,i)=>`<tr><td>${i}</td><td><input type="number" data-i="${i}" data-k="0" value="${r[0]}"></td><td><input type="number" data-i="${i}" data-k="1" value="${r[1]}"></td></tr>`).join('');
    cf.querySelectorAll('input').forEach(inp=>inp.oninput=()=>{rows[+inp.dataset.i][+inp.dataset.k]=+inp.value||0;calc();}); calc(); };
  const calc = () => {
    const r = (+$('#rate').value||0)/100; let npv=0, cum=0, payback=null, tc=0, tb=0;
    rows.forEach(([c,b],t)=>{ const net=b-c; npv+=net/Math.pow(1+r,t); tc+=c; tb+=b;
      const prev=cum; cum+=net; if(payback===null && cum>=0 && t>0){ payback = (t-1) + (-prev/net); } });
    const roi = tc ? (tb-tc)/tc*100 : 0;
    $('#out').innerHTML = `<div class="grid2"><div><div class="small muted">NPV</div><div class="kpi ${npv>=0?'pos':'neg'}">${fmt(npv)}</div></div>
      <div><div class="small muted">ROI</div><div class="kpi ${roi>=0?'pos':'neg'}">${roi.toFixed(1)}%</div></div>
      <div><div class="small muted">Payback</div><div class="kpi">${payback===null?'Not reached':payback.toFixed(1)+' yrs'}</div></div>
      <div><div class="small muted">Net benefit (undiscounted)</div><div class="kpi">${fmt(tb-tc)}</div></div></div>
      <p class="small muted">${npv>=0?'Positive NPV: the investment creates value at this discount rate.':'Negative NPV: benefits do not justify costs at this discount rate.'}</p>`;
  };
  $('#rate').oninput = calc;
  $('#addY').onclick = () => { rows.push([0,0]); draw(); };
  $('#rmY').onclick = () => { if(rows.length>2){ rows.pop(); draw(); } };
  draw();
};

TOOLS.tender = function(){
  setTitle('Tender evaluation', true);
  const bidders = [
    {n:'Alpha Digital', q:[3,4,4,5,5,5], price:9.40, sv:7},
    {n:'BlueRiver IT', q:[4,5,5,4,4,4], price:10.60, sv:6},
    {n:'CoreServe', q:[3,4,4,3,3,3], price:8.84, sv:5},
    {n:'Delta Systems', q:[3,4,1,3,3,3], price:9.10, sv:6}];
  const qs = [['Q1 Service desk',15],['Q2 EUC & devices',12],['Q3 Transition',12],['Q4 Security',8],['Q5 Improvement',8],['Q6 Account mgmt',5]];
  view.innerHTML = `<div class="eyebrow">Tool</div><h2>MEAT scoring model</h2><p class="small muted">Pre-filled with Lot 1 of the IT Service Tender project. Quality 60% (6 questions scored 0–5) · Price 30% (lowest ÷ bid) · Social value 10%. Any quality score ≤ 1 = excluded.</p>
  <div id="bids"></div><div class="card" id="res"></div>`;
  const draw = () => {
    $('#bids').innerHTML = bidders.map((b,bi)=>`<details ${bi===0?'open':''}><summary>${esc(b.n)}</summary><div>
      ${qs.map((q,qi)=>`<label>${q[0]} (${q[1]}%)</label><select data-b="${bi}" data-q="${qi}">${[0,1,2,3,4,5].map(s=>`<option ${s===b.q[qi]?'selected':''}>${s}</option>`).join('')}</select>`).join('')}
      <label>5-year price (£m)</label><input type="number" step="0.01" data-b="${bi}" data-f="price" value="${b.price}">
      <label>Social value score (0–10)</label><input type="number" min="0" max="10" data-b="${bi}" data-f="sv" value="${b.sv}"></div></details>`).join('');
    $('#bids').querySelectorAll('select').forEach(s=>s.onchange=()=>{bidders[+s.dataset.b].q[+s.dataset.q]=+s.value;calc();});
    $('#bids').querySelectorAll('input').forEach(s=>s.oninput=()=>{bidders[+s.dataset.b][s.dataset.f]=+s.value||0;calc();});
    calc();
  };
  const calc = () => {
    const valid = bidders.filter(b=>!b.q.some(s=>s<=1));
    const low = Math.min(...valid.map(b=>b.price).filter(p=>p>0));
    const res = bidders.map(b=>{ const qual = b.q.reduce((s,v,i)=>s+v/5*qs[i][1],0);
      const ex = b.q.some(s=>s<=1); const pr = ex||!b.price ? 0 : low/b.price*30; const sv=Math.min(10,Math.max(0,b.sv));
      return {n:b.n, qual, pr, sv, tot: ex?null:qual+pr+sv}; }).sort((a,b)=>(b.tot??-1)-(a.tot??-1));
    $('#res').innerHTML = `<b>Results</b>${T(['Bidder','Quality /60','Price /30','SV /10','Total'],res.map((r,i)=>[(r.tot!==null&&i===0?'<span class="badge" style="color:var(--ok)">Preferred</span> ':'')+esc(r.n),r.qual.toFixed(1),r.tot===null?'—':r.pr.toFixed(1),r.tot===null?'—':r.sv.toFixed(1),r.tot===null?'<span class="neg">Excluded</span>':'<b>'+r.tot.toFixed(1)+'</b>']))}`;
  };
  draw();
};

TOOLS.moscow = function(){
  setTitle('MoSCoW board', true);
  if (!S.moscow) S.moscow = [
    {t:'Auto-create leads from web form',p:'M'},{t:'Assign leads by territory',p:'M'},{t:'PDF quote from price book',p:'M'},
    {t:'SLA alert if lead not contacted in 4h',p:'S'},{t:'Sage order integration',p:'S'},{t:'Mobile app',p:'C'},{t:'AI lead scoring',p:'W'}];
  const L = {M:['Must have','tag-must'],S:['Should have','tag-should'],C:['Could have','tag-could'],W:['Won’t have (this time)','tag-wont']};
  const draw = () => {
    const n = S.moscow.length, m = S.moscow.filter(x=>x.p==='M').length;
    view.innerHTML = `<div class="eyebrow">Tool</div><h2>MoSCoW prioritisation</h2>
    <div class="row"><input id="newReq" placeholder="Add a requirement…"><button class="btn" id="add" style="flex:none">${ICON('plus',16)}Add</button></div>
    <p class="small ${n&&m/n>0.6?'neg':'muted'}">Musts: ${m}/${n} (${n?Math.round(m/n*100):0}%) ${n&&m/n>0.6?'– more than 60% Musts: challenge some!':'– guideline ≤ 60%'}</p>
    ${Object.keys(L).map(k=>`<div class="section-title ${L[k][1]}">${L[k][0]}</div>${S.moscow.map((x,i)=>x.p!==k?'':`<div class="card row" style="padding:8px 8px 8px 12px"><div style="flex:1;font-size:14px">${esc(x.t)}</div>
      <select data-i="${i}" style="width:auto">${Object.keys(L).map(o=>`<option ${o===x.p?'selected':''}>${o}</option>`).join('')}</select>
      <button class="iconbtn" aria-label="Remove" data-del="${i}">${ICON('close',18)}</button></div>`).join('')}`).join('')}`;
    $('#add').onclick = () => { const v=$('#newReq').value.trim(); if(v){ S.moscow.push({t:v,p:'S'}); save(); draw(); } };
    view.querySelectorAll('select[data-i]').forEach(s=>s.onchange=()=>{S.moscow[+s.dataset.i].p=s.value;save();draw();});
    view.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{S.moscow.splice(+b.dataset.del,1);save();draw();});
  };
  draw();
};

TOOLS.reqcheck = function(){
  setTitle('Requirement checker', true);
  const bad = {'fast':'Specify a measurable time (e.g. ≤ 2 s for 95% of requests)','quick':'Specify a measurable time','user-friendly':'Define a usability measure (task time, training time, WCAG level)','user friendly':'Define a usability measure','easy':'Define how ease is measured','flexible':'State which changes must be supported','robust':'Specify availability/error targets','etc':'List all items explicitly','and/or':'Split into separate requirements or clarify','approximately':'Give a precise value or range','as appropriate':'State the exact condition','support':'Say exactly what the system shall do','handle':'Say exactly what the system shall do','efficient':'Quantify the efficiency target','secure':'Name the specific controls (encryption, MFA, roles)','should':'Use “shall” for mandatory requirements','may':'Ambiguous – mandatory or optional?','all':'Check “all” is really testable','best':'Not measurable','minimal':'Quantify','intuitive':'Define a usability measure','seamless':'Define what success looks like','sufficient':'Quantify','adequate':'Quantify','some':'Specify exactly which/how many','several':'Specify a number','normally':'Define the exceptions explicitly','if possible':'Is it required or not?'};
  view.innerHTML = `<div class="eyebrow">Tool</div><h2>Requirement quality checker</h2><p class="small muted">Paste one or more requirements (one per line). The checker flags ambiguous words and missing elements.</p>
  <textarea id="req" rows="5">The system should be fast and user-friendly.
The system shall assign new web leads to a sales rep by postcode territory within 1 minute of submission.</textarea>
  <button class="btn block" id="chk" style="margin-top:10px">Check</button><div id="res" style="margin-top:12px"></div>`;
  $('#chk').onclick = () => {
    const lines = $('#req').value.split('\n').map(s=>s.trim()).filter(Boolean);
    $('#res').innerHTML = lines.map(l=>{
      const low = ' '+l.toLowerCase().replace(/[.,;:!?()]/g,' ')+' ';
      const issues = Object.keys(bad).filter(w=>low.includes(' '+w+' ')).map(w=>`<li><b>“${w}”</b> – ${bad[w]}</li>`);
      if(!/\bshall\b/i.test(l)) issues.push('<li>No <b>“shall”</b> – is this a mandatory requirement?</li>');
      if(!/\d/.test(l)) issues.push('<li>No numbers – can this be measured/tested?</li>');
      if(l.split(' ').length>40) issues.push('<li>Very long – consider splitting (one requirement per statement)</li>');
      if((l.match(/\band\b/gi)||[]).length>1) issues.push('<li>Multiple “and”s – may combine several requirements</li>');
      return `<div class="card"><p>${esc(l)}</p>${issues.length?`<p class="neg small"><b>${issues.length} issue(s)</b></p><ul class="small">${issues.join('')}</ul>`:'<p class="pos small"><b>Looks clear and testable</b></p>'}</div>`;
    }).join('');
  };
  $('#chk').click();
};

TOOLS.stake = function(){
  setTitle('Stakeholder grid', true);
  if(!S.stake) S.stake = [{n:'Sponsor (CEO)',p:'H',i:'H'},{n:'Sales reps',p:'L',i:'H'},{n:'Finance',p:'H',i:'L'},{n:'Installers',p:'L',i:'L'}];
  const Q = {HL:'Keep satisfied',HH:'Manage closely',LL:'Monitor',LH:'Keep informed'};
  const draw = () => {
    const cell = k => S.stake.map((s,x)=>s.p+s.i===k?`<div class="row" style="justify-content:space-between">• ${esc(s.n)} <a href="javascript:void 0" data-del="${x}" aria-label="Remove" style="color:var(--faint)">${ICON('close',14)}</a></div>`:'').join('');
    view.innerHTML = `<div class="eyebrow">Tool</div><h2>Power / interest grid</h2>
    <label>Stakeholder</label><input id="sn" placeholder="e.g. Head of IT">
    <div class="grid2"><div><label>Power</label><select id="sp"><option value="H">High</option><option value="L">Low</option></select></div>
    <div><label>Interest</label><select id="si"><option value="H">High</option><option value="L">Low</option></select></div></div>
    <button class="btn block" id="sadd" style="margin-top:10px">Add to grid</button>
    <div class="matrix" style="margin-top:14px">${['HL','HH','LL','LH'].map(k=>`<div><b>${k[0]==='H'?'High':'Low'} power · ${k[1]==='H'?'High':'Low'} interest</b><u>${Q[k]}</u>${cell(k)}</div>`).join('')}</div>`;
    $('#sadd').onclick = () => { const n=$('#sn').value.trim(); if(n){ S.stake.push({n,p:$('#sp').value,i:$('#si').value}); save(); draw(); } };
    view.querySelectorAll('[data-del]').forEach(a=>a.onclick=()=>{S.stake.splice(+a.dataset.del,1);save();draw();});
  };
  draw();
};

TOOLS.story = function(){
  setTitle('User story builder', true);
  view.innerHTML = `<div class="eyebrow">Tool</div><h2>User story builder</h2>
  <label>As a (role)</label><input id="r" value="service agent">
  <label>I want (capability)</label><input id="w" value="to see the customer's installed products on the case page">
  <label>So that (benefit)</label><input id="b" value="I can resolve queries without contacting sales">
  <label>Given (context)</label><input id="g" value="a customer with 2 installed products raises a case">
  <label>When (action)</label><input id="wh" value="I open the case">
  <label>Then (outcome)</label><input id="th" value="I see both products with install date and warranty end date">
  <div class="card" style="margin-top:14px"><pre id="out" style="margin:0"></pre></div>
  <div class="card small" id="inv"></div>`;
  const upd = () => {
    const v = id => $('#'+id).value.trim();
    $('#out').textContent = `As a ${v('r')},\nI want ${v('w')},\nso that ${v('b')}.\n\nScenario: ${v('w').replace(/^to /,'')}\n  Given ${v('g')}\n  When ${v('wh')}\n  Then ${v('th')}`;
    const tips=[]; if(!v('b')) tips.push('Add the “so that” – value is essential (V in INVEST).');
    if(/ and /i.test(v('w'))) tips.push('“and” in the capability – could this be split into two stories (S in INVEST)?');
    if(/\b(fast|easy|quick|nice)\b/i.test(v('th'))) tips.push('Outcome is not measurable – make it testable (T in INVEST).');
    if(/^(user|users)$/i.test(v('r'))) tips.push('Use a specific role/persona instead of “user”.');
    $('#inv').innerHTML = tips.length ? '<b>Suggestions</b><ul>'+tips.map(t=>`<li>${t}</li>`).join('')+'</ul>' : '<b class="pos">Story looks INVEST-ready</b>';
  };
  view.querySelectorAll('input').forEach(i=>i.oninput=upd); upd();
};


TOOLS.prompt = function(){
  setTitle('AI prompt builder', true);
  const presets = {
    'Workshop notes → requirements': {role:'You are a senior business analyst.', ctx:'We are implementing a CRM for a 52-person sales and service team. Leads are currently tracked in spreadsheets.', task:'From the workshop notes below, extract functional requirements for lead management.', input:'[paste workshop notes]', rules:'Use only the notes; do not invent volumes or rules.\nOne requirement per line using "The system shall…".\nList unclear points as open questions.\nUK English.', format:'Table: ID | Requirement | MoSCoW | Source quote. Then a list of open questions.', ex:''},
    'User stories + Gherkin': {role:'You are an experienced agile BA.', ctx:'Mobile banking app for a building society. Personas: busy shift worker; older, scam-anxious member.', task:'Write user stories for the "freeze my card" feature.', input:'Business rules: unfreezing requires biometric or PIN; Direct Debits continue while frozen.', rules:'Stories must follow INVEST.\nInclude at least one negative and one error scenario per story.\nDo not add features beyond the rules given.', format:'For each story: "As a… I want… so that…", then Gherkin scenarios. End with questions for the Product Owner.', ex:''},
    'Review requirements for ambiguity': {role:'You are a strict requirements reviewer.', ctx:'Requirements for a supplier invoice automation project.', task:'Review each requirement for quality.', input:'[paste requirements]', rules:'Flag ambiguous words.\nSay whether each is testable.\nPropose a measurable rewrite.\nThen list missing non-functional requirements.', format:'Table: ID | Issues | Testable? | Suggested rewrite', ex:''},
    'Interview preparation': {role:'You are a business analyst preparing a stakeholder interview.', ctx:'Interviewee: Head of Customer Service. Project: reduce response times using a CRM.', task:'Draft interview questions.', input:'What I know: 140 emails/day to the shared inbox; no case tracking.', rules:'15 questions grouped by current process, pain points, exceptions, data, future needs.\nMix open and probing questions; no leading questions.', format:'Numbered list per group, then 3 sensitive topics to handle carefully.', ex:''}
  };
  const F = [['role','Role / perspective'],['ctx','Context (what the AI can’t know)'],['task','Task (clear verb)'],['input','Input material'],['rules','Constraints / rules (one per line)'],['format','Output format'],['ex','Example of good output (optional)']];
  view.innerHTML = `<div class="eyebrow">Tool</div><h2>AI prompt builder</h2><p class="small muted">Fill in the parts of a strong prompt, or start from a BA preset. Copy the result into your organisation’s approved AI tool.</p>
  <label>Start from a preset</label><select id="pre"><option value="">— Blank —</option>${Object.keys(presets).map(k=>`<option>${esc(k)}</option>`).join('')}</select>
  ${F.map(([k,l])=>`<label>${l}</label><textarea id="p_${k}" rows="${k==='rules'||k==='input'?3:2}"></textarea>`).join('')}
  <div class="card" style="margin-top:14px"><b>Your prompt</b><pre id="pout" style="margin-top:8px"></pre><button class="btn ghost sm" id="pcopy">${ICON('copy',15)}Copy prompt</button></div>
  <div class="card small" id="ptips"></div>`;
  const v = k => $('#p_'+k).value.trim();
  const upd = () => {
    const parts = [];
    if (v('role')) parts.push(v('role'));
    if (v('ctx')) parts.push('Context:\n' + v('ctx'));
    if (v('task')) parts.push('Task:\n' + v('task'));
    if (v('rules')) parts.push('Rules:\n' + v('rules').split('\n').filter(Boolean).map(r=>'- '+r.replace(/^[-•]\s*/,'')).join('\n'));
    if (v('format')) parts.push('Output format:\n' + v('format'));
    if (v('ex')) parts.push('<example>\n' + v('ex') + '\n</example>');
    if (v('input')) parts.push('<input>\n' + v('input') + '\n</input>');
    $('#pout').textContent = parts.join('\n\n') || '(start typing…)';
    const tips = [];
    if (!v('task')) tips.push('Add a <b>task</b> with a clear verb (write, extract, review, compare).');
    if (!v('ctx')) tips.push('Add <b>context</b>: the AI knows nothing about your project or organisation.');
    if (!v('format')) tips.push('Say what <b>output format</b> you want (table, list, JSON, word limit).');
    if (v('input') && !/only|do not invent|don.t invent/i.test(v('rules'))) tips.push('Tell it to <b>use only the input</b> and to list unclear points, to reduce invented content.');
    if (/\b(customer|patient|salary|password|account number|nhs number|date of birth)\b/i.test(v('input'))) tips.push('<span class="mk warn">!</span> The input may contain <b>personal or sensitive data</b>. Mask it or use only an approved tool.');
    if (/\b(some|good|nice|better|etc)\b/i.test(v('task'))) tips.push('The task contains vague words. Be specific about what “good” means.');
    $('#ptips').innerHTML = tips.length ? '<b>Suggestions</b><ul>'+tips.map(t=>`<li>${t}</li>`).join('')+'</ul>' : '<b class="pos">Well-structured prompt. Remember to verify the output.</b>';
  };
  $('#pre').onchange = () => { const p = presets[$('#pre').value]; F.forEach(([k])=>{ $('#p_'+k).value = p ? p[k] : ''; }); upd(); };
  F.forEach(([k])=>$('#p_'+k).oninput = upd);
  $('#pcopy').onclick = () => { const t=$('#pout').textContent; const done=()=>toast('Prompt copied'); if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done,()=>fallbackCopy(t,done)); else fallbackCopy(t,done); };
  $('#pre').value = 'Workshop notes → requirements'; $('#pre').onchange();
};

// ---------- GLOSSARY & TEMPLATES ----------
routes.glossary = function(){
  setTitle('Glossary', true); setTab('tools');
  view.innerHTML = `<div class="searchbox">${ICON('search',18)}<input id="gq" placeholder="Search ${GLOSSARY.length} terms…" aria-label="Search glossary"></div><div id="gl"></div>`;
  const draw = q => {
    const f = GLOSSARY.filter(([t,d])=>(t+' '+d).toLowerCase().includes(q.toLowerCase()));
    if (!f.length) { $('#gl').innerHTML = '<div class="empty">No matching terms</div>'; return; }
    const groups = {}; f.forEach(g => { const L = /[a-z]/i.test(g[0][0]) ? g[0][0].toUpperCase() : '#'; (groups[L] = groups[L] || []).push(g); });
    $('#gl').innerHTML = Object.keys(groups).sort().map(L => `<div class="section-title">${L}</div><div class="list">${groups[L].map(([t,d])=>`<div class="li" style="cursor:default;min-height:0"><div class="body"><div class="t">${esc(t)}</div><div class="s">${esc(d)}</div></div></div>`).join('')}</div>`).join('');
  };
  $('#gq').oninput = e => draw(e.target.value); draw('');
};
routes.templates = function(){
  setTitle('Templates', true); setTab('tools');
  view.innerHTML = `<div class="page-head"><div class="eyebrow">Reference</div><h2>BA templates</h2><div class="small muted">Tap a template to expand it, then copy it into your notes or documents.</div></div>` +
    TEMPLATES.map((t,i)=>`<details><summary>${esc(t.t)}</summary><div><pre>${esc(t.b)}</pre><button class="btn ghost sm" data-copy="${i}">${ICON('copy',15)}Copy</button></div></details>`).join('');
  view.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>{
    const txt = TEMPLATES[+b.dataset.copy].b;
    const done = () => toast('Copied to clipboard');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, ()=>fallbackCopy(txt, done));
    else fallbackCopy(txt, done);
  });
};
function fallbackCopy(txt, cb){ const ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');cb();}catch(e){} ta.remove(); }

function copyText(txt, msg){ const done = () => toast(msg || 'Copied'); try { if (window.AndroidUI && AndroidUI.copyText) { AndroidUI.copyText(txt); done(); return; } } catch(e) {} if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, () => fallbackCopy(txt, done)); else fallbackCopy(txt, done); }
Notes.init({ routes, go, setTitle, setTab, toast, plain, esc, save, S: () => S, row, iconTile, copy: copyText });
Study.init({ routes, go, setTitle, setTab, toast, clean, plain, pad, save, S: () => S, esc, T, row, iconTile, bar, listenBtn, shuffle, copy: copyText });
Lecture.init({ routes, go, setTitle, setTab, toast, clean, plain, pad, save, S: () => S, skillHtml });
render();
// Launch cover: show the brand briefly, then reveal the app
(function(){
  const c = document.getElementById('cover'); if (!c) { coverUp = false; return; }
  document.getElementById('coverMark').innerHTML = LOGO(112, { radius: 24 });
  const quick = matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(() => {
    c.classList.add('hide'); coverUp = false; applyTheme();
    setTimeout(() => c.remove(), 500);
  }, quick ? 400 : 1300);
})();
})();

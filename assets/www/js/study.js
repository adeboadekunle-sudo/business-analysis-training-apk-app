// Course (module guide), practical outputs, portfolio and exam preparation.
(function(){
'use strict';
let A = null;               // app helpers
const $ = s => document.querySelector(s);
const view = () => document.getElementById('view');

// ---------- helpers ----------
const lessonOf = ref => { const m = MODULES.find(x => x.id === ref[0]); return m && m.lessons[ref[1]] ? { m, L: m.lessons[ref[1]] } : null; };
const keyOf = ref => ref[0] + ':' + ref[1];
const unitsDone = c => c.units.filter(r => A.S().lessons[keyOf(r)]).length;
const outState = n => { const S = A.S(); S.outputs = S.outputs || {}; return (S.outputs[n] = S.outputs[n] || {}); };
const outStatus = c => { const o = outState(c.n); if (o.__done) return 'done'; return c.out.fields.some(f => (o[f[0]] || '').trim()) ? 'progress' : 'none'; };
const statusBadge = s => s === 'done' ? '<span class="badge" style="color:var(--ok)">Complete</span>' : s === 'progress' ? '<span class="badge" style="color:var(--warn)">In progress</span>' : '<span class="badge">Not started</span>';
const refLink = r => {
  if (/^c\d+$/.test(r)) { const c = COURSE[+r.slice(1) - 1]; return c ? [`course/${c.n}`, `Course ${A.pad(c.n)}: ${c.title}`] : null; }
  const cs = CASES.find(x => x.id === r); if (cs) return [`case/${cs.id}/0`, `Project: ${cs.title}`];
  const [mid, li] = r.split(':'); const m = MODULES.find(x => x.id === mid); if (!m) return null;
  if (li === undefined) return [`module/${mid}/0`, m.title];
  const L = m.lessons[+li]; return L ? [`module/${mid}/${li}`, L.title] : null;
};
const refChips = refs => `<div class="chips-row" style="margin:2px 0">${refs.map(refLink).filter(Boolean).map(([go, t]) => `<button class="badge link" data-go="${go}">${A.esc(t)}</button>`).join('')}</div>`;
function shareText(text, subject){
  try { if (window.AndroidUI && AndroidUI.share) { AndroidUI.share(text, subject || APP_NAME); return; } } catch(e) {}
  A.copy(text, 'Copied to clipboard');
}

// ---------- COURSE ----------
function courseRow(c){
  const d = unitsDone(c), n = c.units.length, st = outStatus(c);
  const tile = d === n && st === 'done' ? `<div class="tile done">${ICON('check',18)}</div>` : `<div class="tile${d ? ' accent' : ''}">${A.pad(c.n)}</div>`;
  return A.row(`course/${c.n}`, tile, `Module ${A.pad(c.n)} · ${n} units · ${d}/${n} done`, A.esc(c.title), `${A.esc(c.study)}<br><span style="color:var(--accent)">Output: ${A.esc(c.output)}</span>`, d && d < n ? A.bar(d / n * 100) : '');
}
function courseOverview(n){
  const c = COURSE[+n - 1]; if (!c) return A.go('learn');
  A.setTitle(c.title, true); A.setTab('learn');
  const d = unitsDone(c), next = c.units.findIndex(r => !A.S().lessons[keyOf(r)]);
  view().innerHTML = `<div class="eyebrow">Course module ${A.pad(c.n)} of ${COURSE.length}</div>
    <div class="title-row"><h2>${A.esc(c.title)}</h2></div>
    <div class="page-actions"><button class="btn" data-go="course/${c.n}/${next < 0 ? 0 : next}">${ICON('play',14)}${d ? (next < 0 ? 'Review units' : 'Continue') : 'Start module'}</button><button class="btn ghost" data-go="lecture/course/${c.n}/${next < 0 ? 0 : next}">${ICON('video',16)}Watch</button></div>
    <div class="panel"><div class="eyebrow" style="margin-bottom:4px">What you’ll study</div><div>${A.esc(c.study)}</div>
      <div class="eyebrow" style="margin:12px 0 4px">Practical output</div><div class="row" style="justify-content:space-between"><b>${A.esc(c.output)}</b>${statusBadge(outStatus(c))}</div>
      <div class="meter-row"><div class="progress"><i style="width:${d / c.units.length * 100}%"></i></div><b>${d}/${c.units.length}</b></div></div>
    <div class="section-title">Units</div>
    <div class="list">${c.units.map((r, i) => { const x = lessonOf(r); if (!x) return ''; const done = A.S().lessons[keyOf(r)];
      return A.row(`course/${c.n}/${i}`, done ? `<div class="tile done">${ICON('check',16)}</div>` : `<div class="tile">${i + 1}</div>`, `Unit ${i + 1} · from ${A.esc(x.m.title)}`, A.esc(x.L.title), ''); }).join('')}
      ${A.row(`output/${c.n}`, `<div class="tile accent">${ICON('pen',17)}</div>`, 'Practical output', A.esc(c.output), 'Produce it, check it against the quality checklist and save it to your portfolio')}</div>
    <div class="section-title">Syllabus alignment</div>
    ${A.T(['Body','Topics covered'], [['BCS', A.esc(c.align.bcs)], ['IIBA', A.esc(c.align.iiba)], ['AgileBA', A.esc(c.align.agileba)], ['PMI', A.esc(c.align.pmi)]])}
    <div class="btns">${c.n > 1 ? `<button class="btn ghost" data-go="course/${c.n - 1}">${ICON('prev',16)}Module ${c.n - 1}</button>` : ''}${c.n < COURSE.length ? `<button class="btn ghost" data-go="course/${c.n + 1}">Module ${c.n + 1}${ICON('next',16)}</button>` : ''}</div>`;
}
function courseUnit(n, u){
  const c = COURSE[+n - 1]; if (!c) return A.go('learn');
  const i = Math.max(0, Math.min(+u || 0, c.units.length - 1)), ref = c.units[i], x = lessonOf(ref);
  if (!x) return A.go(`course/${c.n}`);
  A.setTitle(c.title, true); A.setTab('learn');
  const S = A.S(); S.last = { go: `course/${c.n}/${i}`, label: `Course ${A.pad(c.n)} – ${x.L.title}` }; A.save();
  const k = keyOf(ref), done = !!S.lessons[k];
  const next = i < c.units.length - 1 ? `course/${c.n}/${i + 1}` : `output/${c.n}`;
  view().innerHTML = `<div class="phase-nav">${c.units.map((r, j) => { const y = lessonOf(r); return `<button class="chip ${j === i ? 'on' : ''} ${S.lessons[keyOf(r)] ? 'done' : ''}" data-go="course/${c.n}/${j}">${j + 1}. ${A.esc(y ? y.L.title : '')}</button>`; }).join('')}<button class="chip" data-go="output/${c.n}">Output</button></div>
    <div class="eyebrow">Module ${A.pad(c.n)} · Unit ${i + 1} of ${c.units.length}</div>
    <div class="title-row"><h2>${A.esc(x.L.title)}</h2></div>
    <div class="page-actions"><button class="btn" data-go="lecture/course/${c.n}/${i}">${ICON('video',16)}Watch lecture</button>${A.listenBtn}</div>
    ${Notes.bar()}
    <div class="lesson">${A.clean(x.L.html)}</div>
    ${Notes.slot('L:' + k)}
    <div class="btns">${i > 0 ? `<button class="btn ghost" data-go="course/${c.n}/${i - 1}">${ICON('prev',16)}Previous</button>` : `<button class="btn ghost" data-go="course/${c.n}">Overview</button>`}
      <button class="btn" id="doneBtn">${done ? `${ICON('check',16)}Done · Next` : 'Mark complete'}${ICON('next',16)}</button></div>
    <p class="small muted" style="margin-top:12px">From the topic library: <a href="javascript:void 0" data-go="module/${x.m.id}/${ref[1]}">${A.esc(x.m.title)}</a></p>`;
  $('#doneBtn').onclick = () => { S.lessons[k] = 1; A.save(); if (i === c.units.length - 1) A.toast('All units done. Now produce your practical output.'); A.go(next); };
  const on = document.querySelector('.chip.on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
}

// ---------- PRACTICAL OUTPUTS ----------
const TOOL_FOR = { 3:['stake','Stakeholder grid builder'], 6:['reqcheck','Requirement quality checker'], 8:['story','User story builder'], 9:['moscow','MoSCoW board'], 10:['npv','NPV / ROI calculator'] };
function outputText(c){
  const o = outState(c.n);
  return `MODULE ${c.n}: ${c.title.toUpperCase()}\nPractical output: ${c.output}\n\n` + c.out.fields.map(f => `${f[1]}\n${(o[f[0]] || '(not yet completed)').trim()}\n`).join('\n');
}
function output(n){
  const c = COURSE[+n - 1]; if (!c) return A.go('portfolio');
  A.setTitle(c.output, true); A.setTab('learn');
  const o = outState(c.n), checks = o.__check || (o.__check = []);
  const tool = TOOL_FOR[c.n];
  view().innerHTML = `<div class="eyebrow">Practical output · Module ${A.pad(c.n)}</div>
    <div class="title-row"><h2>${A.esc(c.output)}</h2></div>
    <div class="page-actions"><button class="btn ghost" id="oCopy">${ICON('copy',15)}Copy</button><button class="btn ghost" id="oShare">${ICON('external',15)}Share</button></div>
    <div class="panel"><div class="row" style="justify-content:space-between"><span class="eyebrow">Purpose</span><span id="oStatus">${statusBadge(outStatus(c))}</span></div><p style="margin:6px 0 0">${A.esc(c.out.purpose)}</p>
      <p class="small muted" style="margin:8px 0 0">Use your own organisation, or one of the app’s projects as your context. Your work saves automatically on this device.</p></div>
    <div class="section-title">How to produce it</div>
    <div class="panel"><ol style="margin:0;padding-left:20px">${c.out.steps.map(s => `<li style="margin:4px 0">${A.esc(s)}</li>`).join('')}</ol>
      ${tool ? `<p class="small" style="margin:10px 0 0">Helpful tool: <a href="javascript:void 0" data-go="tool/${tool[0]}">${tool[1]}</a></p>` : ''}</div>
    <details class="no-read"><summary>Worked example (Brightwave CRM)</summary><div>${c.out.example}</div></details>
    <div class="section-title">Your output</div>
    ${c.out.fields.map(f => `<label for="of_${f[0]}">${A.esc(f[1])}</label><textarea id="of_${f[0]}" data-f="${f[0]}" rows="${f[0] === 'glossary' || f[0] === 'catalogue' || f[0] === 'backlog' || f[0] === 'rtm' || f[0] === 'scenarios' ? 7 : 4}" placeholder="${A.esc(f[2])}">${A.esc(o[f[0]] || '')}</textarea>`).join('')}
    <div class="section-title">Quality checklist</div>
    <div class="list">${c.out.check.map((t, i) => `<label class="li chk" style="cursor:pointer;min-height:0;margin:0;color:var(--text);font-weight:500;font-size:14px"><input type="checkbox" data-c="${i}" ${checks[i] ? 'checked' : ''} style="width:auto;margin:0"><span class="body">${A.esc(t)}</span></label>`).join('')}</div>
    <button class="btn block" id="oDone">${o.__done ? `${ICON('check',16)}Completed · back to portfolio` : 'Mark output complete'}</button>
    <div class="btns"><button class="btn ghost" data-go="course/${c.n}">Module overview</button>${c.n < COURSE.length ? `<button class="btn ghost" data-go="course/${c.n + 1}">Next module${ICON('next',16)}</button>` : `<button class="btn ghost" data-go="portfolio">Portfolio</button>`}</div>`;
  const refresh = () => { const s = document.getElementById('oStatus'); if (s) s.innerHTML = statusBadge(outStatus(c)); };
  view().querySelectorAll('textarea[data-f]').forEach(t => t.oninput = () => { o[t.dataset.f] = t.value; A.save(); refresh(); });
  view().querySelectorAll('input[data-c]').forEach(b => b.onchange = () => { checks[+b.dataset.c] = b.checked; A.save(); });
  $('#oCopy').onclick = () => A.copy(outputText(c), 'Output copied');
  $('#oShare').onclick = () => shareText(outputText(c), c.output);
  $('#oDone').onclick = () => {
    if (o.__done) return A.go('portfolio');
    const empty = c.out.fields.filter(f => !(o[f[0]] || '').trim()).length, unticked = c.out.check.filter((_, i) => !checks[i]).length;
    if (empty || unticked) { A.toast(`${empty ? empty + ' section(s) empty' : ''}${empty && unticked ? ' · ' : ''}${unticked ? unticked + ' checklist item(s) not ticked' : ''}`); return; }
    o.__done = Date.now(); A.save(); A.toast('Output complete and added to your portfolio'); A.go('portfolio');
  };
}
function portfolio(){
  A.setTitle('Portfolio', true); A.setTab('learn');
  const done = COURSE.filter(c => outStatus(c) === 'done').length;
  view().innerHTML = `<div class="page-head"><div class="eyebrow">Your work</div><h2>Practical output portfolio</h2>
    <div class="small muted">The 12 outputs from the course: real BA deliverables you can show employers or use as exam examples (including the BCS oral).</div></div>
    <div class="panel"><div class="meter-row" style="margin:0"><div class="progress"><i style="width:${done / COURSE.length * 100}%"></i></div><b>${done}/${COURSE.length}</b></div></div>
    <div class="list">${COURSE.map(c => A.row(`output/${c.n}`, `<div class="tile${outStatus(c) === 'done' ? ' done' : ''}">${outStatus(c) === 'done' ? ICON('check',16) : A.pad(c.n)}</div>`, `Module ${A.pad(c.n)} · ${A.esc(c.title)}`, A.esc(c.output), statusBadge(outStatus(c)))).join('')}</div>
    <div class="btns"><button class="btn ghost" id="pCopy">${ICON('copy',15)}Copy all</button><button class="btn" id="pShare">${ICON('external',15)}Share portfolio</button></div>`;
  const all = () => 'BUSINESS ANALYSIS ACADEMY – PRACTICAL OUTPUT PORTFOLIO\n\n' + COURSE.map(outputText).join('\n----------------------------------------\n\n');
  $('#pCopy').onclick = () => A.copy(all(), 'Portfolio copied');
  $('#pShare').onclick = () => shareText(all(), 'BA portfolio');
}

// ---------- EXAMS ----------
const BODY_TILE = { BCS:'BCS', IIBA:'IIBA', APMG:'Agile', PMI:'PMI' };
function examsHub(){
  A.setTitle('Exams', false); A.setTab('exams');
  const S = A.S(), mocks = (S.mocks || []).slice(-4).reverse();
  const bodies = ['BCS','IIBA','APMG','PMI'];
  view().innerHTML = `<div class="page-head"><div class="eyebrow">Exam preparation</div><h2>Certifications and exam materials</h2>
    <div class="small muted">Guides, syllabus maps, study plans and timed mocks for BCS, IIBA, AgileBA and PMI-PBA.</div></div>
    ${bodies.map(b => `<div class="section-title">${b === 'APMG' ? 'AgileBA (APMG)' : b}</div><div class="list">${CERTS.filter(c => c.body === b).map(c => {
      const best = Math.max(0, ...(S.mocks || []).filter(m => m.id === c.id).map(m => m.pct));
      return A.row(`exam/${c.id}`, `<div class="tile" style="font-size:10.5px">${BODY_TILE[b]}</div>`, `${A.esc(c.level)}${c.mock ? ` · mock ${c.mock.n} Q` : ''}${best ? ` · best ${best}%` : ''}`, A.esc(c.name), A.esc(c.who)); }).join('')}</div>`).join('')}
    <div class="section-title">Practice</div>
    <div class="list">
      ${A.row('quiz', A.iconTile('quiz'), '', 'Practice by topic', `${QUIZ.length} questions in ${new Set(QUIZ.map(q => q.c)).size} topics, with explanations`)}
      ${A.row('cards', A.iconTile('layers'), '', 'Flashcards', `${Object.keys(DECKS).length + 1} decks with spaced repetition`)}
      ${A.row('oral', A.iconTile('message'), '', 'Oral exam practice', 'BCS Diploma-style questions read aloud, with a timer and key points')}
      ${A.row('log', A.iconTile('clock'), '', 'Learning log', 'Study hours for CPD, CDUs and PDUs')}
    </div>
    ${mocks.length ? `<div class="section-title">Recent mock results</div><div class="list">${mocks.map(m => { const c = CERTS.find(x => x.id === m.id);
      return `<div class="li" style="cursor:default"><div class="tile ${m.passed ? 'done' : ''}" style="font-size:12px">${m.pct}%</div><div class="body"><div class="t">${A.esc(c ? c.short : m.id)}</div><div class="s">${new Date(m.date).toLocaleDateString('en-GB')} · ${m.n} questions · ${m.passed ? 'reached target' : 'below target'}</div></div></div>`; }).join('')}</div>` : ''}
    <div class="section-title">Exam technique</div>
    <div class="list">${EXAM_TECHNIQUE.map(([t, d]) => `<div class="li" style="cursor:default;min-height:0"><div class="body"><div class="t">${A.esc(t)}</div><div class="s">${A.esc(d)}</div></div></div>`).join('')}</div>
    <p class="small muted">Business Analysis Academy is independent and not affiliated with or endorsed by BCS, IIBA, APMG, the Agile Business Consortium or PMI. BABOK, CBAP, CCBA, ECBA, AgileBA, DSDM and PMI-PBA are trademarks of their owners. Practice questions are original and are not official exam questions. Always check the official handbook before booking an exam.</p>`;
}
function examPage(id){
  const c = CERTS.find(x => x.id === id); if (!c) return A.go('exams');
  A.setTitle(c.short, true); A.setTab('exams');
  const S = A.S(), attempts = (S.mocks || []).filter(m => m.id === id);
  const running = M && M.cert.id === id && !M.done;
  view().innerHTML = `<div class="eyebrow">${A.esc(c.body)} · ${A.esc(c.level)}</div><div class="title-row"><h2>${A.esc(c.name)}</h2></div>
    <p class="muted" style="margin-top:0">${A.esc(c.who)}</p>
    ${c.mock ? `<div class="page-actions"><button class="btn" data-go="mock/${c.id}">${ICON('clock',16)}${running ? 'Resume mock' : 'Timed mock'}</button><button class="btn ghost" data-go="cards">${ICON('layers',16)}Flashcards</button></div>` : ''}
    <div class="section-title">Exam format</div>
    ${A.T(['Item','Detail'], c.format.map(([k, v]) => [A.esc(k), A.esc(v)]))}
    <p class="small ${c.checked ? 'pos' : 'muted'}" style="margin-top:-4px">${c.checked ? 'Format checked against the official site in December 2026. Confirm before booking.' : 'Typical format. Confirm the current details in the official candidate handbook before booking.'}</p>
    <div class="section-title">Eligibility</div>
    <div class="panel"><ul style="margin:0;padding-left:18px">${c.eligibility.map(e => `<li>${A.esc(e)}</li>`).join('')}</ul></div>
    <div class="section-title">Syllabus map: where to study it in this app</div>
    <div class="list">${c.syllabus.map(([t, refs]) => `<div class="li" style="cursor:default;display:block"><div class="t" style="margin-bottom:6px">${A.esc(t)}</div>${refChips(refs)}</div>`).join('')}</div>
    <div class="section-title">Study plan</div>
    <div class="panel"><ol style="margin:0;padding-left:20px">${c.plan.map(p => `<li style="margin:4px 0">${A.esc(p)}</li>`).join('')}</ol></div>
    <div class="section-title">Exam tips</div>
    <div class="panel"><ul style="margin:0;padding-left:18px">${c.tips.map(p => `<li style="margin:4px 0">${A.esc(p)}</li>`).join('')}</ul></div>
    ${attempts.length ? `<div class="section-title">Your mock attempts</div>${A.T(['Date','Score','Result'], attempts.slice(-6).reverse().map(m => [new Date(m.date).toLocaleDateString('en-GB'), m.pct + '%', m.passed ? '<span class="pos">Target reached</span>' : '<span class="neg">Below target</span>']))}` : ''}`;
}

// ---------- MOCK EXAM ----------
let M = null, mockTimer = null;
function buildMock(cert){
  const cfg = cert.mock, shuffle = A.shuffle, used = new Set(), out = [];
  const take = (pool, k) => { for (const q of shuffle(pool.slice())) { if (out.length >= cfg.n || k <= 0) break; if (!used.has(q)) { used.add(q); out.push(q); k--; } } };
  const primary = QUIZ.filter(q => q.t.includes(cfg.tags[0]));
  take(primary, Math.round(cfg.n * cfg.mix));
  if (cfg.tags.includes('scenario')) take(QUIZ.filter(q => q.t.includes('scenario') && q.t.includes(cfg.tags[0])), Math.round(cfg.n * 0.15));
  take(QUIZ.filter(q => q.t.includes('core')), cfg.n);
  take(QUIZ.filter(q => q.t.includes('domain')), cfg.n);
  return shuffle(out);
}
function mockStart(id){
  const c = CERTS.find(x => x.id === id); if (!c || !c.mock) return A.go('exams');
  A.setTitle(`${c.short} mock`, true); A.setTab('exams');
  if (M && M.cert.id === id && !M.done) return A.go(`mock/${id}/run`);
  const m = c.mock;
  view().innerHTML = `<div class="eyebrow">Timed mock exam</div><h2>${A.esc(c.name)}</h2>
    ${A.T(['Setting','Value'], [['Questions', m.n], ['Time', m.min + ' minutes'], ['Target', m.pass + '%'], ['Feedback', 'At the end, with explanations and results by topic']])}
    <div class="callout"><b>How it works</b>Answer in any order, flag questions to revisit, and submit when ready. The mock submits automatically when time runs out. Questions are original practice items in the style of the exam.</div>
    <button class="btn block" id="mGo">${ICON('play',14)}Start the clock</button>`;
  $('#mGo').onclick = () => { M = { cert: c, qs: buildMock(c), ans: [], flag: [], i: 0, end: Date.now() + m.min * 60000, start: Date.now(), done: false }; A.go(`mock/${id}/run`); };
}
function fmtLeft(ms){ const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
function mockRun(){
  if (!M || M.done) return A.go('exams');
  A.setTitle(`${M.cert.short} mock`, true); A.setTab('exams');
  const q = M.qs[M.i], answered = M.ans.filter(a => a !== undefined).length;
  view().innerHTML = `<div class="mock-bar"><span id="mClock" class="mock-clock">${ICON('clock',15)}${fmtLeft(M.end - Date.now())}</span><span class="small muted">Q ${M.i + 1} / ${M.qs.length} · ${answered} answered</span>
      <button class="btn ghost sm" id="mFlag">${M.flag[M.i] ? 'Unflag' : 'Flag'}</button></div>
    ${A.bar(answered / M.qs.length * 100)}
    <div style="margin-top:12px"><span class="badge">${A.esc(q.c)}</span>${M.flag[M.i] ? '<span class="badge" style="color:var(--warn)">Flagged</span>' : ''}</div>
    <h3 style="margin-top:8px;font-size:16.5px;line-height:1.45">${A.esc(q.q)}</h3>
    <div>${q.o.map((o, j) => `<button class="opt ${M.ans[M.i] === j ? 'sel' : ''}" data-j="${j}"><span class="k">${'ABCD'[j]}</span><span>${A.esc(o)}</span></button>`).join('')}</div>
    <div class="btns"><button class="btn ghost" id="mPrev" ${M.i === 0 ? 'disabled' : ''}>${ICON('prev',16)}Previous</button><button class="btn" id="mNext">${M.i === M.qs.length - 1 ? 'Review' : 'Next'}${ICON('next',16)}</button></div>
    <div class="section-title">Question map <span class="small muted" style="text-transform:none;letter-spacing:0">answered · flagged</span></div>
    <div class="qgrid">${M.qs.map((_, j) => `<button class="${j === M.i ? 'cur' : ''} ${M.ans[j] !== undefined ? 'ans' : ''} ${M.flag[j] ? 'flg' : ''}" data-q="${j}">${j + 1}</button>`).join('')}</div>
    <button class="btn ghost block" id="mSubmit" style="margin-top:14px">Submit mock</button>`;
  view().querySelectorAll('.opt').forEach(b => b.onclick = () => { M.ans[M.i] = +b.dataset.j; view().querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x === b)); });
  $('#mPrev').onclick = () => { if (M.i > 0) { M.i--; mockRun(); window.scrollTo(0,0); } };
  $('#mNext').onclick = () => { if (M.i < M.qs.length - 1) { M.i++; mockRun(); window.scrollTo(0,0); } else document.querySelector('.qgrid').scrollIntoView({ behavior: 'smooth' }); };
  $('#mFlag').onclick = () => { M.flag[M.i] = !M.flag[M.i]; mockRun(); };
  view().querySelectorAll('[data-q]').forEach(b => b.onclick = () => { M.i = +b.dataset.q; mockRun(); window.scrollTo(0,0); });
  $('#mSubmit').onclick = () => { const left = M.qs.length - M.ans.filter(a => a !== undefined).length; if (!left || confirm(`${left} question(s) unanswered. Submit anyway?`)) finishMock(); };
  clearInterval(mockTimer);
  mockTimer = setInterval(() => { if (!M || M.done) return clearInterval(mockTimer); const el = document.getElementById('mClock'); const left = M.end - Date.now();
    if (left <= 0) { clearInterval(mockTimer); A.toast('Time is up – mock submitted'); finishMock(!!el); return; }
    if (el) { el.innerHTML = ICON('clock',15) + fmtLeft(left); el.classList.toggle('low', left < 5 * 60000); } }, 500);
}
function finishMock(nav){
  if (!M || M.done) return;
  M.done = true; M.used = Math.min(Date.now(), M.end) - M.start; clearInterval(mockTimer);
  const correct = M.qs.filter((q, i) => M.ans[i] === q.a).length, pct = Math.round(correct / M.qs.length * 100);
  M.pct = pct; M.correct = correct;
  const S = A.S(); S.mocks = S.mocks || []; S.mocks.push({ id: M.cert.id, pct, n: M.qs.length, date: Date.now(), passed: pct >= M.cert.mock.pass }); A.save();
  if (nav !== false) A.go(`mock/${M.cert.id}/result`);
}
function mockResult(){
  if (!M || !M.done) return A.go('exams');
  A.setTitle('Mock results', true); A.setTab('exams');
  const c = M.cert, passed = M.pct >= c.mock.pass;
  const byCat = {}; M.qs.forEach((q, i) => { const b = byCat[q.c] = byCat[q.c] || [0, 0]; b[1]++; if (M.ans[i] === q.a) b[0]++; });
  const wrong = M.qs.map((q, i) => ({ q, a: M.ans[i] })).filter(x => x.a !== x.q.a);
  view().innerHTML = `<div class="dash"><div class="dash-top" style="text-align:center"><div class="eyebrow">${A.esc(c.short)} mock</div>
      <div style="font-size:40px;font-weight:700;line-height:1.2;color:${passed ? 'var(--ok)' : 'var(--bad)'}">${M.pct}%</div>
      <div class="small muted">${M.correct} of ${M.qs.length} correct · target ${c.mock.pass}% · ${passed ? 'target reached' : 'below target'} · time used ${fmtLeft(M.used)}</div></div></div>
    <div class="section-title">Results by topic</div>
    <div class="panel">${Object.entries(byCat).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([k, [r, t]]) => `<div class="skbar"><div class="skbar-l"><span>${A.esc(k)}</span><b>${r}/${t}</b></div><div class="progress"><i style="width:${r / t * 100}%;${r / t < 0.6 ? 'background:var(--bad)' : ''}"></i></div></div>`).join('')}</div>
    ${wrong.length ? `<div class="section-title">Review (${wrong.length})</div>` + wrong.map(x => `<div class="card"><b>${A.esc(x.q.q)}</b><p class="small" style="margin-bottom:4px"><span class="neg">Your answer: ${x.a === undefined ? '— (not answered)' : A.esc(x.q.o[x.a])}</span><br><span class="pos">Correct: ${A.esc(x.q.o[x.q.a])}</span></p><p class="small muted" style="margin:0">${A.esc(x.q.w)}</p></div>`).join('') : ''}
    <div class="btns"><button class="btn ghost" data-go="exam/${c.id}">Exam guide</button><button class="btn" id="mAgain">${ICON('reset',16)}New mock</button></div>`;
  $('#mAgain').onclick = () => { M = null; A.go(`mock/${c.id}`); };
}

// ---------- FLASHCARDS ----------
function deckCards(id){ return id === 'glossary' ? GLOSSARY.map(g => [g[0], g[1]]) : (DECKS[id] ? DECKS[id].cards : []); }
function deckName(id){ return id === 'glossary' ? 'Glossary' : DECKS[id].name; }
function boxes(id){ const S = A.S(); S.cards = S.cards || {}; return (S.cards[id] = S.cards[id] || {}); }
function cardsHub(){
  A.setTitle('Flashcards', true); A.setTab('exams');
  const ids = [...Object.keys(DECKS), 'glossary'];
  view().innerHTML = `<div class="page-head"><div class="eyebrow">Revision</div><h2>Flashcards</h2><div class="small muted">Tap a card to flip it. Cards you know come back less often; cards you miss come back sooner.</div></div>
    <div class="list">${ids.map(id => { const cs = deckCards(id), b = boxes(id), mastered = cs.filter(c => (b[c[0]] || 0) >= 3).length;
      return A.row(`cards/${id}`, A.iconTile('layers'), `${cs.length} cards · ${mastered} mastered`, A.esc(deckName(id)), '', A.bar(mastered / Math.max(1, cs.length) * 100)); }).join('')}</div>`;
}
let deck = null;
function cardsRun(id){
  const cs = deckCards(id); if (!cs.length) return A.go('cards');
  A.setTitle(deckName(id), true); A.setTab('exams');
  const b = boxes(id);
  if (!deck || deck.id !== id) deck = { id, order: A.shuffle(cs.slice()).sort((x, y) => (b[x[0]] || 0) - (b[y[0]] || 0)).slice(0, 20), i: 0, flipped: false, seen: 0 };
  if (deck.i >= deck.order.length) {
    const mastered = cs.filter(c => (b[c[0]] || 0) >= 3).length;
    view().innerHTML = `<div class="dash"><div class="dash-top" style="text-align:center"><div class="eyebrow">Session complete</div><div style="font-size:34px;font-weight:700">${mastered}/${cs.length}</div><div class="small muted">cards mastered in this deck</div></div></div>
      <div class="btns"><button class="btn ghost" data-go="cards">All decks</button><button class="btn" id="cAgain">${ICON('reset',16)}Another round</button></div>`;
    $('#cAgain').onclick = () => { deck = null; cardsRun(id); };
    return;
  }
  const card = deck.order[deck.i], box = b[card[0]] || 0;
  view().innerHTML = `<div class="row small muted" style="justify-content:space-between"><span class="eyebrow">Card ${deck.i + 1} of ${deck.order.length}</span><span class="eyebrow">Box ${box}/3</span></div>${A.bar(deck.i / deck.order.length * 100)}
    <button class="flash ${deck.flipped ? 'back' : ''}" id="fCard"><span class="eyebrow">${deck.flipped ? 'Answer' : 'Term'}</span><span class="ft">${A.esc(deck.flipped ? card[1] : card[0])}</span>${deck.flipped ? `<span class="small muted" style="margin-top:10px">${A.esc(card[0])}</span>` : '<span class="small muted" style="margin-top:12px">Tap to reveal</span>'}</button>
    ${deck.flipped ? `<div class="btns"><button class="btn ghost" id="fAgain">${ICON('reset',16)}Again</button><button class="btn" id="fGot">${ICON('check',16)}Got it</button></div>` : ''}`;
  $('#fCard').onclick = () => { deck.flipped = !deck.flipped; cardsRun(id); };
  const step = ok => { b[card[0]] = ok ? Math.min(3, box + 1) : 0; A.save(); if (!ok) deck.order.push(card); deck.i++; deck.flipped = false; cardsRun(id); };
  if (deck.flipped) { $('#fAgain').onclick = () => step(false); $('#fGot').onclick = () => step(true); }
}

// ---------- ORAL PRACTICE ----------
let oral = null, oralTimer = null;
function oralRun(){
  A.setTitle('Oral exam practice', true); A.setTab('exams');
  if (!oral) oral = { order: A.shuffle(ORAL.map((_, i) => i)), i: 0, shown: false, end: 0 };
  const q = ORAL[oral.order[oral.i % ORAL.length]];
  if (!oral.end) oral.end = Date.now() + 180000;
  view().innerHTML = `<div class="eyebrow">BCS Diploma-style oral · question ${oral.i + 1}</div>
    <div class="panel oral-q"><div class="ft">${A.esc(q.q)}</div>
      <div class="row" style="justify-content:space-between;margin-top:12px"><span class="mock-clock" id="oClock">${ICON('clock',15)}3:00</span><button class="btn ghost sm" id="oSpeak">${ICON('volume',15)}Read aloud</button></div></div>
    <p class="small muted">Answer out loud as if speaking to the examiner: define, explain, then give an example. Aim for about 2–3 minutes.</p>
    ${oral.shown ? `<div class="section-title">Key points an examiner would look for</div><div class="panel"><ul style="margin:0;padding-left:18px">${q.p.map(p => `<li style="margin:4px 0">${A.esc(p)}</li>`).join('')}</ul></div>` : `<button class="btn ghost block" id="oShow">Show key points</button>`}
    <div class="btns"><button class="btn" id="oNext">Next question${ICON('next',16)}</button></div>`;
  const speak = () => { try { if (window.Speech && Speech.status() !== -1) Speech.speak([q.q], 0, {}); } catch(e) {} };
  $('#oSpeak').onclick = speak;
  if (!oral.spoken) { oral.spoken = true; setTimeout(speak, 300); }
  const sb = document.getElementById('oShow'); if (sb) sb.onclick = () => { oral.shown = true; oralRun(); };
  $('#oNext').onclick = () => { oral.i++; oral.shown = false; oral.end = 0; oral.spoken = false; if (window.Speech) Speech.stop(); oralRun(); };
  clearInterval(oralTimer);
  oralTimer = setInterval(() => { const el = document.getElementById('oClock'); if (!el) return clearInterval(oralTimer); const left = oral.end - Date.now();
    el.innerHTML = ICON('clock',15) + fmtLeft(left); el.classList.toggle('low', left < 30000); if (left <= 0) { clearInterval(oralTimer); el.innerHTML = ICON('clock',15) + 'Time'; } }, 500);
}

// ---------- LEARNING LOG ----------
function dayKey(d){ return new Date(d).toISOString().slice(0, 10); }
function logPage(){
  A.setTitle('Learning log', true); A.setTab('exams');
  const S = A.S(); S.time = S.time || {}; S.logs = S.logs || [];
  const now = Date.now(), sumDays = days => Object.entries(S.time).filter(([d]) => now - new Date(d).getTime() < days * 86400000).reduce((a, [, s]) => a + s, 0);
  const manual = S.logs.reduce((a, l) => a + (+l.hrs || 0), 0);
  const h = s => (s / 3600).toFixed(1);
  const total = Object.values(S.time).reduce((a, s) => a + s, 0);
  view().innerHTML = `<div class="page-head"><div class="eyebrow">Professional development</div><h2>Learning log</h2>
    <div class="small muted">Study time in the app is recorded automatically. Add other learning (courses, webinars, reading) below. IIBA (CDUs), PMI (PDUs) and BCS (CPD) each have their own rules on what counts, so check them before you claim.</div></div>
    <div class="dash"><div class="dash-stats"><div><b>${h(sumDays(7))} h</b><span>Last 7 days</span></div><div><b>${h(sumDays(30))} h</b><span>Last 30 days</span></div><div><b>${(total / 3600 + manual).toFixed(1)} h</b><span>All time</span></div></div></div>
    <div class="section-title">Add learning activity</div>
    <div class="panel"><label style="margin-top:0">Activity</label><input id="lAct" placeholder="e.g. IIBA chapter webinar on elicitation">
      <div class="grid2"><div><label>Date</label><input id="lDate" type="date" value="${dayKey(now)}"></div><div><label>Hours</label><input id="lHrs" type="number" step="0.25" min="0" value="1"></div></div>
      <label>Category</label><select id="lCat"><option>Course or training</option><option>Self-study</option><option>Webinar or event</option><option>Work-based learning</option><option>Volunteering or giving back</option></select>
      <button class="btn block" id="lAdd" style="margin-top:12px">${ICON('plus',16)}Add to log</button></div>
    <div class="section-title">Log entries</div>
    <div class="list">${[...S.logs.map((l, i) => ({ ...l, i })).reverse().map(l => `<div class="li" style="cursor:default"><div class="tile" style="font-size:11.5px">${(+l.hrs).toFixed(1)}h</div><div class="body"><div class="t">${A.esc(l.act)}</div><div class="s">${A.esc(l.date)} · ${A.esc(l.cat)}</div></div><button class="iconbtn" data-del="${l.i}" aria-label="Remove">${ICON('close',16)}</button></div>`),
      ...Object.entries(S.time).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 14).map(([d, s]) => `<div class="li" style="cursor:default"><div class="tile" style="font-size:11.5px">${h(s)}h</div><div class="body"><div class="t">Business Analysis Academy study (automatic)</div><div class="s">${d}</div></div></div>`)].join('') || '<div class="empty">No learning recorded yet</div>'}</div>
    <div class="btns"><button class="btn ghost" id="lCopy">${ICON('copy',15)}Copy log</button><button class="btn" id="lShare">${ICON('external',15)}Share log</button></div>`;
  $('#lAdd').onclick = () => { const act = $('#lAct').value.trim(), hrs = +$('#lHrs').value; if (!act || !(hrs > 0)) return A.toast('Add an activity and hours'); S.logs.push({ act, hrs, date: $('#lDate').value, cat: $('#lCat').value }); A.save(); logPage(); A.toast('Added to log'); };
  view().querySelectorAll('[data-del]').forEach(b => b.onclick = () => { S.logs.splice(+b.dataset.del, 1); A.save(); logPage(); });
  const text = () => 'LEARNING LOG – Business Analysis Academy\n\n' + S.logs.map(l => `${l.date}\t${(+l.hrs).toFixed(2)} h\t${l.cat}\t${l.act}`).join('\n') + '\n\nAutomatic study time in Business Analysis Academy:\n' + Object.entries(S.time).sort().map(([d, s]) => `${d}\t${h(s)} h`).join('\n') + `\n\nTotal: ${(total / 3600 + manual).toFixed(1)} hours`;
  $('#lCopy').onclick = () => A.copy(text(), 'Log copied');
  $('#lShare').onclick = () => shareText(text(), 'Learning log');
}

// ---------- register ----------
window.Study = {
  init(app){ A = app;
    const R = app.routes;
    R.course = (n, u) => u === undefined ? courseOverview(n) : courseUnit(n, u);
    R.output = output; R.portfolio = portfolio;
    R.exams = examsHub; R.exam = examPage;
    R.mock = (id, step) => step === 'run' ? mockRun() : step === 'result' ? mockResult() : mockStart(id);
    R.cards = id => id ? cardsRun(id) : cardsHub();
    R.oral = () => { oral = null; oralRun(); };
    R.log = logPage;
  },
  courseRow, outStatus, refChips,
  courseSource(n){
    const c = COURSE[+n - 1]; if (!c) return null;
    const refs = c.units.filter(r => lessonOf(r));
    return { kind: 'course', id: String(c.n), name: c.title, label: 'Course module ' + A.pad(c.n), unit: 'Unit', spoken: `Course module ${c.n}, ${c.title}.`,
      items: refs.map(r => ({ title: lessonOf(r).L.title, html: lessonOf(r).L.html })), doneKey: i => keyOf(refs[i]), store: 'lessons',
      next: () => { const nx = COURSE[c.n]; return nx ? { kind: 'course', id: String(nx.n), title: nx.title } : null; }, pagePath: i => `course/${c.n}/${i}` };
  },
  mockActive(){ return !!(M && !M.done); }
};
})();

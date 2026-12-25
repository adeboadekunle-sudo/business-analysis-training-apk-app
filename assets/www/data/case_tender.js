window.CASES = window.CASES || [];
CASES.push({
  id:'tender', icon:'📑', color:'#6D28D9', title:'IT Managed Service Tender', domain:'Public sector IT', level:'Advanced',
  org:'Northshire County Council (fictional)',
  tagline:'Re-procure a £18m, 5+2 year managed IT service for 4,500 users across 62 sites.',
  facts:[['Your role','Lead Business Analyst (buyer side)'],['Duration','11 months: discovery → contract start'],['Budget','£18m over 5 years (+2 optional)'],['Method','Open procedure, MEAT 60/30/10'],['Key deliverables','Business case, service specification, evaluation model, transition plan']],
  phases:[
{title:'1. Brief & Context', html:`
<h3>Background</h3>
<p>Northshire County Council’s current IT outsourcing contract with <b>“Incumbent Ltd”</b> expires in 14 months. It covers the service desk, end-user devices, data-centre infrastructure and network support for <b>4,500 staff</b> at <b>62 sites</b> (offices, libraries, depots, care homes).</p>
<p>The contract was signed 7 years ago. Since then the council has moved to Microsoft 365, adopted hybrid working and suffered a ransomware near-miss. Satisfaction with IT is low.</p>
<h3>Trigger &amp; business need</h3>
<div class="callout"><b>Problem statement</b>The problem of <i>an expiring, outdated IT contract with poor service performance</i> affects <i>4,500 staff and the residents they serve</i>, the impact of which is <i>lost productivity (est. 9,600 staff-hours/year waiting on IT), cyber risk and £410k/yr in avoidable costs</i>. A successful solution would <i>deliver a modern, secure, user-centred IT service with measurable SLAs at equal or lower cost</i>.</div>
<h3>Objectives (SMART)</h3>
${T(['ID','Objective','Measure'],[
['OBJ-1','Award a compliant contract before current expiry','Contract signed ≥ 3 months before expiry'],
['OBJ-2','Improve user satisfaction','From 2.9/5 to ≥ 4.2/5 within 12 months of service start'],
['OBJ-3','Reduce annual run cost','≥ 8% saving vs current £3.9m/yr baseline'],
['OBJ-4','Improve cyber resilience','Cyber Essentials Plus + ISO 27001 supplier; critical patches ≤ 14 days'],
['OBJ-5','Deliver social value','≥ 10% of evaluation; local apprenticeships']])}
<h3>Scope</h3>
<div class="grid2"><div class="card small"><b>In scope</b><ul><li>Service desk (24×7 P1)</li><li>End-user computing: 5,200 laptops, 900 mobiles</li><li>Infrastructure &amp; hosting (hybrid)</li><li>LAN/WAN/Wi-Fi at 62 sites</li><li>Security operations (SOC)</li><li>Transition-in from incumbent</li></ul></div>
<div class="card small"><b>Out of scope</b><ul><li>Line-of-business application development</li><li>Microsoft 365 licensing (separate framework)</li><li>Schools’ IT</li><li>Telephony (contract runs to 2029)</li></ul></div></div>`},
{title:'2. Stakeholders & Governance', html:`
${T(['Stakeholder','Role / interest','Power','Interest','Strategy'],[
['Director of Resources','Senior Responsible Owner (SRO) – budget holder','High','High','Manage closely'],
['Head of IT','Service owner; will manage the supplier','High','High','Manage closely'],
['Procurement Lead','Ensures legal compliance of process','High','Medium','Keep satisfied / partner'],
['Legal Services','Contract terms, TUPE','High','Low','Keep satisfied'],
['Finance Business Partner','Affordability, budget profiling','Medium','Medium','Consult'],
['Service area leads (Social Care, Highways, Libraries)','End users with distinct needs','Medium','High','Keep informed / consult'],
['Information Security Officer','Security requirements & assurance','Medium','High','Consult closely'],
['Staff (4,500)','Daily users','Low','High','Keep informed; survey'],
['Incumbent supplier','Exit obligations, possible bidder','Medium','High','Manage carefully (fairness!)'],
['Trade unions','TUPE impact on 38 in-house staff','Medium','Medium','Consult formally']])}
<h3>Governance</h3>
${FLOW(['Cabinet (award decision)','Programme Board (SRO chair, monthly)','Procurement Working Group (weekly)','Evaluation panels'])}
<h3>RACI (extract)</h3>
${T(['Deliverable','SRO','Head IT','Procurement','BA','Legal'],[
['Business case','A','C','C','R','I'],['Service specification','I','A','C','R','C'],['Evaluation model','C','C','A','R','C'],['ITT pack issue','I','C','A/R','C','C'],['Contract','A','C','R','C','R']])}
<div class="callout warn"><b>Fairness &amp; conflicts</b>All evaluators sign conflict-of-interest declarations. Contact with bidders goes only through the e-tendering portal during the procurement.</div>`},
{title:'3. AS-IS Service Assessment', html:`
<h3>Elicitation used</h3>
<ul><li><b>Document analysis</b>: current contract, 24 months of SLA reports, incident data export (61,400 tickets)</li>
<li><b>Survey</b>: all staff (1,312 responses – 29%)</li><li><b>Interviews</b>: 14 service-area leads, Head of IT, InfoSec</li>
<li><b>Observation</b>: 2 days at the service desk and 3 site visits (depot, care home, library)</li><li><b>Workshops</b>: 3 pain-point workshops with IT staff</li></ul>
<h3>Key findings from data</h3>
${T(['Metric','Contract target','Actual (24-mo avg)','RAG'],[
['P1 resolution ≤ 4h','95%','81%','🔴'],['First contact resolution','70%','52%','🔴'],['Service requests ≤ 3 days','90%','74%','🔴'],
['Device refresh cycle','4 years','6.5 yrs avg age','🔴'],['Availability core systems','99.5%','99.6%','🟢'],['Critical patching ≤ 14d','—','38%','🔴']])}
<h3>Pain points (survey + interviews)</h3>
<ol><li>Long waits on the phone (avg 11 min); no self-service portal</li><li>New starter laptops take 12 days (target 3)</li><li>Rural sites have poor Wi-Fi; care homes rely on paper as a result</li><li>SLA measured at “ticket closed”, not “user satisfied” → watermelon reporting (green outside, red inside)</li><li>No continuous improvement obligation; contract changes are slow and expensive</li></ol>
<h3>AS-IS: New starter process</h3>
<div class="swim">
<div class="lane"><div class="ln">Manager</div><div class="lc">${FLOW(['Email HR','Email IT form (paper scan)'])}</div></div>
<div class="lane"><div class="ln">HR</div><div class="lc">${FLOW(['Create employee in HR system'])}</div></div>
<div class="lane"><div class="ln">Supplier desk</div><div class="lc">${FLOW(['Log ticket','Request approval','Order device','Build image','Courier'])}</div></div>
<div class="lane"><div class="ln">Starter</div><div class="lc">${FLOW(['Waits ~12 days','Borrows colleague PC'])}</div></div></div>
<p class="small muted">Root cause: no integration between HR system and ITSM tool; manual approvals; no stock of pre-built devices.</p>`},
{title:'4. Market Engagement & Options', html:`
<h3>Request for Information (RFI)</h3>
<p>Published a Preliminary Market Engagement notice and RFI. 11 suppliers responded; 9 attended a supplier day.</p>
${T(['RFI question','What we learned'],[
['Single prime vs multi-sourced (SIAM) model?','Mid-tier suppliers favoured lots; large integrators preferred single contract'],
['Pricing models?','Per-user-per-month common; outcome-based pricing emerging'],
['Feasible transition period?','4–6 months; 3 months is high risk'],
['Innovation?','Self-service portals, automation, Autopilot device provisioning, AIOps']])}
<h3>Options considered</h3>
${T(['Option','Description','Pros','Cons'],[
['A. Do nothing / extend','Extend current contract 2 years','No transition risk','Not legally permitted beyond extension terms; poor performance continues'],
['B. Like-for-like re-tender','Same scope, one supplier','Simple, one contract','Locks in old model; limited competition'],
['C. Multi-lot with SIAM <b>(preferred)</b>','Lot 1 Service desk &amp; EUC; Lot 2 Infrastructure &amp; network; Lot 3 Security (SOC); council-led service integration','Competition, specialist quality, SME access','Integration complexity; needs in-house SIAM capability'],
['D. Insource','Bring all IT in-house','Control, flexibility','High cost, skills shortages, TUPE in']])}
<p>Option C was recommended to Programme Board, with a lightweight in-house Service Integration team (4 FTE).</p>`},
{title:'5. Service Requirements Specification', html:`
<p>Requirements are <b>outcome-based</b> and <b>supplier-neutral</b>. Each has an ID, priority (M = mandatory pass/fail, S = scored) and traceability to objectives.</p>
<h3>Lot 1 – Service desk &amp; End-User Computing (extract)</h3>
${T(['ID','Requirement','Pri','Obj'],[
['SD-01','The Supplier shall provide a service desk available 08:00–18:00 Mon–Fri, with 24×7×365 cover for P1 incidents.','M','OBJ-2'],
['SD-04','The Supplier shall provide a self-service portal with knowledge base, request catalogue and ticket tracking, accessible on mobile and meeting WCAG 2.2 AA.','M','OBJ-2'],
['SD-07','The Supplier shall achieve First Contact Resolution of ≥ 70% for calls/chats.','S','OBJ-2'],
['SD-11','The Supplier shall measure user satisfaction after every closed ticket and report monthly (target ≥ 4.2/5).','M','OBJ-2'],
['EUC-02','The Supplier shall deliver a ready-to-use device to new starters on day 1 where HR notifies ≥ 5 working days in advance.','S','OBJ-2'],
['EUC-05','The Supplier shall manage a device refresh so no device exceeds 4 years age.','S','OBJ-4'],
['EUC-09','The Supplier shall support zero-touch device provisioning (e.g. Windows Autopilot or equivalent).','S','OBJ-2']])}
<h3>Lot 3 – Security (extract)</h3>
${T(['ID','Requirement','Pri'],[
['SEC-01','The Supplier shall hold ISO/IEC 27001 certification and Cyber Essentials Plus for the duration of the contract.','M'],
['SEC-03','The Supplier shall provide 24×7 security monitoring with P1 security incident triage within 15 minutes.','M'],
['SEC-06','Critical security patches shall be applied within 14 days of release; high within 30 days.','M'],
['SEC-09','All council data shall be stored and processed within the UK.','M']])}
<h3>Non-functional / commercial requirements</h3>
<ul><li><b>Service levels</b> with service credits capped at 12% of monthly charges</li><li><b>Continuous improvement</b>: annual 3% efficiency or innovation plan</li><li><b>Exit</b>: full exit plan within 3 months of start; data and knowledge return</li><li><b>Social value</b>: e.g. 6 local apprenticeships, digital inclusion volunteering</li><li><b>Integration</b>: Supplier ITSM shall integrate with council SIAM tool via open APIs</li></ul>
<h3>TO-BE: New starter process</h3>
<div class="swim">
<div class="lane"><div class="ln">Manager</div><div class="lc">${FLOW(['Approve starter in HR system'])}</div></div>
<div class="lane"><div class="ln">HR system</div><div class="lc">${FLOW(['Starter record → API to ITSM'])}</div></div>
<div class="lane"><div class="ln">ITSM / Supplier</div><div class="lc">${FLOW(['Auto-create account &amp; licence','Allocate stock device','Autopilot profile','Deliver to site'])}</div></div>
<div class="lane"><div class="ln">Starter</div><div class="lc">${FLOW(['Signs in on day 1 ✓'])}</div></div></div>`},
{title:'6. Evaluation Model', html:`
<h3>Stage 1 – Selection (pass/fail)</h3>
<p>Mandatory exclusions, financial standing (turnover ≥ 2× annual contract value), insurances, ISO 27001, Cyber Essentials Plus, 3 relevant references.</p>
<h3>Stage 2 – Award: MEAT (Lot 1)</h3>
${T(['Criterion','Weight','Sub-criteria / questions'],[
['Quality','60%','Q1 Service desk &amp; self-service approach (15%) · Q2 EUC &amp; device lifecycle (12%) · Q3 Transition-in plan (12%) · Q4 Security &amp; compliance (8%) · Q5 Continuous improvement &amp; innovation (8%) · Q6 Account management &amp; SIAM collaboration (5%)'],
['Price','30%','5-year total evaluated price from pricing schedule'],
['Social value','10%','Local jobs, apprenticeships, environment, digital inclusion']])}
<h3>Scoring</h3>
<p>Quality questions scored 0–5 by each evaluator independently, then <b>moderated</b> to a consensus score. Minimum threshold: any score of 0–1, or total quality &lt; 50% of available marks = bid excluded.</p>
<p><b>Weighted quality score</b> = (score ÷ 5) × weight<br><b>Price score</b> = (lowest price ÷ bidder price) × 30</p>
<div class="callout tip"><b>BA insight</b>Each scored question maps to requirement IDs so evaluators know exactly what “good” looks like. Model answers and evaluator guidance are written before the ITT is issued.</div>`},
{title:'7. Business Case', html:`
<h3>Five-year cost comparison (£k)</h3>
${T(['Cost','Do nothing (extend)','B. Single re-tender','C. Multi-lot + SIAM'],[
['Supplier charges (5 yr)','19,500','17,600','16,200'],['In-house SIAM team','0','0','1,300'],['Transition &amp; procurement','150','650','900'],['Cyber incident risk (expected loss)','1,200','600','450'],['<b>Total</b>','<b>20,850</b>','<b>18,850</b>','<b>18,850</b>']])}
<h3>Benefits (non-financial and financial)</h3>
<ul><li><b>Productivity</b>: 9,600 hrs/yr lost waiting → target 3,000 hrs. At £28/hr = <b>£185k/yr</b> non-cashable.</li><li>Better competition across lots → lower unit prices</li><li>Reduced lock-in; SME participation; local social value</li></ul>
<p><b>Recommendation:</b> Option C – equal total cost to B but better quality outcomes, lower risk and greater flexibility. Approved by Cabinet with a budget envelope of £18m.</p>
<h3>Key risks</h3>
${T(['Risk','L','I','Mitigation','Owner'],[
['Transition delayed – service gap','M','H','6-month transition window; incumbent exit plan enforced; parallel running','Head of IT'],
['Low market response for Lot 3','L','M','Market engagement; realistic requirements','Procurement'],
['Legal challenge from unsuccessful bidder','L','H','Transparent criteria; documented moderation; standstill period','Procurement'],
['In-house SIAM skills gap','M','M','Recruit early; SIAM training','Head of IT'],
['TUPE disputes','M','M','Early union consultation; accurate staff data','HR']])}`},
{title:'8. Tender, Evaluation & Award', html:`
<h3>Timeline</h3>
${FLOW(['ITT published (wk 0)','Clarifications (wk 1–4)','Deadline (wk 6)','Compliance check','Evaluation (wk 7–9)','Moderation (wk 10)','Award decision (wk 12)','Standstill 8 working days','Contract signed (wk 14)'])}
<h3>Lot 1 evaluation results</h3>
${T(['Bidder','Quality (60)','5-yr price','Price (30)','Social value (10)','Total','Rank'],[
['Alpha Digital','49.2','£9.40m','28.2','7.0','<b>84.4</b>','1'],['BlueRiver IT','52.8','£10.60m','25.0','6.0','83.8','2'],['CoreServe','40.8','£8.84m','30.0','5.0','75.8','3'],['Delta Systems','33.6','£9.10m','—','—','Excluded*','—']])}
<p class="small muted">*Delta scored 1/5 on Transition plan (below threshold). Price score for Alpha = 8.84 ÷ 9.40 × 30 = 28.2.</p>
<div class="callout"><b>Clarifications log</b>All 87 bidder questions and answers were published anonymously to all bidders. Example: “Q23 – How many devices are at end-of-life? A: 1,740 laptops exceed 5 years (see Appendix D, asset register).”</div>
<p>Award letters give each bidder their scores, the winner’s scores and reasons, then the standstill period begins.</p>`},
{title:'9. Transition & Mobilisation', html:`
<h3>Transition plan (6 months)</h3>
${T(['Month','Key activities'],[
['1','Contract kick-off; governance set-up; incumbent exit plan triggered; TUPE information exchange'],
['2','Knowledge transfer &amp; shadowing; ITSM tool configuration; integration with HR system'],
['3','Data migration (CMDB, 61k tickets history, knowledge articles); asset audit'],
['4','Service desk dry runs; self-service portal UAT with 50 users; comms campaign'],
['5','Operational Acceptance Testing; Go/No-Go; cutover weekend'],
['6','Hypercare with daily service reviews; incumbent exit completion']])}
<h3>Service readiness criteria (Go/No-Go)</h3>
<ul><li>Staff recruited / TUPE’d and trained (≥95%)</li><li>Portal and ITSM integrations tested; UAT signed off</li><li>Knowledge base ≥ 300 articles migrated</li><li>Major incident &amp; security runbooks tested</li><li>Service reporting dashboard live</li></ul>
<h3>BA activities during transition</h3>
<p>Maintain RTM (contract requirements → transition test evidence), write UAT scenarios for portal and new-starter integration, run lessons-learned workshops, support change communications.</p>`},
{title:'10. Service Management & Benefits', html:`
<h3>Monthly service review – KPI pack (Year 1, Month 9)</h3>
${T(['KPI','Target','Baseline','Month 9','RAG'],[
['P1 resolved ≤ 4h','95%','81%','96%','🟢'],['First contact resolution','70%','52%','68%','🟠'],['User satisfaction','4.2','2.9','4.3','🟢'],
['New starter device day 1','95%','≈10%','91%','🟠'],['Critical patches ≤ 14 days','95%','38%','97%','🟢'],['Annual run cost','£3.59m','£3.90m','£3.55m forecast','🟢']])}
<h3>Benefits realisation</h3>
<ul><li>Run cost saving of <b>9%</b> (target 8%) ✅</li><li>Lost staff hours down from 9,600 to ~3,800/yr (target 3,000) 🟠 – improvement plan agreed on FCR</li><li>6 apprenticeships created; 140 hours digital inclusion volunteering ✅</li></ul>
<div class="callout tip"><b>Lessons learned</b>1) Measuring user satisfaction per ticket prevented watermelon reporting. 2) Writing evaluator guidance early made moderation faster. 3) Start SIAM recruitment before contract award.</div>`},
{title:'⭐ Supplier-side view', html:`
<p>BAs also work for <b>bidders</b>. If you were the BA at Alpha Digital responding to this ITT, you would:</p>
<ol><li><b>Bid/No-bid analysis</b> – fit with capability, win probability, margin, risk</li><li><b>Compliance matrix</b> – map every requirement ID to “Comply / Partially / Not comply” and where it is answered</li><li><b>Win themes</b> – e.g. “Day-1 ready devices”, “Transparent experience-level agreements”</li><li><b>Solution design</b> with architects; size the service desk (calls/agent/hour, Erlang)</li><li><b>Pricing model</b> – resource costs, tools, margin, risk contingency</li><li><b>Answer quality questions</b> against the published scoring guidance with evidence and case studies</li><li><b>Clarification questions</b> to remove ambiguity</li></ol>
${T(['Req ID','Compliance','Response section','Evidence'],[['SD-01','Comply','Q1.2','Existing 24×7 P1 desk for 3 councils'],['EUC-02','Comply','Q2.3','Autopilot + regional stock hubs'],['SEC-09','Comply','Q4.1','UK-only data centres & SOC']])}`}
  ],
  exercises:[
{q:'Rewrite this weak requirement so it is testable: “The supplier must provide a good service desk that responds quickly.”', a:'e.g. “SD-02: The Supplier shall answer 90% of service desk calls within 60 seconds and 90% of chats within 30 seconds during core hours (08:00–18:00 Mon–Fri), measured monthly from telephony/chat system data.”'},
{q:'Bidder X quality = 45/60, price £9.0m; lowest price £8.84m; social value 8/10. Calculate the total score.', a:'Price score = 8.84 ÷ 9.0 × 30 = 29.47. Total = 45 + 29.47 + 8 = <b>82.47</b>.'},
{q:'Why is the incumbent supplier a sensitive stakeholder, and how should the BA manage them?', a:'They hold critical knowledge and data needed for transition but may also bid. Engagement must be fair (no advantage), formal (via contract exit clauses and the portal), and focused on exit obligations: asset registers, knowledge transfer, TUPE data, CMDB.'},
{q:'Identify three things that could cause “watermelon” SLA reporting and one requirement to prevent each.', a:'1) SLA stops at ticket closure → measure satisfaction per ticket (SD-11). 2) Tickets reclassified to lower priority → priority changes audited and reported. 3) Re-opened tickets counted as new → measure reopen rate and include in SLA. Also experience-level agreements (XLAs).'},
{q:'List five mandatory (pass/fail) criteria appropriate for this tender.', a:'Financial standing (turnover ≥ 2× annual value), ISO 27001, Cyber Essentials Plus, UK data residency, minimum insurances (e.g. £10m professional indemnity), no grounds for exclusion, acceptance of key contract terms.'}
  ]
});

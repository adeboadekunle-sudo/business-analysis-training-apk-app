// New modules m15–m19 and module ordering
MODULES.push({
  id:'m15', icon:'🗺️', title:'BA Planning & Monitoring', level:'Intermediate', mins:30,
  summary:'Plan the BA approach, estimate BA effort, manage information and measure BA performance (BABOK KA 1).',
  lessons:[
{title:'Planning the BA Approach', html:`
<p>Before diving into elicitation, agree <b>how</b> business analysis will be done on this initiative.</p>
${T(['Decision','Options','Influenced by'],[
['Overall approach','Predictive, adaptive or hybrid','Uncertainty, regulation, contract type'],
['Formality and detail','Formal BRD/FRS vs stories and models','Audience, risk, vendor location'],
['Timing of BA work','Upfront vs just-in-time','Delivery method, stakeholder availability'],
['Elicitation techniques','Interviews, workshops, observation…','Stakeholder numbers and locations'],
['Prioritisation','MoSCoW, WSJF, scoring','Decision-making culture'],
['Change control','Formal board vs PO backlog','Governance, contract'],
['Approval','Who signs what, and when','Organisational authority']])}
<h4>BA plan contents</h4>
<p>Scope of BA work · approach · stakeholders and engagement · deliverables and formats · activities and schedule · effort estimate · tools and repositories · governance (approvals, change) · assumptions and risks · BA performance measures.</p>`},
{title:'Estimating BA Effort', html:`
<p>BA effort is often underestimated. Build it bottom-up from deliverables and activities.</p>
${T(['Activity','Unit','Qty','Days/unit','Days'],[
['Stakeholder interviews (prep, run, write-up)','Interview','14','0.5','7'],
['Workshops (prep, run, write-up)','Workshop','8','1.5','12'],
['AS-IS process maps','Process','6','1','6'],
['TO-BE process maps','Process','6','1.5','9'],
['Requirements (BRD) writing and reviews','Section','10','1.5','15'],
['User stories and refinement (6 sprints)','Sprint','6','3','18'],
['UAT preparation and support','Week','3','4','12'],
['Contingency (15%)','','','','12'],
['<b>Total</b>','','','','<b>91 days</b>']])}
<p class="small muted">Rules of thumb: BA effort is often 10–15% of total project effort for IT change, with one BA to every 5–7 developers in Agile teams. Use them as a sanity check only.</p>`},
{title:'Information Management', html:`
<p>Decide how BA information will be stored, structured, accessed and reused.</p>
<ul><li><b>Repository</b>: Confluence space, SharePoint, Jira, Azure DevOps, a requirements tool</li><li><b>Structure</b>: by capability, feature or document? Use consistent page templates</li><li><b>Naming and IDs</b>: BR-, FR-AREA-###, NFR-CAT-##, US-###</li><li><b>Access</b>: who can view, comment, edit or approve</li><li><b>Traceability</b>: links between objectives, requirements, stories, tests</li><li><b>Retention</b>: what is kept after the project (rules, models, decisions)</li></ul>
<div class="callout tip"><b>Decision log</b>Keep a simple decision log (ID, date, decision, rationale, who decided, alternatives rejected). It saves hours when someone asks six months later, “Why did we do it this way?”</div>`},
{title:'Measuring BA Performance', html:`
${T(['Measure','What it tells you'],[
['% of requirements changed after baseline (volatility)','Quality of elicitation, or a changing environment'],
['Defects traced to requirements (missing or wrong)','Requirement quality'],
['Stories “ready” 1 sprint ahead','Refinement health'],
['Rework or clarification requests from developers','Clarity of specifications'],
['Stakeholder satisfaction with BA (survey)','Engagement effectiveness'],
['Cycle time from idea to ready','Flow of analysis work'],
['Benefits achieved vs planned','Ultimate value of the analysis']])}
<p>Run a short <b>BA retrospective</b> at each phase end: what worked, what didn’t, what to change. Feed improvements into the organisation’s BA practice (templates, training, standards).</p>`}
  ]
});

MODULES.push({
  id:'m16', icon:'⚙️', title:'Process Improvement & Automation', level:'Advanced', mins:40,
  summary:'Lean, Six Sigma DMAIC, root-cause tools, RPA and workflow automation, and how to pick processes to automate.',
  lessons:[
{title:'Lean Thinking', html:`
<h4>Five Lean principles</h4>
<ol><li><b>Value</b>: define it from the customer’s perspective</li><li><b>Value stream</b>: map all the steps and remove waste</li><li><b>Flow</b>: make the remaining steps flow without interruption</li><li><b>Pull</b>: produce only what the customer asks for</li><li><b>Perfection</b>: continuous improvement (kaizen)</li></ol>
<h4>8 wastes (TIMWOODS) in office processes</h4>
${T(['Waste','Office example'],[['Transport','Emailing files between teams; moving paper'],['Inventory','Backlog of unprocessed invoices'],['Motion','Switching between 5 systems to answer one query'],['Waiting','Waiting for approvals or information'],['Over-production','Reports nobody reads'],['Over-processing','Triple approval for £50 purchases'],['Defects','Keying errors, rework'],['Skills','Graduates doing data entry']])}
<h4>Lean tools</h4>
<p>5S (sort, set, shine, standardise, sustain) · standard work · visual management · kaizen events · poka-yoke (error-proofing, for example drop-downs instead of free text).</p>`},
{title:'Six Sigma DMAIC', html:`
${T(['Phase','Goal','Tools'],[
['Define','Problem, scope, customer CTQs (critical to quality)','Project charter, SIPOC, VOC'],
['Measure','Baseline current performance','Data collection plan, process map, metrics'],
['Analyse','Find root causes','Fishbone, 5 Whys, Pareto, regression'],
['Improve','Develop and test solutions','Brainstorming, pilots, FMEA'],
['Control','Sustain the gains','Control charts, SOPs, dashboards']])}
<h4>Pareto analysis (80/20)</h4>
${T(['Invoice exception reason','Count','Cumulative %'],[['PO number missing','410','41%'],['Price mismatch with PO','260','67%'],['Goods not receipted','150','82%'],['Duplicate invoice','90','91%'],['Wrong VAT','50','96%'],['Other','40','100%']])}
<p>The top three causes = 82% of exceptions. Fix those first: supplier PO compliance, price-file updates, receipting reminders.</p>
<p class="small muted">Sigma level: 3σ ≈ 66,807 defects per million opportunities (DPMO); 6σ ≈ 3.4 DPMO.</p>`},
{title:'RPA & Intelligent Automation', html:`
<p><b>Robotic Process Automation</b> (RPA) uses software “bots” that mimic human actions in user interfaces: clicking, typing, copying data between systems.</p>
${T(['Technology','What it does','Example'],[
['RPA (attended / unattended)','Rule-based UI automation','Copy invoice data from email into the ERP'],
['IDP (Intelligent Document Processing)','OCR + AI to extract data from documents','Read supplier name, amount and VAT from PDF invoices'],
['Workflow / BPM','Orchestrate tasks, approvals, SLAs','Invoice approval routing'],
['APIs / integration','System-to-system data exchange','Bank feed into the ERP (preferred over RPA when available)'],
['Generative AI / agents','Understand text, draft, classify, decide with guardrails','Classify emails; draft replies for agent review'],
['Process mining','Reconstruct real processes from system logs','Find the 47 variants of purchase-to-pay']])}
<div class="callout warn"><b>RPA pitfalls</b>Bots break when screens change; automating a bad process just makes bad things happen faster; a “shadow IT” bot estate becomes unsupportable. Fix the process first, prefer APIs, and set up an automation Centre of Excellence.</div>`},
{title:'Selecting Processes to Automate', html:`
<h4>Automation suitability criteria</h4>
${T(['Criterion','Good candidate','Poor candidate'],[['Rules','Clear, rule-based','Needs judgement'],['Inputs','Structured, digital','Handwritten, highly variable'],['Volume','High, repetitive','Rare'],['Stability','Process and systems stable','Systems being replaced soon'],['Exceptions','Low exception rate (&lt;20%)','Mostly exceptions'],['Value','Errors costly; SLA pressure','Low impact']])}
<h4>Scoring example</h4>
${T(['Process','Volume/mo','Mins each','Rule-based (1–5)','Stability (1–5)','FTE potential','Priority'],[
['Supplier invoice entry','6,000','6','4','4','3.7','High'],['New-starter account set-up','80','45','5','3','0.4','Medium'],['Customer complaint handling','900','25','2','4','—','Low (judgement)']])}
<p class="small">FTE potential = volume × minutes ÷ (≈ 7,800 productive minutes per FTE per month). Invoice entry: 6,000 × 6 = 36,000 min → 4.6 FTE of effort, of which ~80% is automatable ≈ 3.7 FTE.</p>
<h4>BA deliverables for automation</h4>
<p>Process Definition Document (PDD): step-by-step AS-IS with screenshots, rules, exceptions, volumes · TO-BE design · exception handling · bot test cases · benefits tracking (hours saved, error rate, cycle time).</p>`}
  ]
});

MODULES.push({
  id:'m17', icon:'🎨', title:'UX & Product Discovery for BAs', level:'Intermediate', mins:35,
  summary:'Design thinking, personas, customer journey maps, wireframes, usability testing and accessibility.',
  lessons:[
{title:'Design Thinking', html:`
${FLOW(['Empathise','Define','Ideate','Prototype','Test'])}
${T(['Stage','BA activities'],[['Empathise','Interviews, observation, diary studies, analytics'],['Define','Problem statements, “How might we…?” questions, personas'],['Ideate','Brainstorming, crazy 8s, SCAMPER'],['Prototype','Paper sketches, clickable wireframes (Figma, Balsamiq)'],['Test','Usability tests with 5 users; iterate']])}
<p><b>“How might we…” example:</b> How might we let customers freeze a lost card in under 10 seconds, without calling us?</p>
<div class="callout"><b>Double Diamond</b>Discover (diverge) → Define (converge) → Develop (diverge) → Deliver (converge). The first diamond makes sure you are solving the right problem.</div>`},
{title:'Personas & Journey Maps', html:`
<h4>Persona (based on research, not guesswork)</h4>
<div class="card small"><b>“Busy Bilal”</b>, 34, nurse working shifts<br><b>Goals</b>: check balance between shifts; avoid overdraft fees; save for a holiday<br><b>Frustrations</b>: website logs him out; can’t reach call centre outside 9–5; doesn’t know what’s pending<br><b>Tech</b>: Android, uses apps one-handed on breaks<br><b>Quote</b>: “I just want to know what I can spend today.”</div>
<h4>Customer journey map: “Lost my card”</h4>
${T(['Stage','Notice loss','Try to block','Wait for new card','Use new card'],[
['Actions','Searches bag','Calls bank; on hold 22 min','Waits 7 days','Updates subscriptions'],
['Touchpoints','—','Phone IVR','Post','Merchants'],
['Emotion','😟','😡','😐','😤'],
['Pain points','Fear of fraud','Long wait, out of hours','No cash access','Payments fail'],
['Opportunities','In-app card freeze','Instant freeze 24×7','Virtual card instantly','Card details push to wallet']])}
<p>Journey maps show where to focus. Each opportunity becomes an epic in the backlog.</p>`},
{title:'Wireframes & Prototypes', html:`
${T(['Fidelity','Tools','Use'],[['Low (sketch)','Paper, whiteboard','Explore many ideas quickly'],['Medium (wireframe)','Balsamiq, Figma, draw.io','Agree layout, content and flow'],['High (clickable prototype)','Figma, Axure','Usability testing, stakeholder sign-off']])}
<pre>┌────────────────────────────┐
│ ☰  Pocket Bank        🔔 2 │
│ Current account            │
│ £1,248.30   available      │
│ ──────────────────────────  │
│ [ Pay ] [ Move ] [ Card ]   │
│ Today                       │
│  Tesco            −£23.40   │
│  Salary         +£2,100.00  │
│ ──────────────────────────  │
│ Card:  ●●●● 4821  [Freeze ⏸]│
└────────────────────────────┘</pre>
<p>Annotate wireframes with requirement IDs and rules (for example “Available = balance − pending + overdraft limit (BR-07)”).</p>`},
{title:'Usability Testing & Accessibility', html:`
<h4>Usability testing</h4>
<ul><li>5 users find about 85% of usability problems (Nielsen)</li><li>Give tasks, not instructions: “You’ve lost your card. Stop anyone using it.”</li><li>Think-aloud protocol; don’t help; note where people hesitate</li><li>Measure task success rate, time on task, errors, and SUS score (System Usability Scale; above 68 is above average)</li></ul>
<h4>Accessibility (WCAG 2.2 AA): POUR principles</h4>
${T(['Principle','Examples'],[['Perceivable','Text alternatives for images; contrast ≥ 4.5:1; captions'],['Operable','Keyboard accessible; no time traps; target size ≥ 24 px'],['Understandable','Clear labels and errors; consistent navigation'],['Robust','Works with screen readers; valid markup']])}
<p>Public-sector websites and apps in the UK must meet WCAG 2.2 AA by law, and the European Accessibility Act extends similar duties to many private services such as banking. Write accessibility as a <b>Must</b> NFR and test with real assistive technology.</p>`}
  ]
});

MODULES.push({
  id:'m18', icon:'⚖️', title:'Decision Analysis & Risk', level:'Advanced', mins:30,
  summary:'Decision matrices, decision trees, expected value, risk assessment, RAID logs and issue management.',
  lessons:[
{title:'Decision Matrices', html:`
<p>A weighted decision matrix makes complex choices transparent and defensible.</p>
${T(['Criterion','Weight','Build in-house','Buy SaaS','Extend legacy'],[
['Fit to requirements','30%','5 (1.50)','4 (1.20)','2 (0.60)'],
['Time to value','20%','2 (0.40)','5 (1.00)','4 (0.80)'],
['5-year cost','20%','2 (0.40)','4 (0.80)','3 (0.60)'],
['Risk','15%','2 (0.30)','4 (0.60)','2 (0.30)'],
['Strategic alignment','15%','3 (0.45)','5 (0.75)','1 (0.15)'],
['<b>Total</b>','100%','<b>3.05</b>','<b>4.35</b>','<b>2.45</b>']])}
<ul><li>Agree criteria and weights <b>before</b> scoring the options</li><li>Score with evidence; involve several evaluators</li><li>Run a sensitivity check: does the winner change if weights shift by 10%?</li></ul>`},
{title:'Decision Trees & Expected Value', html:`
<p>Use decision trees when outcomes are uncertain.</p>
<pre>Decision: Migrate WMS in October or wait until January?
├─ Migrate Oct (cost £0 extra)
│   ├─ Success (85%) → benefit £0
│   └─ Problems in peak (15%) → loss £600k
│        EV = 0.15 × −600k = −£90k
└─ Wait until Jan (extra dual-running £70k)
    ├─ Success (90%) → −£70k
    └─ Problems (10%, off-peak) → −£70k −£150k = −£220k
         EV = 0.9 × −70k + 0.1 × −220k = −£85k</pre>
<p>Expected values are close (−£90k vs −£85k), but the October option has a <b>much worse worst case</b> (−£600k). A risk-averse company may wait. The BA presents both the expected value and the risk profile.</p>
<p><b>Expected Monetary Value (EMV)</b> = probability × impact. Use it for risk contingency budgets too.</p>`},
{title:'Risk Analysis & RAID', html:`
<h4>Risk statement format</h4>
<div class="callout">There is a risk that <i>[event]</i>, caused by <i>[cause]</i>, resulting in <i>[impact on objectives]</i>.</div>
<h4>Probability × impact matrix</h4>
${T(['','Impact 1','2','3','4','5'],[['Prob 5','5','10 🟠','15 🔴','20 🔴','25 🔴'],['4','4','8 🟠','12 🟠','16 🔴','20 🔴'],['3','3','6','9 🟠','12 🟠','15 🔴'],['2','2','4','6','8 🟠','10 🟠'],['1','1','2','3','4','5']])}
<p class="small muted">Score = probability × impact. 15 or more = red (escalate, act now); 8–12 = amber (active mitigation); 7 or less = green (monitor).</p>
<h4>Responses to threats</h4>
<p><b>Avoid</b> (change the plan) · <b>Reduce</b> (lower probability or impact) · <b>Transfer</b> (insurance, contract) · <b>Accept</b> (with contingency). For opportunities: exploit, enhance, share, accept.</p>
<h4>RAID log</h4>
${T(['Type','ID','Description','Owner','Status'],[['Risk','R-07','Key SME leaves during UAT → delay','PM','Open: backup SME named'],['Assumption','A-03','Vendor sandbox available by week 4','Vendor lead','Validated ✔'],['Issue','I-12','Sage API rate limit 100 calls/min','Architect','In progress'],['Dependency','D-05','SSO configuration by IT Security','IT Sec','Due 14 May']])}`}
  ]
});

MODULES.push({
  id:'m19', icon:'🔌', title:'Integration & Architecture for BAs', level:'Advanced', mins:35,
  summary:'APIs, REST and JSON, integration patterns, interface specifications, identity, and architecture views.',
  lessons:[
{title:'APIs, REST & JSON', html:`
<p>An <b>API</b> (Application Programming Interface) lets systems exchange data. Most modern integrations use <b>REST over HTTPS</b> with <b>JSON</b> payloads.</p>
${T(['HTTP method','Meaning','Example'],[['GET','Read','GET /customers/123'],['POST','Create','POST /orders'],['PUT / PATCH','Replace or update','PATCH /cases/88 {"status":"Resolved"}'],['DELETE','Remove','DELETE /contacts/55']])}
${T(['Status code','Meaning'],[['200 / 201','OK / Created'],['400','Bad request (validation error)'],['401 / 403','Not authenticated / not allowed'],['404','Not found'],['429','Too many requests (rate limit)'],['500 / 503','Server error / unavailable']])}
<pre>POST /api/v1/orders
{
  "customerRef": "SAGE-10442",
  "orderDate": "2026-05-14",
  "lines": [
    {"sku": "PV-430W", "qty": 12, "unitPrice": 145.00, "vatCode": "Z"},
    {"sku": "INV-5KW", "qty": 1,  "unitPrice": 980.00, "vatCode": "Z"}
  ],
  "crmOpportunityId": "006Q000001xYz"
}</pre>`},
{title:'Integration Patterns', html:`
${T(['Pattern','Description','Use when','Watch out'],[
['Synchronous request/response (API)','Caller waits for the answer','Real-time lookups (credit check)','Timeouts; availability coupling'],
['Asynchronous messaging / events','Publish event; consumers react','Order created → many systems','Eventual consistency; duplicates'],
['Batch file transfer (SFTP/CSV)','Scheduled bulk files','Payroll, bank statements, legacy','Latency; file validation'],
['Middleware / iPaaS','Central hub transforms and routes','Many systems; reuse','Cost; single point of failure'],
['Webhooks','System calls your URL when something happens','SaaS notifications','Security; retries'],
['RPA / screen scraping','Bot uses the UI','No API available','Fragile; last resort']])}
<h4>Questions a BA must answer for every interface</h4>
<p>What data? Which direction? Trigger (event or schedule)? Frequency and volume? Latency needed? Source of truth for each field? Error handling and retries? Who is alerted on failure? Security (authentication, encryption)? Logging and audit?</p>`},
{title:'Interface Specification', html:`
${T(['Section','Example: CRM → ERP order'],[
['Interface ID / name','INT-03 Create sales order'],
['Source → Target','CRM → Sage ERP via iPaaS'],
['Trigger','Opportunity stage changes to “Closed Won”'],
['Frequency / volume','Event-driven; ~40/day, peak 120/day'],
['Latency','Order in ERP within 15 minutes'],
['Data mapping','See mapping table (13 fields): customerRef ← Account.ERP_ID …'],
['Validation','Account must have ERP_ID; all lines have SKU in ERP price list'],
['Error handling','Retry 3× with back-off; then exception queue + email to Finance'],
['Security','OAuth 2.0 client credentials; TLS 1.2+; IP allow-list'],
['Idempotency','crmOpportunityId used as a unique key, so no duplicate orders'],
['Logging','All calls logged 90 days; payload masked for personal data'],
['Owner / support','Finance Systems team; P2 SLA']])}`},
{title:'Identity, Security & Architecture Views', html:`
<h4>Identity &amp; access basics</h4>
<ul><li><b>Authentication</b> (who you are) vs <b>Authorisation</b> (what you can do)</li><li><b>SSO</b> via SAML or OpenID Connect; <b>MFA</b>; <b>RBAC</b> (role-based access control); least privilege</li><li><b>Joiner-Mover-Leaver</b> processes: automate access changes from the HR system</li></ul>
<h4>Security requirements BAs often capture</h4>
<p>Data classification · encryption in transit and at rest · audit logging · segregation of duties (the person who raises a payment cannot approve it) · session timeout · password or MFA policy · penetration testing · data residency.</p>
<h4>Architecture views (TOGAF domains)</h4>
${T(['Domain','Question','BA artefact'],[['Business','What capabilities and processes?','Capability map, BPMN'],['Data','What information, who owns it?','Conceptual data model, data dictionary'],['Application','Which systems do what?','Application landscape, context diagrams'],['Technology','Where does it run?','Infrastructure, cloud diagrams (architect-led)']])}
<p>The <b>C4 model</b> (Context → Containers → Components → Code) is a simple way to read software architecture. BAs should be comfortable at the Context and Container levels.</p>`}
  ]
});

// Display order (new modules slotted where they fit the learning path)
(function(){
  const order = ['m1','m2','m15','m3','m4','m5','m6','m16','m7','m19','m8','m17','m9','m18','m10','m11','m12','m13','m14'];
  MODULES.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
})();

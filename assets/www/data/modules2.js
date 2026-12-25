// Learning modules – part 2 (uses T and FLOW helpers from modules1.js)
MODULES.push({
  id:'m7', icon:'🧩', title:'Use Cases, Data & System Modelling', level:'Intermediate', mins:35,
  summary:'Use case diagrams and specifications, context diagrams, ERDs, data dictionaries and state models.',
  lessons:[
{title:'Context Diagram', html:`
<p>A context diagram (DFD level 0) shows the system as one box and the external entities that exchange data with it. It is the fastest way to agree <b>scope</b> and <b>interfaces</b>.</p>
<div class="tbl"><table><tbody>
<tr><td style="text-align:center">Website<br><span class="small muted">→ web leads</span></td><td style="text-align:center">Email (M365)<br><span class="small muted">↔ emails, calendar</span></td><td style="text-align:center">Marketing platform<br><span class="small muted">↔ campaigns</span></td></tr>
<tr><td style="text-align:center">Sales reps<br><span class="small muted">↔ leads, opps</span></td><td style="text-align:center;background:var(--surface2)"><b>CRM SYSTEM</b></td><td style="text-align:center">ERP (Finance)<br><span class="small muted">← orders, invoices</span></td></tr>
<tr><td style="text-align:center">Service agents<br><span class="small muted">↔ cases</span></td><td style="text-align:center">Managers<br><span class="small muted">← dashboards</span></td><td style="text-align:center">Customers<br><span class="small muted">↔ portal, surveys</span></td></tr>
</tbody></table></div>`},
{title:'Use Case Specification', html:`
<p>A use case describes an interaction between an <b>actor</b> and the system that achieves a goal.</p>
${T(['Field','Content'],[
['ID / Name','UC-07 Convert Lead to Opportunity'],['Primary actor','Sales Rep'],['Preconditions','Lead exists with status “Qualified”; rep is lead owner'],
['Trigger','Rep selects “Convert” on the lead record'],
['Main success scenario','1. System displays conversion screen pre-filled with lead data<br>2. Rep selects existing account or creates new<br>3. Rep enters opportunity value, stage and close date<br>4. System checks for duplicate contacts<br>5. System creates Account, Contact and Opportunity and links activity history<br>6. System sets lead status to “Converted”'],
['Alternative flows','4a. Duplicate found → system shows matches; rep merges or proceeds'],
['Exceptions','5a. ERP customer check unavailable → opportunity saved, flagged “ERP sync pending”'],
['Postconditions','Opportunity visible in pipeline; lead read-only'],
['Business rules','BR-12: Opportunity value mandatory if stage ≥ “Proposal”']])}`},
{title:'Entity Relationship Diagram (ERD)', html:`
<p>An ERD shows the main data entities and how they relate. Cardinality: <b>1:1</b>, <b>1:N</b>, <b>M:N</b>.</p>
<pre>ACCOUNT (1) ────< (N) CONTACT
ACCOUNT (1) ────< (N) OPPORTUNITY
OPPORTUNITY (N) >──< (N) PRODUCT     via OPPORTUNITY_LINE
ACCOUNT (1) ────< (N) CASE
USER (1) ───────< (N) LEAD / OPPORTUNITY / CASE  (owner)
ACTIVITY (N) >──── (1) any record   (calls, emails, meetings)</pre>
<h4>Data dictionary (extract)</h4>
${T(['Entity.Attribute','Type','Mandatory','Rule / Source'],[['Account.Name','Text(255)','Y','Unique per country'],['Account.ERP_ID','Text(20)','N','From ERP; read-only'],['Opportunity.Stage','Picklist','Y','Prospect, Qualify, Proposal, Negotiate, Won, Lost'],['Opportunity.Amount','Currency','If stage ≥ Proposal','GBP; ≥0'],['Contact.Email','Email','N','Valid format; consent flag required for marketing']])}`},
{title:'State & Activity Models', html:`
<p>A <b>state diagram</b> shows the lifecycle of one object – great for finding missing business rules.</p>
${FLOW(['New','Working','Qualified','Converted'])}
<p class="small">Also: Working → <b>Disqualified</b> (reason mandatory). Disqualified → Working (only by manager).</p>
<h4>Case (service ticket) lifecycle</h4>
${FLOW(['New','Assigned','In progress','Awaiting customer','Resolved','Closed'])}
<p class="small muted">Rule: auto-close Resolved cases after 7 days without customer response; reopen if customer replies within 14 days.</p>`}
  ]
});

MODULES.push({
  id:'m8', icon:'🔄', title:'Agile Business Analysis', level:'Intermediate', mins:35,
  summary:'User stories, INVEST, acceptance criteria (Gherkin), story mapping, backlog refinement and Scrum ceremonies.',
  lessons:[
{title:'User Stories & INVEST', html:`
<div class="story"><span class="as">As a</span> <b>sales rep</b>, <span class="as">I want</span> <b>new web leads assigned to me automatically</b>, <span class="as">so that</span> <b>I can contact prospects within 4 hours</b>.</div>
<p>Good stories are <b>INVEST</b>: Independent, Negotiable, Valuable, Estimable, Small, Testable.</p>
<p>The <b>3 Cs</b>: <b>Card</b> (the short story) · <b>Conversation</b> (details discussed) · <b>Confirmation</b> (acceptance criteria).</p>
<h4>Splitting large stories (epics)</h4>
<ul><li>By workflow step (capture → assign → notify)</li><li>By business rule (region vs product-based assignment)</li><li>By data variation (UK leads first, then EU)</li><li>By happy path vs exceptions</li><li>By interface (web form now, chatbot later)</li></ul>`},
{title:'Acceptance Criteria (Gherkin)', html:`
<pre>Feature: Automatic lead assignment

Scenario: Lead assigned by territory
  Given a web lead is submitted with postcode "M1 4AB"
  And "Jane Smith" owns the North West territory
  When the lead is created in the CRM
  Then the lead owner is set to "Jane Smith"
  And Jane receives a notification within 1 minute

Scenario: No territory match
  Given a web lead is submitted with an unknown postcode
  When the lead is created
  Then the lead is assigned to the "Unassigned Leads" queue
  And the Sales Manager is notified</pre>
<p>Definition of Ready (DoR): story is INVEST, has acceptance criteria, dependencies known, estimated.<br>Definition of Done (DoD): coded, tested, AC met, documented, PO accepted, deployed to test.</p>`},
{title:'Story Mapping & MVP', html:`
<p>A <b>story map</b> arranges user activities left-to-right (the backbone) and stories top-to-bottom by priority. Draw a line to define the <b>MVP / Release 1</b>.</p>
${T(['Capture lead','Qualify','Convert','Manage pipeline','Report'],[
['Web-to-lead form','Lead scoring fields','Convert to opp','Kanban by stage','Pipeline dashboard'],
['Auto-assignment','Log calls','Duplicate check','Forecast category','Win/loss report'],
['<i>— MVP line —</i>','<i>—</i>','<i>—</i>','<i>—</i>','<i>—</i>'],
['Chatbot capture','AI lead score','Quote generation','Mobile offline','Predictive forecast']])}`},
{title:'Scrum Ceremonies & the BA', html:`
${T(['Event','BA contribution'],[
['Backlog refinement','Write/split stories, add AC, clarify rules, model data'],
['Sprint planning','Answer questions, confirm priorities with PO'],
['Daily stand-up','Unblock questions on requirements'],
['Sprint review','Demo with stakeholders, capture feedback as new items'],
['Retrospective','Improve the requirements process']])}
<div class="callout"><b>Hybrid reality</b>Many organisations use “Water-Scrum-Fall”: a BRD & business case up front (for funding / procurement), Agile delivery, then formal UAT &amp; release. The sample projects in this app reflect that.</div>`}
  ]
});

MODULES.push({
  id:'m9', icon:'💷', title:'Business Case & Financial Analysis', level:'Intermediate', mins:35,
  summary:'Options analysis, cost-benefit analysis, ROI, NPV, IRR, payback and total cost of ownership.',
  lessons:[
{title:'Structure of a Business Case', html:`
<p>The UK Treasury “Five Case Model” is widely used, especially in public-sector tenders:</p>
${T(['Case','Question answered'],[['Strategic','Is there a compelling case for change?'],['Economic','Which option offers best value for money?'],['Commercial','Can it be procured/delivered commercially?'],['Financial','Is it affordable?'],['Management','Can it be delivered successfully?']])}
<h4>Options analysis</h4>
<p>Always include a <b>“Do nothing / Business as usual”</b> baseline. Typical options: do nothing · do minimum · build in-house · buy COTS / SaaS · outsource.</p>`},
{title:'Key Financial Measures', html:`
${T(['Measure','Formula','Interpretation'],[
['ROI','(Total benefits − Total costs) ÷ Total costs × 100','% return; higher is better'],
['Payback period','Time until cumulative net cash flow ≥ 0','Shorter is lower risk'],
['NPV','Σ (Net cash flow<sub>t</sub> ÷ (1 + r)<sup>t</sup>)','> 0 = creates value at discount rate r'],
['IRR','Discount rate where NPV = 0','Compare with hurdle rate'],
['TCO','Acquisition + implementation + run + exit costs over life','Compare like-for-like options']])}
<h4>Worked example (CRM, 3 years, 8% discount)</h4>
${T(['Year','Costs','Benefits','Net','Discount factor','PV'],[
['0','£180,000','£0','−£180,000','1.000','−£180,000'],['1','£95,000','£210,000','£115,000','0.926','£106,481'],
['2','£95,000','£260,000','£165,000','0.857','£141,461'],['3','£95,000','£280,000','£185,000','0.794','£146,860']])}
<p><b>NPV ≈ £214,802</b> · ROI = (750k − 465k) ÷ 465k ≈ <b>61%</b> · Payback ≈ <b>1.4 years</b>.</p>
<p>👉 Use the <b>NPV / ROI calculator</b> in Tools.</p>`},
{title:'Costs & Benefits Checklist', html:`
<div class="grid2"><div class="card"><b>Costs</b><ul class="small"><li>Licences / subscriptions</li><li>Implementation partner</li><li>Internal staff time (backfill)</li><li>Data migration &amp; cleansing</li><li>Integration / middleware</li><li>Training &amp; change management</li><li>Hardware / hosting</li><li>Support &amp; maintenance</li><li>Contingency (10–20%)</li><li>Exit / decommissioning</li></ul></div>
<div class="card"><b>Benefits</b><ul class="small"><li><b>Cashable</b>: reduced licence/hardware, fewer FTEs, avoided costs</li><li><b>Non-cashable</b>: time saved redeployed</li><li><b>Revenue</b>: higher conversion, retention, cross-sell</li><li><b>Risk reduction</b>: compliance, security incidents</li><li><b>Qualitative</b>: satisfaction, morale, brand</li></ul></div></div>
<div class="callout warn"><b>Be conservative</b>Use realistic adoption curves (benefits ramp up), state assumptions explicitly and run sensitivity analysis (best / expected / worst).</div>`}
  ]
});

MODULES.push({
  id:'m10', icon:'🔗', title:'Traceability & Change Control', level:'Intermediate', mins:25,
  summary:'Requirements Traceability Matrix, baselines, change requests and impact analysis.',
  lessons:[
{title:'Requirements Traceability Matrix', html:`
<p>An RTM links each requirement <b>backwards</b> to its business objective and <b>forwards</b> to design, build and test. It proves every requirement is delivered and tested – and that nothing is built without a reason.</p>
${T(['Req ID','Requirement','Objective','Source','Design ref','Test case','Status'],[
['BR-01','Single customer view','OBJ-1','Workshop 1','DS-ACC-01','UAT-001..004','Passed'],
['FR-LEAD-003','Auto-assign leads by territory','OBJ-2','Sales Mgr interview','DS-LEAD-05','UAT-012','Passed'],
['NFR-PERF-01','Dashboards < 3s','OBJ-3','IT standards','DS-ARCH-02','PERF-03','Failed – retest']])}`},
{title:'Baselines & Change Requests', html:`
<p>Once requirements are approved they are <b>baselined</b>. Any change after that goes through change control:</p>
${FLOW(['Raise CR','Log &amp; triage','Impact analysis (scope, cost, time, risk)','Change board decision','Update baseline &amp; RTM','Communicate'])}
${T(['CR field','Example'],[['CR ID','CR-014'],['Requested by','Head of Service'],['Description','Add WhatsApp as a case channel'],['Reason','30% of customers prefer messaging'],['Impact','+12 days, +£18k, new integration, DPIA update'],['Decision','Approved for Release 2']])}`},
{title:'Requirements Attributes', html:`
<p>Track attributes to manage requirements over their life:</p>
<p>ID · Description · Type · Source · Owner · Priority · Status (Draft → Reviewed → Approved → Implemented → Verified) · Version · Complexity · Stability · Risk · Acceptance criteria · Related requirements</p>
<div class="callout tip"><b>Tools</b>Jira + Confluence, Azure DevOps, Jama, IBM DOORS, or simply a well-structured Excel RTM for smaller projects.</div>`}
  ]
});

MODULES.push({
  id:'m11', icon:'✅', title:'UAT, Transition & Benefits Realisation', level:'Advanced', mins:30,
  summary:'Plan and run User Acceptance Testing, data migration, cutover, training and benefits tracking.',
  lessons:[
{title:'Testing Levels & UAT Planning', html:`
${T(['Level','Who','Purpose'],[['Unit','Developers','Individual components work'],['System / SIT','QA team','Integrated system works end-to-end'],['UAT','Business users (BA-facilitated)','Solution meets business needs in realistic scenarios'],['OAT','Operations/IT','Supportability, backup, DR, monitoring'],['Regression','QA / automated','Nothing previously working is broken']])}
<h4>UAT plan contents</h4>
<ul><li>Scope &amp; objectives · entry and exit criteria</li><li>Test environment &amp; data (masked production data)</li><li>Testers, roles, schedule</li><li>Scenarios traced to requirements</li><li>Defect management &amp; severity definitions</li><li>Sign-off process</li></ul>`},
{title:'Test Scenarios & Defects', html:`
${T(['ID','Scenario','Steps (summary)','Expected result','Req'],[
['UAT-012','Web lead auto-assigned','Submit web form with NW postcode','Lead owner = NW rep; notification in 1 min','FR-LEAD-003'],
['UAT-020','Escalate overdue case','Create P1 case, wait SLA','Case escalated to team lead after 2h','FR-CASE-009']])}
<h4>Defect severity</h4>
${T(['Severity','Definition','Go-live?'],[['S1 Critical','No workaround; business stopped / data loss','Must fix'],['S2 High','Major function impaired; workaround is costly','Must fix or agreed workaround'],['S3 Medium','Minor function impaired; workaround exists','Can go live with plan'],['S4 Low','Cosmetic','Backlog']])}
<p><b>Typical exit criteria:</b> 100% of critical scenarios executed, 95% passed, zero open S1/S2, sign-off from business owner.</p>`},
{title:'Transition & Cutover', html:`
${FLOW(['Readiness assessment','Data migration rehearsals','Training &amp; comms','Go/No-Go decision','Cutover weekend','Hypercare (2–6 wks)','Handover to BAU support'])}
<h4>Data migration steps</h4>
<p>Profile → cleanse → map (source-to-target) → transform → load to test → reconcile (counts, totals, samples) → rehearse → final load → validate.</p>
<h4>Go/No-Go checklist</h4>
<ul><li>UAT signed off, no open S1/S2</li><li>Final migration rehearsal reconciled</li><li>Users trained (≥90%)</li><li>Support model &amp; runbook in place</li><li>Rollback plan tested</li><li>Communications sent</li></ul>`},
{title:'Benefits Realisation', html:`
<p>Benefits are realised <b>after</b> the project – so plan how they will be measured before you start.</p>
${T(['Benefit','KPI','Baseline','Target','Owner','Measure when'],[['Faster lead response','Avg time to first contact','72 h','4 h','Sales Director','Monthly from M+1'],['Higher conversion','Lead→Opp %','11%','15%','Sales Director','Quarterly'],['Admin saving','Hours on manual reporting','120 h/mo','10 h/mo','Sales Ops','M+3']])}
<p>Run a <b>post-implementation review</b> (PIR) 3–6 months after go-live: were objectives achieved? what lessons apply to next time?</p>`}
  ]
});

MODULES.push({
  id:'m12', icon:'📑', title:'Procurement, Tenders & Vendor Selection', level:'Advanced', mins:35,
  summary:'RFI/RFP/RFQ/ITT, evaluation criteria, weighted scoring, MEAT, SLAs and contract requirements.',
  lessons:[
{title:'Procurement Documents', html:`
${T(['Doc','Purpose','When'],[
['RFI – Request for Information','Learn what the market offers; build shortlist','Early, before requirements are firm'],
['RFP – Request for Proposal','Ask suppliers to propose a solution to defined requirements','Requirements known, solution open'],
['RFQ – Request for Quotation','Price for a clearly specified product/service','Commodity items'],
['ITT – Invitation to Tender','Formal (often public-sector) tender with legal terms','Regulated procurement'],
['SoW – Statement of Work','Defines deliverables and responsibilities in the contract','At contract award']])}
<div class="callout"><b>Public sector</b>Public tenders must be fair, transparent and non-discriminatory (e.g. UK Procurement Act 2023, EU directives). Evaluation criteria and weightings must be published up front and applied consistently.</div>`},
{title:'BA Role in a Tender', html:`
${FLOW(['Define need &amp; business case','Market engagement / RFI','Write specification (requirements)','Define evaluation model','Issue ITT','Clarifications','Evaluate &amp; moderate','Award &amp; standstill','Contract &amp; mobilise'])}
<ul><li>Write outcome-based, <b>supplier-neutral</b> requirements (no brand names)</li><li>Separate <b>mandatory pass/fail</b> criteria from <b>scored</b> criteria</li><li>Design scoring questions that map to requirements</li><li>Prepare the pricing schedule so bids are comparable</li><li>Support evaluators and moderation; document rationale</li></ul>`},
{title:'Weighted Scoring & MEAT', html:`
<p><b>MEAT</b> = Most Economically Advantageous Tender: balance quality and price, e.g. 60% quality / 30% price / 10% social value.</p>
<h4>Scoring scale (example)</h4>
${T(['Score','Description'],[['0','No response / unacceptable'],['1','Poor – significant concerns'],['2','Weak – some concerns'],['3','Satisfactory – meets requirements'],['4','Good – meets with some added value'],['5','Excellent – exceeds with clear added value']])}
<h4>Price scoring (lowest price method)</h4>
<p>Price score = (Lowest price ÷ Bidder price) × Price weighting</p>
<p>👉 Try the <b>Tender Evaluation</b> tool in Tools.</p>`},
{title:'SLAs, KPIs & Contract Requirements', html:`
${T(['SLA metric','Example target'],[['Service availability','99.9% monthly (excl. planned maintenance)'],['P1 incident response / resolution','15 min / 4 hours, 24×7'],['P2 incident response / resolution','30 min / 8 business hours'],['Service request fulfilment','95% within 2 business days'],['First-time fix rate','≥ 75%'],['Customer satisfaction','≥ 4.2 / 5']])}
<p>Include <b>service credits</b> for missed SLAs, exit/transition-out obligations, data return, security standards (ISO 27001, Cyber Essentials Plus) and continuous improvement clauses.</p>`}
  ]
});

MODULES.push({
  id:'m13', icon:'📊', title:'Data Analysis & SQL for BAs', level:'Advanced', mins:30,
  summary:'Use data to back your analysis: SQL basics, data profiling, KPIs and dashboards.',
  lessons:[
{title:'Why BAs Need Data Skills', html:`
<ul><li>Quantify problems (“18% of leads not followed up”) instead of anecdotes</li><li>Profile data quality before migration</li><li>Validate reports and test results</li><li>Define KPIs and dashboard requirements</li></ul>
<h4>Data profiling checks</h4>
${T(['Check','Example'],[['Completeness','% of accounts with no email'],['Uniqueness','Duplicate customers by name + postcode'],['Validity','Emails not matching format; future birth dates'],['Consistency','Country “UK” vs “United Kingdom”'],['Timeliness','Records not updated in 3+ years']])}`},
{title:'SQL Essentials', html:`
<pre>-- Leads by source and month
SELECT source, DATE_TRUNC('month', created_at) AS month,
       COUNT(*) AS leads,
       SUM(CASE WHEN status='Converted' THEN 1 ELSE 0 END) AS converted
FROM leads
GROUP BY source, month
ORDER BY month, source;

-- Possible duplicate accounts
SELECT LOWER(name), postcode, COUNT(*)
FROM accounts
GROUP BY LOWER(name), postcode
HAVING COUNT(*) > 1;

-- Average first response time (hours) per team
SELECT t.team_name,
       AVG(EXTRACT(EPOCH FROM (c.first_response_at - c.created_at))/3600) AS avg_hrs
FROM cases c JOIN teams t ON t.id = c.team_id
WHERE c.created_at >= '2026-01-01'
GROUP BY t.team_name;</pre>
<p>Know: SELECT, WHERE, JOIN (INNER/LEFT), GROUP BY, HAVING, ORDER BY, CASE, aggregate functions, sub-queries.</p>`},
{title:'KPIs & Dashboard Requirements', html:`
<p>For each KPI specify: name · definition · formula · data source · frequency · target · owner · visualisation · drill-down · audience.</p>
${T(['KPI','Formula','Visual'],[['Win rate','Won opps ÷ (Won + Lost)','Line by month'],['Pipeline value','Σ open opp amount by stage','Stacked bar'],['SLA compliance','Cases resolved within SLA ÷ total resolved','Gauge vs target'],['Cloud cost / month','Σ billed cost by service tag','Trend line + budget line']])}`}
  ]
});

MODULES.push({
  id:'m14', icon:'🚀', title:'BA Career, Certification & Interviews', level:'All levels', mins:20,
  summary:'Career path, IIBA/BCS certifications, building a portfolio from these sample projects and interview prep.',
  lessons:[
{title:'Career Path & Certifications', html:`
${FLOW(['Junior / Associate BA','Business Analyst','Senior BA','Lead BA / Product Manager','Business Architect / Head of BA'])}
${T(['Body','Certifications'],[['IIBA','ECBA (entry) · CCBA (2–3 yrs) · CBAP (5+ yrs) · AAC (Agile) · CBDA (data)'],['BCS (UK)','Foundation Certificate in BA · International Diploma in BA'],['PMI','PMI-PBA'],['Scrum / Agile','PSPO, CSPO, SAFe POPM']])}`},
{title:'Build Your Portfolio', html:`
<p>Use the three sample projects in this app to create portfolio pieces:</p>
<ol><li>A one-page problem statement &amp; SMART objectives</li><li>Stakeholder map and RACI</li><li>AS-IS and TO-BE BPMN diagrams (draw in draw.io / Lucidchart)</li><li>A BRD extract with 10 well-written requirements</li><li>5 user stories with Gherkin acceptance criteria</li><li>A business case with NPV and payback</li><li>An RTM and UAT test scenarios</li></ol>
<div class="callout tip"><b>Tip</b>Interviewers love seeing <i>how you think</i>: explain trade-offs and why you chose a technique.</div>`},
{title:'Common Interview Questions', html:`
<details><summary>How do you handle conflicting requirements from two stakeholders?</summary><div>Understand each underlying need and its value; trace both to business objectives; bring stakeholders together with data; look for a solution that satisfies both; if not, escalate to the sponsor/decision-maker with clear options and impacts; document the decision.</div></details>
<details><summary>How do you know requirements are complete?</summary><div>Trace to objectives and scope; walk through end-to-end scenarios and exceptions; review with all stakeholder groups; check NFRs and transition requirements; use checklists (CRUD per entity, all states covered, all actors covered); get formal validation/sign-off.</div></details>
<details><summary>Difference between verification and validation?</summary><div><b>Verification</b>: are the requirements built right – well-formed, consistent, testable? <b>Validation</b>: are they the right requirements – do they deliver business value and align to objectives?</div></details>
<details><summary>Tell me about a time a project changed scope.</summary><div>Use STAR (Situation, Task, Action, Result). Describe the change request process, impact analysis you performed, how you presented options, and the outcome with numbers.</div></details>
<details><summary>What do you do in the first 2 weeks on a new project?</summary><div>Read existing docs; meet sponsor to understand objectives and success measures; identify stakeholders; understand scope and constraints; agree BA approach and deliverables with PM; plan elicitation; build a glossary.</div></details>`}
  ]
});

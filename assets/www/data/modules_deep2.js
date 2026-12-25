// Deeper lessons appended to existing modules (part 2: m8–m14)
ADD('m8', [
{title:'Product Vision, Roadmap & OKRs', html:`
<h4>Product vision statement (Geoffrey Moore template)</h4>
<div class="callout">For <i>[target customers]</i> who <i>[need]</i>, the <i>[product]</i> is a <i>[category]</i> that <i>[key benefit]</i>. Unlike <i>[alternative]</i>, our product <i>[differentiator]</i>.</div>
<p><b>Example:</b> For busy retail-banking customers who want to manage money on the go, <i>Pocket</i> is a mobile banking app that gives instant insight and control of spending. Unlike our current website, it offers real-time notifications, card freeze and in-app support.</p>
<h4>OKRs: Objectives &amp; Key Results</h4>
<pre>Objective: Make everyday banking effortless on mobile
  KR1: 60% of active customers use the app monthly (from 35%)
  KR2: App store rating ≥ 4.5 (from 3.1)
  KR3: Branch & call-centre contacts for balance queries −40%</pre>
<h4>Outcome-based roadmap</h4>
${T(['Now (0–3 m)','Next (3–6 m)','Later (6–12 m)'],[['Secure login &amp; balances','Payments &amp; transfers','Savings goals'],['Card freeze / unfreeze','Spending insights','Open-banking aggregation'],['Push notifications','In-app chat','Personal loans']])}
<p>Roadmaps show <b>outcomes and themes</b>, not fixed dates per feature. The BA helps break themes into epics and stories.</p>`},
{title:'Estimation & Planning', html:`
<h4>Story points &amp; planning poker</h4>
<p>Teams estimate <b>relative</b> size (complexity + effort + uncertainty) using a Fibonacci-like scale: 1, 2, 3, 5, 8, 13, 20… Each member reveals a card at the same time. Big differences start a discussion, which often exposes missing requirements. That makes it valuable for the BA.</p>
<h4>Velocity &amp; forecasting</h4>
<p>Velocity = story points completed per sprint. If the backlog for Release 1 is 180 points and velocity averages 30, then about <b>6 sprints</b> remain (12 weeks for 2-week sprints). Give ranges: at velocity 25–35, that is 6–8 sprints.</p>
<h4>Other techniques</h4>
<ul><li><b>T-shirt sizing</b> (S/M/L/XL) for early roadmap and epic sizing</li><li><b>Affinity estimation</b>: sort many stories quickly on a wall</li><li><b>#NoEstimates</b>: count stories, with stories kept small and similar in size</li></ul>
<div class="callout tip"><b>BA contribution</b>Clear acceptance criteria and split stories reduce estimate spread. If an estimate is 13 or more, the story probably needs splitting.</div>`},
{title:'Kanban, SAFe & Three Amigos', html:`
<h4>Kanban</h4>
<p>Visualise the workflow (columns: Backlog → Refining → Ready → In dev → In test → Done), <b>limit WIP</b>, manage flow, and measure lead time and throughput. It suits support teams and continuous flow.</p>
<p>A BA often runs an <b>upstream Kanban</b> (Discovery → Analysis → Ready for dev) so that ready stories are always 1–2 sprints ahead.</p>
<h4>SAFe (Scaled Agile Framework)</h4>
<p>For many teams working on one solution: Agile Release Trains, Program Increment (PI) planning every 8–12 weeks, Features → Stories, and Business Owners. BAs often work as Product Owners or in the Product Management function writing Features with benefit hypotheses.</p>
<h4>Three Amigos / BDD</h4>
<p>Before development, <b>BA/PO + developer + tester</b> discuss a story together and agree concrete examples. These become Gherkin scenarios, which can be automated (Cucumber, SpecFlow). Each role catches different gaps: business rules, technical constraints and edge cases.</p>
<pre>Example mapping (per story):
 🟨 Story  → 🟦 Rules (blue) → 🟩 Examples (green) → 🟥 Questions (red)
 Too many reds? Story not ready.  Too many blues? Split it.</pre>`}
]);

ADD('m9', [
{title:'Sensitivity & Scenario Analysis', html:`
<p>Every business case rests on assumptions. Show decision-makers how robust the result is.</p>
<h4>Scenario analysis (CRM example, 3-yr NPV)</h4>
${T(['Scenario','Conversion uplift','Adoption','Costs','NPV'],[['Pessimistic','+2 pts','70%','+20%','−£38k'],['Expected','+4 pts','90%','Plan','£215k'],['Optimistic','+6 pts','95%','−5%','£402k']])}
<h4>Sensitivity: which variable matters most?</h4>
<p>Change one variable at a time by ±20% and measure the NPV change. Show it as a <b>tornado chart</b> with the biggest bar on top.</p>
${T(['Variable (±20%)','NPV range'],[['Conversion uplift','£120k – £310k'],['Licence cost','£180k – £250k'],['Implementation cost','£179k – £251k'],['Manager time saved','£196k – £234k']])}
<p><b>Break-even analysis</b>: what conversion uplift gives NPV = 0? If it is +2.3 points, is that credible? This question often decides the investment.</p>
<div class="callout warn"><b>Optimism bias</b>The UK Green Book recommends uplifts for optimism bias in early-stage estimates. For IT projects, costs may be adjusted up by 10–200% depending on maturity.</div>`},
{title:'Benefits Mapping', html:`
<p>A <b>Benefits Dependency Network</b> (Ward &amp; Daniel) links IT enablers to business changes to benefits to objectives. It shows that technology alone delivers nothing: the business must change too.</p>
<pre>ENABLERS            BUSINESS CHANGES             BENEFITS                OBJECTIVE
CRM lead routing ─▶ Reps respond < 4h ─────────▶ +conversion ─────┐
SLA alerts ───────▶ Managers act on overdue ──┘                     ├─▶ +15% sales
Dashboards ───────▶ Weekly pipeline review ───▶ Better forecasting ─┘
Mobile app ───────▶ Update after each visit ──▶ Accurate data</pre>
<h4>Benefit profile (per benefit)</h4>
${T(['Field','Example'],[['Benefit','Increased lead conversion'],['Type','Revenue (cashable)'],['Measure','Lead → opportunity %'],['Baseline / target','11% → 15%'],['Owner','Sales Director (a business person, never the PM)'],['Dependencies','Lead routing live; reps trained; SLA monitoring in place'],['Dis-benefits','Reps spend +5 min/day logging calls']])}`},
{title:'Cost Estimation Techniques', html:`
${T(['Technique','How','Accuracy / stage'],[
['Analogous (top-down)','Compare with similar past projects','−25% to +75%; early'],
['Parametric','Unit rate × quantity (e.g. £/user/month × users)','Better if the data is good'],
['Bottom-up','Estimate each work package, then add up','−5% to +10%; detailed stage'],
['Three-point (PERT)','(Optimistic + 4×Most likely + Pessimistic) ÷ 6','Handles uncertainty'],
['Vendor quotes / RFI','Market prices','Good for licences and services']])}
<h4>PERT example: data migration effort</h4>
<p>O = 20 days, M = 30 days, P = 58 days → (20 + 120 + 58) ÷ 6 = <b>33 days</b>.</p>
<h4>Don’t forget</h4>
<ul class="small"><li>Internal staff backfill when SMEs join workshops and UAT</li><li>Dual running of old and new systems</li><li>Licence true-ups, sandbox and test environments</li><li>Decommissioning, data archiving and contract exit fees</li><li>Inflation and currency (USD-priced SaaS)</li></ul>`}
]);

ADD('m10', [
{title:'Impact Analysis in Depth', html:`
<p>When a change is proposed, use traceability to find everything it touches.</p>
<h4>Impact checklist</h4>
${T(['Dimension','Questions'],[['Requirements','Which requirements change or conflict? Which trace up to the same objective?'],['Design / build','Which components, configs, integrations and reports change?'],['Data','New fields? Migration impact? Reporting impact?'],['Testing','Which test cases need updating? How much regression?'],['People / process','Training, procedures, roles?'],['Compliance','DPIA, accessibility, security review?'],['Cost / time','Effort, dependencies, critical path?'],['Benefits','Does it increase, protect or reduce value?']])}
<h4>Worked example: CR-014 “Add WhatsApp as a case channel”</h4>
<ul class="small"><li>Requirements: new FR-CASE-015..018; NFR-SEC updated (third-party data processor)</li><li>Build: connector licence, routing rules, templates</li><li>Data: message storage and retention (6 years)</li><li>Testing: 9 new scenarios + email-to-case regression</li><li>Compliance: DPIA update; WhatsApp Business terms</li><li>Estimate: +12 days, +£18k + £2.4k/yr. Benefit: 30% of customers prefer messaging, so expect fewer calls.</li><li>Decision: approved for Release 2</li></ul>`},
{title:'Requirements Governance & Reuse', html:`
<h4>Governance decisions to agree upfront</h4>
<ul><li>Who can <b>approve</b> requirements? (per area, per value threshold)</li><li>Who sits on the <b>change board</b>, and how often does it meet?</li><li>What counts as a minor change (BA or PO decides) versus a major one (board decides)?</li><li>Where do requirements live? (single source of truth: Jira, DOORS, Confluence)</li><li>Versioning and baseline naming (v0.x draft, v1.0 baseline, v1.1 approved change)</li></ul>
<h4>Requirement status workflow</h4>
${FLOW(['Proposed','Analysed','Approved','Implemented','Verified','Retired'])}
<h4>Reuse</h4>
<p>Maintain a library of reusable requirements, for example standard security NFRs, accessibility, audit logging, GDPR data-subject rights, and standard integration patterns. Reuse saves time and ensures consistency across projects. Corporate NFR libraries are common in banks and public bodies.</p>`}
]);

ADD('m11', [
{title:'Test Design Techniques for BAs', html:`
<h4>Equivalence partitioning</h4>
<p>Divide inputs into groups that behave the same way and test one value from each. Discount %: invalid (&lt;0) · 0–10 (no approval) · 10.01–30 (Director approval) · &gt;30 (not allowed).</p>
<h4>Boundary value analysis</h4>
<p>Defects cluster at boundaries. Test: −0.01, 0, 10, 10.01, 30, 30.01.</p>
<h4>Decision table testing</h4>
<p>One test per rule in the decision table. For the case-priority table, that is 5 rules and 5 tests (plus one for each “don’t care” expansion if the risk is high).</p>
<h4>State transition testing</h4>
<p>Test every valid transition (New → Assigned → In progress → Resolved → Closed) and that <b>invalid</b> transitions are blocked (for example Closed → In progress without reopening).</p>
<h4>Scenario / end-to-end</h4>
<p>“Day in the life” tests that follow a business process across systems: web lead → assignment → quote → won → ERP order → invoice.</p>
${T(['Test ID','Input discount','Expected'],[['T1','10%','No approval; quote sent'],['T2','10.01%','Approval request to Sales Director'],['T3','30%','Approval request'],['T4','30.01%','Validation error: max 30%'],['T5','−1%','Validation error']])}`},
{title:'Training Needs & Readiness', html:`
<h4>Training needs analysis (TNA)</h4>
${T(['Audience','Number','New tasks','Format','Duration'],[['Sales reps','28','Leads, opps, quotes, mobile','Classroom + sandbox','2 h + 1 h follow-up'],['Service agents','14','Cases, queues, knowledge','Classroom','2 h'],['Managers','4','Dashboards, approvals','1:1 walkthrough','1 h'],['Admins','2','Users, rules, reports','Vendor admin course','2 days']])}
<h4>Business readiness checklist</h4>
<ul><li>☐ Updated procedures and quick reference guides published</li><li>☐ Super-users trained and available on the floor</li><li>☐ Support model: who to contact, SLAs, known issues list</li><li>☐ Access and roles provisioned and tested for all users</li><li>☐ Reports and KPIs re-baselined</li><li>☐ Old tools made read-only, with a decommission date communicated</li></ul>
<p>Measure readiness with a short survey (“I know how to…”, “I know where to get help”) one week before go-live, and target 85% or more agreement.</p>`},
{title:'Solution Evaluation', html:`
<p>BABOK Solution Evaluation asks: is the solution (or part of it) delivering the value intended? It applies to pilots, releases and live systems.</p>
${T(['Task','What the BA does','Example'],[['Measure solution performance','Define and collect KPIs','Time to first contact; adoption'],['Analyse performance measures','Compare with targets; find trends','Conversion lags in the South region'],['Assess solution limitations','Find solution-side causes','Mobile app missing; reps log calls late'],['Assess enterprise limitations','Find organisation-side causes','South team incentives don’t reward CRM usage'],['Recommend actions','Improve, change, retire, accept','Prioritise mobile app; adjust incentives']])}
<div class="callout tip"><b>Root cause first</b>Low adoption is rarely only a system problem. Look at culture, incentives, training, process design and leadership behaviour.</div>`}
]);

ADD('m12', [
{title:'Writing a Specification', html:`
<h4>Output-based versus input-based</h4>
${T(['Input-based (avoid)','Output / outcome-based (prefer)'],[
['Supplier shall provide 12 service desk agents','Supplier shall answer 90% of calls within 60 seconds'],
['Supplier shall use ServiceNow','Supplier shall provide an ITSM tool with an open REST API integrating with the council SIAM tool'],
['Supplier shall visit each site monthly','Supplier shall resolve 95% of on-site incidents within 1 business day']])}
<p>Outcome-based specifications let suppliers innovate and put delivery risk on them. Use input-based requirements only where needed (for example security clearance).</p>
<h4>Specification structure</h4>
<ol class="small"><li>Introduction &amp; background</li><li>Scope, volumes and baseline data (users, devices, tickets per month, sites)</li><li>Service and functional requirements (with IDs and M/S flags)</li><li>Non-functional and security requirements</li><li>Service levels and KPIs</li><li>Transition-in and exit requirements</li><li>Governance and reporting</li><li>Social value and sustainability</li><li>Appendices: asset register, site list, current SLAs, data</li></ol>
<div class="callout warn"><b>Baseline data is critical</b>Bidders price risk. Poor volume data leads to high prices or later disputes. Give 12–24 months of real data.</div>`},
{title:'Evaluation, Moderation & Clarification', html:`
<h4>Evaluation process</h4>
${FLOW(['Compliance check','Independent scoring','Moderation meeting','Consensus scores &amp; rationale','Price evaluation','Final ranking','Approval &amp; award report'])}
<ul><li>Evaluators score <b>only</b> against published criteria and guidance, using only information in the bid</li><li>Price is evaluated separately, often by a different team, to avoid bias</li><li>The moderator (often the BA or procurement lead) records the justification for every consensus score</li><li>Clarifications to bidders may confirm meaning but must not let them improve their bid</li></ul>
<h4>Abnormally low tenders</h4>
<p>If a price is suspiciously low (for example 30% below the others), ask the bidder to explain it. You may reject it if the explanation is unsatisfactory, because delivery risk is high.</p>
<h4>Good feedback to bidders</h4>
<p>“Your response to Q3 scored 3 (Satisfactory). It provided a credible 6-month plan but gave limited detail on knowledge transfer from the incumbent. The winning bid scored 4 and included a named knowledge-transfer lead and weekly shadowing sessions.”</p>`},
{title:'Contract & Supplier Management', html:`
<h4>After award: governance tiers</h4>
${T(['Forum','Frequency','Focus'],[['Operational review','Weekly / monthly','SLA performance, incidents, service requests'],['Commercial / contract review','Quarterly','Change control, invoices, service credits, risks'],['Strategic review','6-monthly / annually','Roadmap, innovation, relationship health']])}
<h4>Contract change</h4>
<p>New requirements during the contract go through a <b>contract change note</b> (CCN): scope, price, impact on SLAs, and approval. The BA analyses the requirement and its impact.</p>
<h4>Supplier performance scorecard</h4>
<p>Balanced view: SLA performance (40%), user satisfaction (20%), continuous improvement delivered (15%), relationship and responsiveness (15%), social value (10%).</p>`}
]);

ADD('m13', [
{title:'Source-to-Target Mapping', html:`
<p>For any data migration or integration, the BA specifies how each target field is populated.</p>
${T(['Target field','Source','Transformation rule','Validation'],[
['Account.Name','Sheet.Company / Sage.CustName','Trim; title case; Sage value wins if both exist','Not null'],
['Account.Postcode','Sheet.PC','Upper case; format "AA9 9AA"; lookup to Region','Valid UK postcode'],
['Account.ERP_ID','Sage.AccountRef','Direct','Unique'],
['Contact.Email','Sheet.Email','Lower case; trim','Regex; dedupe'],
['Lead.Status','Sheet.Stage','"hot"/"warm" → Working; "dead" → Disqualified; blank → New','Picklist value'],
['Lead.Owner','Sheet.RepInitials','Map initials → User ID (mapping table)','Active user']])}
<h4>Reconciliation evidence</h4>
<ul><li>Record counts: source vs loaded vs rejected (rejects with reasons)</li><li>Financial totals (for example open pipeline £ value)</li><li>Random sample of 50 checked by business users</li><li>Key-field uniqueness and referential integrity checks</li></ul>`},
{title:'Excel for Business Analysts', html:`
${T(['Function / feature','Use for BAs','Example'],[
['XLOOKUP / VLOOKUP','Match records between lists','Find Sage ID for each CRM account'],
['COUNTIFS / SUMIFS','Profile data, KPIs','=COUNTIFS(Status,"Open",Region,"North")'],
['PivotTables','Summarise volumes quickly','Tickets per category per month'],
['Conditional formatting','Spot outliers and duplicates','Highlight duplicate emails'],
['Remove duplicates / UNIQUE','Data cleansing','List distinct values of “Country”'],
['TEXT functions (TRIM, LEFT, TEXTBEFORE)','Standardise data','Extract postcode area'],
['Power Query','Repeatable import and clean','Combine 14 lead spreadsheets into one'],
['Data validation','Controlled inputs in templates','Drop-down for MoSCoW in an RTM']])}
<pre>=IF(COUNTIFS(Email,[@Email])>1,"DUPLICATE","")
=XLOOKUP([@Postcode],Territory[Postcode],Territory[Rep],"Unassigned")
=NETWORKDAYS([@Created],[@FirstContact])-1   'business days to respond</pre>`},
{title:'Data Governance & Privacy', html:`
<h4>Data governance roles</h4>
${T(['Role','Responsibility'],[['Data owner','Accountable for a data domain (e.g. Sales Director owns customer data)'],['Data steward','Day-to-day quality, definitions, issue resolution'],['Data custodian','IT: storage, security, backup'],['Data Protection Officer','GDPR oversight, DPIAs, data-subject rights']])}
<h4>UK GDPR principles every BA should apply</h4>
<ol class="small"><li>Lawfulness, fairness, transparency</li><li>Purpose limitation</li><li>Data minimisation: only capture fields you need</li><li>Accuracy</li><li>Storage limitation: retention rules</li><li>Integrity &amp; confidentiality: security</li><li>Accountability</li></ol>
<h4>Requirements GDPR typically creates</h4>
<ul class="small"><li>Record the lawful basis and consent (with timestamp and source)</li><li>Subject access requests: export all data for a person within 1 month</li><li>Right to erasure: anonymise or delete across systems and backups</li><li>Retention: automated deletion or review after N years</li><li>Privacy by design: role-based access, masking in test environments</li></ul>
<p>Complete a <b>DPIA</b> for high-risk processing (new tech, large-scale special category data, monitoring).</p>`}
]);

ADD('m14', [
{title:'STAR Answers: Worked Examples', html:`
<details><summary>“Tell me about a time you dealt with a difficult stakeholder.”</summary><div>
<b>S</b>: On a CRM project, a senior sales manager refused to attend workshops and told his team the CRM was “spyware”.<br>
<b>T</b>: I needed his team’s requirements and buy-in. They were 30% of users.<br>
<b>A</b>: I met him 1:1 and asked about his targets. He feared visibility would be used against his reps. I showed how auto-assignment would give his team more leads, and invited two of his senior reps to be super-users. We agreed visibility rules together.<br>
<b>R</b>: His team adopted fastest (98% weekly active users), and his region’s conversion rose 5 points. He presented at the go-live town hall.</div></details>
<details><summary>“Describe a time you found a requirement everyone had missed.”</summary><div>
<b>S</b>: Cloud migration of 42 apps. <b>T</b>: Build the dependency map. <b>A</b>: Network discovery showed a payroll server calling an unknown Access database. I traced it to an undocumented overtime calculation used by Payroll. <b>R</b>: We added it to wave 2 with a proper solution. Without it, 1,900 staff would have been paid incorrectly after cutover.</div></details>
<details><summary>“How do you prioritise when everything is a Must?”</summary><div>
I tie each requirement to objectives and measurable value; use MoSCoW with the rule that Musts ≤ 60% of effort; ask “what happens if we go live without this?”; use data (usage, volume, cost of delay); and escalate unresolved conflicts to the Product Owner or sponsor with options.</div></details>`},
{title:'Your First 90 Days as a BA', html:`
${T(['Period','Focus','Actions'],[
['Days 1–30: Learn','Context and relationships','Meet sponsor and key stakeholders; read strategy, existing docs and systems; build a glossary; shadow users; understand the methodology and tools'],
['Days 31–60: Contribute','Quick wins and credibility','Deliver a first artefact (AS-IS map, stakeholder map); run a workshop; agree the BA plan with the PM'],
['Days 61–90: Lead','Own the analysis','Own the requirements baseline; propose improvements to the BA approach; mentor others']])}
<h4>Soft skills that make the difference</h4>
<ul><li><b>Writing</b>: lead with the conclusion; short sentences; tables for comparisons</li><li><b>Presenting</b>: one message per slide; tell the story (problem → options → recommendation → ask)</li><li><b>Facilitation</b>: prepare, stay neutral, manage time, capture decisions visibly</li><li><b>Curiosity</b>: ask “why?”, “what if?” and “how do you know?”</li><li><b>Resilience</b>: requirements change; stay calm and use process</li></ul>`}
]);

// Deeper lessons appended to existing modules (part 1: m1–m7)
window.ADD = function(id, lessons){ const m = MODULES.find(x=>x.id===id); if(m){ m.lessons.push(...lessons); m.mins += lessons.length*8; } };

ADD('m1', [
{title:'Types of BA Roles', html:`
<p>“Business Analyst” covers a family of roles. Job adverts often mix them, so know the differences:</p>
${T(['Role','Focus','Typical tools / outputs'],[
['IT / Systems BA','Requirements for software change, integrations, configuration','User stories, use cases, interface specs, Jira'],
['Business Process Analyst','Process efficiency and redesign','BPMN, SIPOC, value-stream maps, process KPIs'],
['Product Analyst / Product BA','Customer value in a digital product','Personas, journey maps, backlog, analytics'],
['Data / BI Analyst','Data requirements, reporting, KPIs','SQL, data dictionaries, dashboards, Power BI'],
['Enterprise / Strategic BA','Portfolio and strategy alignment','Capability maps, business cases, roadmaps'],
['Business Architect','Organisation-wide models','Capability, value-stream and information maps'],
['Functional Consultant','Configuring a package (ERP, CRM)','Fit-gap analysis, configuration workbooks'],
['Procurement / Commercial BA','Specifications and tenders','Specifications, evaluation models, SLAs']])}
<h4>Domains</h4>
<p>Banking &amp; payments · Insurance · Public sector · Healthcare · Retail &amp; e-commerce · Telecoms · Energy &amp; utilities · Logistics · Pharma. Domain knowledge (regulations, terms, processes) makes you far more effective. A banking BA should know KYC, AML, PSD2 and SCA. A healthcare BA should know patient pathways, clinical safety and information governance.</p>
<div class="callout tip"><b>Career tip</b>Pick one technique you are strong in (for example process modelling or data) and one domain. “Data-savvy BA in payments” is easier to sell than “generalist BA”.</div>`},
{title:'BA Deliverables Map', html:`
<p>Which artefacts appear at which stage? Not every project needs every artefact. Choose based on risk, complexity, regulation and method.</p>
${T(['Stage','Typical BA deliverables'],[
['Initiation','Problem statement, stakeholder map, high-level scope, BA approach / plan'],
['Discovery','Elicitation notes, AS-IS process maps, pain-point log, data analysis, current-state assessment'],
['Definition','Business requirements (BRD), business rules, TO-BE processes, context diagram, glossary'],
['Options','Options analysis, business case, vendor evaluation, RFP / specification'],
['Design support','Functional spec or user stories, use cases, data dictionary, wireframes, interface specs'],
['Build','Backlog refinement, clarifications, change requests, RTM updates'],
['Test &amp; transition','UAT plan and scenarios, defect triage, training needs analysis, cutover checklist'],
['Post go-live','Benefits tracking, post-implementation review, lessons learned']])}
<h4>How to choose the level of detail</h4>
<ul><li><b>High formality</b>: regulated industries, fixed-price contracts, public tenders, safety-critical, offshore vendors</li>
<li><b>Lighter</b>: co-located Agile team, low risk, fast feedback, an internal product</li>
<li>Ask: “Who will read this, and what decision or action will it support?”</li></ul>`},
{title:'Requirements vs Design', html:`
<p>A common mistake is writing <b>solutions</b> disguised as requirements. Requirements describe the <i>need</i>. Designs describe <i>how</i> it is met.</p>
${T(['Requirement (need)','Design (one possible solution)'],[
['Managers need to know which leads have not been contacted within 4 business hours','A red badge on the lead list plus an email alert'],
['Customers must be able to pay outstanding invoices online','A “Pay now” button that links to a card-payment page'],
['Staff must prove their identity before accessing payroll data','SSO with MFA through an authenticator app']])}
<p>BABOK treats both as part of analysis (“Requirements Analysis &amp; <b>Design Definition</b>”). BAs often help with design, but keep the need visible. If the design changes, the need remains.</p>
<h4>Levels of abstraction</h4>
${FLOW(['Business goal','Business requirement','Stakeholder requirement','Solution requirement','Design specification'])}
<div class="callout"><b>Test</b>Ask “why?” about a requirement. If the answer is another requirement, you may be writing design. If the answer is a business objective, you are at the right level.</div>`},
{title:'BA in Waterfall, Agile & Hybrid', html:`
${T(['Aspect','Predictive (Waterfall)','Adaptive (Agile)'],[
['When requirements are defined','Mostly upfront and baselined','Continuously, just-in-time'],
['Documentation','Comprehensive BRD / FRS','Lightweight: backlog, stories, models'],
['Change','Through formal change control','Expected; reprioritised in the backlog'],
['Stakeholder involvement','Heavy at start and at UAT','Continuous (reviews every sprint)'],
['BA focus','Completeness and sign-off','Value, refinement and fast feedback'],
['Suits','Stable scope, regulation, contracts','Uncertainty, innovation, digital products']])}
<p><b>Hybrid</b> is the most common: define the business case, scope and key business requirements upfront (for funding and contracts), deliver in sprints, then finish with formal UAT and release management.</p>
<div class="callout tip"><b>Planning questions</b>How certain is the scope? How expensive is late change? Are there contractual or regulatory documentation needs? How available are the stakeholders?</div>`}
]);

ADD('m2', [
{title:'Business Model Canvas', html:`
<p>The Business Model Canvas (Osterwalder) shows on one page how an organisation creates, delivers and captures value. BAs use it to understand context and to test how a change affects the business model.</p>
${T(['Block','Question','Example: Brightwave Home Energy'],[
['Customer segments','Who do we serve?','Homeowners, small businesses, landlords'],
['Value propositions','What value do we deliver?','Lower energy bills, green credentials, finance options'],
['Channels','How do we reach customers?','Website, comparison sites, installer partners'],
['Customer relationships','What relationship do they expect?','Personal advisor, then self-service portal'],
['Revenue streams','How do we earn money?','Installation sales, maintenance plans, finance commission'],
['Key resources','What do we need?','Certified installers, CRM, supplier contracts'],
['Key activities','What must we do well?','Lead conversion, surveys, installation scheduling'],
['Key partners','Who helps us?','Panel and battery suppliers, finance providers'],
['Cost structure','What are the main costs?','Equipment, installer labour, marketing']])}
<p>A CRM project mainly strengthens <i>customer relationships</i>, <i>channels</i> and <i>key activities</i>. Linking requirements to these blocks helps justify the investment.</p>`},
{title:'Porter’s Five Forces & Value Chain', html:`
<h4>Five Forces: how attractive and competitive is the industry?</h4>
${T(['Force','Example (IT managed services market)'],[
['Rivalry among competitors','High: many national and regional suppliers'],
['Threat of new entrants','Medium: cloud lowers barriers, but public-sector accreditations are needed'],
['Bargaining power of buyers','High for councils: large contracts and public tenders'],
['Bargaining power of suppliers','Medium: dependence on Microsoft and hardware vendors'],
['Threat of substitutes','Rising: SaaS and self-service reduce the need for managed desktops']])}
<h4>Value chain</h4>
<p><b>Primary activities</b>: inbound logistics → operations → outbound logistics → marketing &amp; sales → service.<br><b>Support activities</b>: firm infrastructure, HR, technology, procurement.</p>
<p>Use the value chain to find <i>where</i> a change creates value. A WMS upgrade, for example, improves operations and outbound logistics.</p>`},
{title:'Capability Mapping', html:`
<p>A <b>business capability</b> is <i>what</i> the business does (stable), not <i>how</i> (process, people, systems). Capability maps help you prioritise investment and find duplicated systems.</p>
<pre>Level 1: Customer Management
  ├─ L2: Lead Management          [Heat: RED: manual, spreadsheets]
  ├─ L2: Account Management       [AMBER: data in 3 systems]
  ├─ L2: Customer Service         [RED: no case tracking]
  └─ L2: Customer Insight         [RED: no reporting]
Level 1: Finance
  ├─ L2: Accounts Payable         [AMBER: manual invoice entry]
  └─ L2: Financial Reporting      [GREEN]</pre>
<h4>Heat-mapping criteria</h4>
<ul><li>Strategic importance (high / medium / low)</li><li>Current performance or maturity (1–5)</li><li>Technology health (supported, ageing, end-of-life)</li><li>Cost to operate</li></ul>
<p>High importance combined with low maturity marks your <b>priority investment areas</b>. That gives you a strategic case for the CRM, ERP or automation projects in this app.</p>`},
{title:'Defining Scope & Change Strategy', html:`
<h4>Scope tools</h4>
<ul><li><b>In / out list</b>: explicit and agreed with the sponsor</li><li><b>Context diagram</b>: system boundary and interfaces</li><li><b>Capability or process list</b>: which processes change</li><li><b>Organisational scope</b>: which sites, departments and countries</li></ul>
<h4>Change strategy options</h4>
${T(['Strategy','Description','When to use'],[
['Big bang','Everyone switches at once','Small org, tightly integrated, parallel running impractical'],
['Phased by function','Module by module','Large ERP; reduces risk'],
['Phased by location','Site by site (pilot first)','Many sites; learn and improve'],
['Parallel running','Old and new run together','High risk, financial or safety systems'],
['Pilot','Small group trials first','Uncertain adoption, new ways of working']])}
<h4>Transition states</h4>
<p>Large changes move through interim states (for example, Release 1 = leads and opportunities, Release 2 = service, Release 3 = portal). Define value and temporary workarounds for each state.</p>
<div class="callout warn"><b>Scope creep</b>Prevent it with a clear baseline, a visible “won’t have” list, and change control that shows the cost and time impact of every addition.</div>`}
]);

ADD('m3', [
{title:'Stakeholder Attitudes & Difficult Situations', html:`
<p>Beyond power and interest, assess each stakeholder’s <b>attitude</b> (champion, supporter, neutral, critic, blocker) and their <b>underlying motivation</b>.</p>
${T(['Situation','Possible cause','BA approach'],[
['Stakeholder skips workshops','Too busy; sees no value','Meet 1:1 for 20 minutes; show what you need and why; use a delegate'],
['“Just copy the old system”','Fear of change; comfort','Explore pain points; show improvements; prototype'],
['Keeps changing their mind','Unclear goals; pressure from above','Tie requirements to objectives; use change control; confirm in writing'],
['Dominates meetings','Seniority; strong opinions','Ground rules, round-robin, silent brainstorming, parking lot'],
['Won’t share information','Political; job protection','Build trust; ask the sponsor to set expectations; observe the process'],
['Gives solutions not needs','Habit','Ask “what problem would that solve?” and capture both']])}
<div class="callout tip"><b>Empathy map</b>For a key stakeholder note what they <i>say</i>, <i>think</i>, <i>feel</i> and <i>do</i>, plus their pains and gains. It shows hidden concerns such as job security or workload.</div>`},
{title:'Negotiation & Conflict Resolution', html:`
<h4>Thomas-Kilmann conflict modes</h4>
${T(['Mode','Assertive?','Cooperative?','Use when'],[
['Competing','High','Low','Urgent or safety decision; you are clearly right'],
['Collaborating','High','High','Both needs matter; time allows; seek a win-win'],
['Compromising','Medium','Medium','Moderate importance; quick, fair split'],
['Avoiding','Low','Low','Trivial issue; let emotions cool'],
['Accommodating','Low','High','Issue matters more to them; to build goodwill']])}
<h4>Principled negotiation (Fisher &amp; Ury)</h4>
<ol><li>Separate the <b>people</b> from the problem</li><li>Focus on <b>interests</b>, not positions</li><li>Generate <b>options</b> for mutual gain</li><li>Use <b>objective criteria</b>: data, standards, business objectives</li></ol>
<p><b>Example:</b> Sales wants 25 mandatory fields; reps want 3. The interest underneath is “accurate forecasting” versus “speed”. The agreed option: 5 fields mandatory at lead stage, and more mandatory only from the Proposal stage.</p>`},
{title:'Organisational Change Management', html:`
<p>A solution only delivers benefits if people adopt it. BAs work closely with change managers.</p>
<h4>ADKAR model (Prosci): individual change</h4>
${T(['Stage','Question','Activities'],[
['Awareness','Why change?','Sponsor message, case for change, data on problems'],
['Desire','What’s in it for me?','Involve users, champions, address concerns'],
['Knowledge','How do I change?','Training, guides, sandbox'],
['Ability','Can I do it in practice?','Coaching, floor-walkers, hypercare'],
['Reinforcement','Will it stick?','Recognition, KPIs, remove old tools']])}
<h4>Kotter’s 8 steps: organisational change</h4>
<p>Create urgency → build a guiding coalition → form vision → communicate → remove obstacles → short-term wins → build on change → anchor in culture.</p>
<h4>Change impact assessment</h4>
${T(['Group','What changes','Impact (H/M/L)','Support needed'],[['Sales reps','Leads in CRM, not spreadsheets; mobile updates','H','2-hour training, super-users, quick guide'],['Finance','No re-keying of orders; exception queue','M','1-hour briefing, new procedure'],['Managers','Dashboards replace monthly packs','M','Dashboard walkthrough']])}`}
]);

ADD('m4', [
{title:'Survey & Questionnaire Design', html:`
<h4>Steps</h4>
<ol><li>Define the objective and what decision the results will inform</li><li>Choose the sample (all users or a representative sample)</li><li>Write questions: mostly closed for analysis, a few open for insight</li><li>Pilot with 3–5 people</li><li>Distribute, send reminders, and analyse</li></ol>
<h4>Question formats</h4>
${T(['Format','Example'],[['Likert scale','“Finding customer history is easy” – Strongly disagree … Strongly agree'],['Ranking','Rank these 6 pain points from most to least painful'],['Frequency','How often do you re-key data? Never / Weekly / Daily / Many times a day'],['Numeric','How many minutes do you spend on monthly reporting?'],['Open','What one change would most improve your day?']])}
<div class="callout warn"><b>Avoid</b>Leading questions (“Don’t you agree the system is slow?”), double-barrelled questions (“Is it fast and easy?”), jargon, and surveys longer than 10 minutes.</div>
<p>Response rates of 20–30% are typical internally. Ask the sponsor to endorse the survey to increase them.</p>`},
{title:'Advanced Elicitation Techniques', html:`
${T(['Technique','How it works','Great for'],[
['CATWOE','Customers, Actors, Transformation, Worldview, Owner, Environment','Understanding different perspectives in soft-systems problems'],
['Contextual inquiry','Observe and interview users in their workplace as they work','Real behaviour, environment constraints'],
['Process walkthrough / Gemba walk','Follow a transaction end to end physically','Hand-offs, waiting, rework'],
['Reverse engineering','Analyse an existing system’s screens, reports, code and data','Undocumented legacy rules'],
['Interface analysis','Identify each interface: data, frequency, format, owner','Integration requirements'],
['Mind mapping','Visual hierarchy of ideas','Scoping, organising workshop output'],
['Role play / scenario walkthrough','Act out a scenario with prototypes','Validating TO-BE processes'],
['Benchmarking','Compare with best practice or competitors','Setting targets, generating options'],
['Apprenticing','BA learns to do the job','Complex tacit work']])}
<h4>CATWOE example (Service desk tender)</h4>
<p><b>C</b>: 4,500 staff · <b>A</b>: supplier agents, council IT · <b>T</b>: IT problems → resolved quickly · <b>W</b>: reliable IT lets staff serve residents · <b>O</b>: Director of Resources · <b>E</b>: budget cuts, procurement law, cyber threats.</p>`},
{title:'Active Listening & Cognitive Biases', html:`
<h4>Active listening techniques</h4>
<ul><li><b>Paraphrase</b>: “So what you’re saying is…”</li><li><b>Summarise</b> at the end of each topic</li><li><b>Silence</b>: wait 3 seconds before asking the next question</li><li><b>Notice non-verbal cues</b> such as hesitation or frustration, and probe them</li><li><b>Ask for stories</b>: “Tell me about the last time that happened”</li></ul>
<h4>Biases that distort requirements</h4>
${T(['Bias','Effect','Counter-measure'],[
['Confirmation bias','BA hears what supports their idea','Seek disconfirming evidence; use data'],
['Anchoring','First number or solution dominates','Generate several options before discussing'],
['Availability','Recent incidents seem more common','Check frequency in data'],
['Groupthink','Workshop converges too early','Silent brainstorming, devil’s advocate'],
['HiPPO','Highest-paid person’s opinion wins','Objective criteria, anonymous voting'],
['Status quo bias','Preference for the current way','Show the cost of doing nothing']])}`},
{title:'Elicitation Results & Documentation', html:`
<h4>After every session</h4>
<ol><li>Write notes within 24 hours, using the participants’ language</li><li>Separate <b>facts</b>, <b>opinions</b>, <b>requirements</b>, <b>rules</b>, <b>issues</b>, <b>assumptions</b> and <b>decisions</b></li><li>Send for confirmation (“Please correct anything by Friday”)</li><li>Update logs: requirements, issues, RAID, glossary</li></ol>
<h4>Example: tagged interview note</h4>
<pre>Interview – Service Team Lead – 12 Mar
[FACT] ~140 emails/day to service@; 30% chasers
[PAIN] Can't see what sales promised (install date)
[REQ]  Need to see open opportunities & assets on case
[RULE] No heating + vulnerable customer = P1, 4h response
[ISSUE] No list of vulnerable customers exists today
[ASSUMPTION] Installers will update job status on mobile
[ACTION] Send sample complaint emails – J.Patel – 15 Mar</pre>
<div class="callout tip"><b>Saturation</b>You have elicited enough when new sessions stop producing new requirements and you only hear repetition. Still check the edge cases and exceptions.</div>`}
]);

ADD('m5', [
{title:'Business Rules & Decision Tables', html:`
<p>Business rules are policies that constrain behaviour or derive information. Keep them <b>separate</b> from process steps so they can change independently.</p>
${T(['Rule type','Example'],[['Constraint','A quote with a discount above 10% requires Sales Director approval'],['Computation','VAT = net amount × VAT rate for the product category'],['Inference','A customer with 3 or more orders in 12 months is a “Repeat customer”'],['Action enabler','When a case is P1, notify the on-call team lead'],['Fact / definition','A business day is Mon–Fri excluding UK bank holidays']])}
<h4>Decision table: case priority</h4>
${T(['Rule','No heating / power?','Vulnerable customer?','Safety risk?','→ Priority','→ Response'],[
['1','Y','Y','–','P1','4 h'],['2','Y','N','N','P2','24 h'],['3','N','–','Y','P1','4 h'],['4','N','–','N','P3','3 days'],['5','Y','N','Y','P1','4 h']])}
<p>Decision tables expose missing and conflicting combinations. Check that every combination of conditions is covered. With 3 yes/no conditions there are 2³ = 8 combinations. Here the “–” (don’t care) entries cover the rest.</p>
<p class="small muted">DMN (Decision Model and Notation) is the standard notation for executable decision tables.</p>`},
{title:'Assumptions, Constraints & Dependencies', html:`
${T(['Item','Definition','Example','Action'],[
['Assumption','Believed true, not yet verified','Users have smartphones for MFA','Validate; record owner and date; becomes a risk if false'],
['Constraint','A limit on options','Go-live before 31 March; budget £180k; must use Microsoft Entra ID','Design within it; challenge if it destroys value'],
['Dependency','Something we rely on','Sage API upgrade by the ERP vendor in May','Track in the RAID log; agree dates'],
['Issue','A problem happening now','No owner for customer data quality','Resolve or escalate']])}
<div class="callout warn"><b>Hidden assumptions</b>“Data will be migrated as-is”, “the vendor’s standard process fits”, “users will be available for UAT”. Write them down and get them confirmed, or they become the cause of overruns.</div>`},
{title:'Reviewing & Validating Requirements', html:`
<h4>Review techniques</h4>
${T(['Technique','Description'],[['Desk check','The author self-reviews against a checklist'],['Peer review','Another BA reviews structure and quality'],['Walkthrough','The author presents to stakeholders, who give feedback'],['Inspection','Formal, role-based review with a defect log (most rigorous)'],['Prototype review','Validate through a mock-up or demo'],['Test-case derivation','Testers write test cases; untestable requirements are revealed']])}
<h4>Quality checklist</h4>
<ul><li>☐ Each requirement has a unique ID, a source and a priority</li><li>☐ Uses “shall”, one requirement per statement</li><li>☐ No ambiguous words (fast, easy, etc.)</li><li>☐ Measurable acceptance criteria</li><li>☐ No conflicts with other requirements</li><li>☐ Traces to a business objective</li><li>☐ NFRs cover performance, security, availability, usability and compliance</li><li>☐ Exceptions and error handling covered</li><li>☐ Terms defined in the glossary</li></ul>
<h4>Sign-off</h4><p>Get formal approval from the accountable stakeholder for each section. In Agile, the Product Owner accepts stories against acceptance criteria and the Definition of Done.</p>`},
{title:'Non-Functional Requirements in Depth', html:`
<p>The ISO/IEC 25010 quality model gives a checklist of quality characteristics:</p>
${T(['Characteristic','Sub-characteristics','Example requirement'],[
['Performance efficiency','Time behaviour, capacity','95% of searches return in ≤ 2 s with 500 concurrent users'],
['Reliability','Availability, recoverability','99.9% availability; RTO 4 h, RPO 1 h'],
['Security','Confidentiality, integrity, accountability','All access logged and kept for 12 months; MFA for admins'],
['Usability','Learnability, accessibility','WCAG 2.2 AA; new users complete core tasks after 1 hour of training'],
['Maintainability','Modularity, testability','Configuration changes without code; automated regression suite'],
['Portability','Adaptability, installability','Runs on current and previous versions of Chrome, Edge, Safari'],
['Compatibility','Interoperability','Exposes REST APIs with OpenAPI documentation'],
['Functional suitability','Correctness','VAT calculated correct to the penny for all rates']])}
<h4>Planguage-style NFR</h4>
<pre>Tag:     PERF.LeadSearch
Gist:    Lead search must be fast for reps
Scale:   Seconds from click to results displayed
Meter:   Automated load test, 500 virtual users
Must:    ≤ 3 s (95th percentile)
Plan:    ≤ 2 s (95th percentile)
Wish:    ≤ 1 s</pre>`}
]);

ADD('m6', [
{title:'BPMN Advanced: Events & Exceptions', html:`
${T(['Element','Meaning','Example'],[
['Timer start event','Process starts on a schedule','Monthly invoice run on the 1st'],
['Message start event','Starts when a message arrives','Customer email received'],
['Timer intermediate event','Wait for a time or duration','Wait 7 days for customer reply'],
['Boundary timer (interrupting)','Activity is cancelled if it takes too long','Approval not done in 48 h → escalate'],
['Boundary timer (non-interrupting, dashed)','Triggers a parallel path without cancelling','Reminder after 24 h, task continues'],
['Error boundary event','Handles failure of an activity','Payment declined → notify customer'],
['Event-based gateway','Path chosen by whichever event happens first','Reply received OR 7 days elapsed'],
['Data store','Persistent data','CRM database'],
['Text annotation','Explanatory note','“SLA: 4 business hours”']])}
<h4>Worked example: quote approval</h4>
<pre>(Start: Quote submitted)
 → [Check discount] → ◇ Discount > 10%?
     ├─ No  → [Send quote to customer] → (End)
     └─ Yes → [Director approves quote]
                 ⏱ boundary 48h (interrupting) → [Escalate to CEO]
              → ◇ Approved?
                  ├─ Yes → [Send quote] → (End: Quote sent)
                  └─ No  → [Revise quote] → back to [Check discount]</pre>
<div class="callout tip"><b>Modelling style</b>Name tasks verb + noun; name gateways as questions; label outgoing flows; one start per pool; keep 15–20 tasks per diagram and use sub-processes beyond that.</div>`},
{title:'Process Analysis & Metrics', html:`
<h4>Value-added analysis</h4>
<p>Classify each step: <b>VA</b> (value-added: the customer would pay for it), <b>BVA</b> (business value-added: required, for example compliance) or <b>NVA</b> (non-value-added: waste).</p>
${T(['Step','Time','Type'],[['Read shared inbox','5 min (waits avg 6 h)','NVA'],['Copy enquiry to Excel','4 min','NVA'],['Manager allocates rep','2 min (waits avg 18 h)','NVA'],['Rep calls customer','15 min','VA'],['Credit check','3 min','BVA'],['Prepare quote','40 min','VA']])}
<p><b>Process cycle efficiency</b> = value-added time ÷ total lead time. Here: 55 min ÷ ~25 h ≈ <b>3.7%</b>. Removing the waits is the big win.</p>
<h4>Little’s Law</h4>
<p><b>WIP = Throughput × Lead time.</b> If 50 enquiries/day arrive and lead time is 3 days, about 150 enquiries are in progress. Halve lead time and you halve the backlog.</p>
<h4>Bottleneck analysis</h4>
<p>The step with the lowest capacity limits the whole process. Improve the bottleneck first, because improving other steps only creates more queue.</p>`},
{title:'Value Stream Mapping', html:`
<p>A value stream map (VSM) shows the material and information flow from customer request to delivery, with time data. It comes from Lean.</p>
<pre>Customer order ─▶ [Order entry] ─▶ [Survey] ─▶ [Design] ─▶ [Install] ─▶ Customer
                 PT 10m          PT 2h        PT 1h       PT 1d
                 WT 2d           WT 9d        WT 4d       WT 14d
Lead time ≈ 30 days   ·   Process time ≈ 1.1 days   ·   PCE ≈ 4%</pre>
<p class="small">PT = process time; WT = waiting time.</p>
<h4>Future-state ideas</h4>
<ul><li>Remote survey with photos and satellite imagery (removes the 9-day wait for most jobs)</li><li>Self-scheduling of installation slots in the portal</li><li>Automatic design from a template for standard roofs</li></ul>
<p>Target: lead time 12 days. VSM gives a strong, quantified story for a business case.</p>`}
]);

ADD('m7', [
{title:'Use Case Diagrams & Writing Tips', html:`
<pre>        ┌──────────── CRM System ─────────────┐
Sales   │ (Capture lead)                        │
Rep ────┤ (Qualify lead)                        │
        │ (Convert lead) ──«include»──▶(Check duplicates)
        │ (Create quote) ◀──«extend»── (Request discount approval)
Sales   │ (Approve discount)                    │
Director┤ (View pipeline dashboard)             │
        └───────────────────────────────────────┘
Website (system actor) ──▶ (Capture lead)</pre>
<ul><li><b>«include»</b>: always performed as part of the base use case (reused behaviour)</li><li><b>«extend»</b>: optional behaviour under a condition</li><li>Actors are <b>roles</b>, not people; systems can be actors</li></ul>
<h4>Cockburn goal levels</h4>
${T(['Level','Symbol','Example'],[['Summary (cloud)','☁','Manage customer relationships'],['User goal (sea level)','🌊','Convert lead to opportunity (one sitting, one person)'],['Sub-function (fish)','🐟','Search for account']])}
<p>Write most use cases at <b>user-goal level</b>. Step format: “Actor does X. System does Y.” Keep UI details (buttons, colours) out of use cases.</p>`},
{title:'CRUD Matrix & Normalisation', html:`
<h4>CRUD matrix</h4>
<p>Cross-check entities against processes or roles. Every entity should be Created, Read, Updated and Deleted by someone. Gaps show missing requirements.</p>
${T(['Entity','Sales rep','Service agent','Marketing','Admin'],[['Lead','CRU','R','C R','CRUD'],['Account','CRU','R U','R','CRUD'],['Opportunity','CRU','R','–','CRUD'],['Case','R','CRU','–','CRUD'],['Consent','C R','R','R U','CRUD']])}
<p class="small muted">Insight: nobody except Admin can Delete accounts. That is correct for audit, but who handles GDPR erasure requests? You need a new requirement.</p>
<h4>Normalisation basics</h4>
<ul><li><b>1NF</b>: no repeating groups (not Phone1, Phone2, Phone3; use a Phone table)</li><li><b>2NF</b>: every non-key field depends on the whole key</li><li><b>3NF</b>: no field depends on another non-key field (don’t store Region name on every Account; reference a Region table)</li></ul>
<p>BAs don’t design databases, but understanding normalisation helps you spot data-quality problems such as duplicates and inconsistent values.</p>`},
{title:'DFDs & Sequence Diagrams', html:`
<h4>Data Flow Diagram: Level 1 (Lead to order)</h4>
<pre>[Customer] ─enquiry─▶ (1.0 Capture lead) ─lead─▶ ‖D1 Leads‖
‖D1 Leads‖ ─▶ (2.0 Assign lead) ─notification─▶ [Sales rep]
[Sales rep] ─qualification─▶ (3.0 Qualify & convert) ─▶ ‖D2 Accounts‖ ‖D3 Opportunities‖
‖D3‖ ─won opp─▶ (4.0 Create order) ─order─▶ [ERP]</pre>
<p>Notation: [external entity], (process), ‖data store‖, arrows = data flows. Every process must have at least one input and one output.</p>
<h4>Sequence diagram: Won deal → ERP order</h4>
<pre>Rep        CRM             Middleware         ERP
 │ mark Won │                  │                │
 │─────────▶│ OrderCreated evt │                │
 │          │─────────────────▶│ POST /orders   │
 │          │                  │───────────────▶│
 │          │                  │  201 orderId   │
 │          │  update ERP ref  │◀───────────────│
 │          │◀─────────────────│                │
 │  ✓ shown │                  │                │</pre>
<p>Sequence diagrams are ideal for agreeing integration behaviour, including error paths such as timeouts and retries.</p>`}
]);

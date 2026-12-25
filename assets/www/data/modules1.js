// Learning modules – part 1
window.MODULES = window.MODULES || [];
window.CASES = window.CASES || [];
const T = (head, rows) => `<div class="tbl"><table${head.length<=2?' style="min-width:0"':''}><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const FLOW = (steps) => `<div class="flow">${steps.map((s,i)=>`${i?'<span class="arr">→</span>':''}<span class="step">${s}</span>`).join('')}</div>`;
window.T = T; window.FLOW = FLOW;

MODULES.push({
  id:'m1', icon:'🎯', title:'Foundations of Business Analysis', level:'Beginner', mins:25,
  summary:'What a Business Analyst does, the BABOK® framework, the core concept model and the BA role in projects.',
  lessons:[
{title:'What is Business Analysis?', html:`
<p><b>Business analysis</b> is the practice of enabling change in an organisation by <b>defining needs</b> and <b>recommending solutions</b> that deliver <b>value</b> to stakeholders.</p>
<p>A Business Analyst (BA) is the bridge between the <i>business</i> (people who have problems and goals) and the <i>solution team</i> (people who build, buy or configure the answer). The BA does not just “write requirements” – they make sure the organisation is solving the <b>right problem</b> in the <b>right way</b>.</p>
<h4>Typical BA responsibilities</h4>
<ul>
<li>Understand the business problem or opportunity and its root cause</li>
<li>Identify and engage stakeholders</li>
<li>Elicit, analyse, document and validate requirements</li>
<li>Model current (AS-IS) and future (TO-BE) processes and data</li>
<li>Build or support the business case (costs, benefits, risks)</li>
<li>Support solution selection – including procurement/tenders</li>
<li>Manage requirement changes and traceability</li>
<li>Support testing (UAT), transition and benefits realisation</li>
</ul>
<div class="callout tip"><b>Remember</b>A BA asks “<i>why</i>?” before “<i>what</i>?” and “<i>what</i>?” before “<i>how</i>?”.</div>`},
{title:'BA vs PM vs Product Owner', html:`
${T(['Role','Focus','Key question','Main outputs'],[
['Business Analyst','Problem & requirements','What is needed and why?','Requirements, models, business case, RTM'],
['Project Manager','Delivery: time, cost, scope','How do we deliver it on time and budget?','Plan, RAID log, status reports'],
['Product Owner','Value & backlog priority','What do we build next?','Prioritised product backlog, vision'],
['Solution Architect','Technical design','How will the system be structured?','Architecture, integration design'],
['Tester / QA','Quality','Does it work as specified?','Test plans, test cases, defects']
])}
<p>In Agile teams the BA often works <b>alongside</b> the Product Owner, refining stories and acceptance criteria. In smaller teams one person may do both roles.</p>`},
{title:'BABOK® Knowledge Areas', html:`
<p>The IIBA® <i>Guide to the Business Analysis Body of Knowledge</i> (BABOK® v3) groups BA work into <b>six knowledge areas</b>:</p>
${T(['Knowledge Area','What it covers'],[
['1. BA Planning & Monitoring','Approach, stakeholder engagement, governance, information management, performance improvement'],
['2. Elicitation & Collaboration','Prepare, conduct, confirm elicitation; communicate; manage stakeholder collaboration'],
['3. Requirements Life Cycle Management','Trace, maintain, prioritise, assess changes, approve requirements'],
['4. Strategy Analysis','Current state, future state, risks, change strategy'],
['5. Requirements Analysis & Design Definition (RADD)','Specify & model, verify, validate, define architecture, define design options, analyse value'],
['6. Solution Evaluation','Measure performance, analyse measures, assess limitations, recommend actions']
])}
<div class="callout"><b>Exam tip</b>Knowledge areas are <i>not</i> sequential phases – they are applied iteratively throughout an initiative.</div>`},
{title:'The BA Core Concept Model (BACCM™)', html:`
<p>Six concepts that every BA activity touches. If you change one, the others are affected.</p>
${T(['Concept','Meaning','Example (CRM project)'],[
['<b>Change</b>','The act of transformation in response to a need','Replace spreadsheets with a CRM'],
['<b>Need</b>','A problem or opportunity to be addressed','Sales leads are lost; no single customer view'],
['<b>Solution</b>','A specific way of satisfying needs','Cloud CRM with lead management'],
['<b>Stakeholder</b>','A group or individual with a relationship to the change','Sales reps, Sales Director, IT, customers'],
['<b>Value</b>','Worth, importance or usefulness to a stakeholder','+15% conversion, 4 hrs/week saved per rep'],
['<b>Context</b>','Circumstances that influence and are influenced by the change','GDPR, existing ERP, remote sales team']
])}`},
{title:'BA Lifecycle End-to-End', html:`
<p>Regardless of methodology, most initiatives follow this flow. Each sample project in this app uses these phases.</p>
${FLOW(['1. Initiate &amp; understand need','2. Stakeholders &amp; planning','3. AS-IS analysis','4. Elicitation','5. Requirements &amp; models','6. Options &amp; business case','7. Solution selection / design','8. Build support &amp; change control','9. UAT &amp; transition','10. Benefits realisation'])}
<h4>Key BA competencies</h4>
<ul><li><b>Analytical thinking</b> – systems thinking, problem solving, decision making</li>
<li><b>Communication</b> – verbal, written, listening, facilitation</li>
<li><b>Interaction</b> – negotiation, conflict resolution, leadership, teamwork</li>
<li><b>Business knowledge</b> – industry, organisation, methodology</li>
<li><b>Tools &amp; technology</b> – Excel, SQL, Jira, Confluence, Visio/Lucid, BPMN tools</li></ul>`}
  ]
});

MODULES.push({
  id:'m2', icon:'🧭', title:'Strategy Analysis & Problem Definition', level:'Beginner', mins:30,
  summary:'Define the real problem: problem statements, root cause analysis, SWOT, PESTLE, gap analysis and SMART objectives.',
  lessons:[
{title:'Writing a Problem Statement', html:`
<p>A good problem statement makes the need explicit and measurable. Use this format:</p>
<div class="callout"><b>Template</b>The problem of <i>[problem]</i> affects <i>[stakeholders]</i>, the impact of which is <i>[impact]</i>. A successful solution would <i>[benefits]</i>.</div>
<p><b>Example (CRM):</b> The problem of <i>customer data spread across 14 spreadsheets and personal inboxes</i> affects <i>40 sales reps, 12 service agents and management</i>, the impact of which is <i>an estimated 18% of leads never followed up and 3-day average response to service queries</i>. A successful solution would <i>provide a single customer view, automate lead assignment and reduce response time to under 4 hours</i>.</p>`},
{title:'Root Cause Analysis', html:`
<h4>5 Whys</h4>
<p>Ask “why?” repeatedly until you reach a cause you can act on.</p>
<ol><li>Why are customers complaining? – Service responses are slow.</li>
<li>Why are responses slow? – Agents can’t find customer history.</li>
<li>Why can’t they find it? – History is in sales reps’ email.</li>
<li>Why is it in email? – There is no shared system to log interactions.</li>
<li>Why no shared system? – No investment in CRM; growth outpaced tools. <b>← root cause</b></li></ol>
<h4>Fishbone (Ishikawa) diagram</h4>
<p>Group potential causes into categories – commonly <b>People, Process, Technology, Data, Policy, Environment</b> – then investigate the most likely ones with data.</p>
${T(['Category','Possible cause'],[['People','No CRM training; high turnover'],['Process','No lead hand-off process between marketing and sales'],['Technology','Legacy tools not integrated'],['Data','Duplicates; no unique customer ID'],['Policy','No data ownership defined']])}`},
{title:'SWOT & PESTLE', html:`
<h4>SWOT – internal vs external</h4>
<div class="matrix">
<div><b>Strengths (internal +)</b>Loyal customer base, experienced sales team</div>
<div><b>Weaknesses (internal −)</b>Manual processes, poor data quality</div>
<div><b>Opportunities (external +)</b>Cloud SaaS lowers cost; cross-sell to existing base</div>
<div><b>Threats (external −)</b>Competitors respond faster; GDPR fines</div></div>
<h4>PESTLE – external environment scan</h4>
${T(['Factor','Questions to ask','Example (Cloud migration)'],[
['Political','Government policy, public-sector rules?','“Cloud First” public-sector policy'],
['Economic','Budgets, exchange rates, inflation?','Opex vs Capex preference, USD pricing'],
['Social','Customer & workforce behaviour?','Hybrid working demands remote access'],
['Technological','New tech, obsolescence?','Data centre hardware end-of-life in 2027'],
['Legal','Regulation, contracts?','GDPR data residency, licensing terms'],
['Environmental','Sustainability, carbon?','Cloud provider renewable energy commitments']])}`},
{title:'Gap Analysis & Objectives', html:`
<p><b>Gap analysis</b> compares the current state with the desired future state to identify what must change.</p>
${T(['Area','Current state (AS-IS)','Future state (TO-BE)','Gap / change needed'],[
['Lead capture','Web form emails a shared inbox','Leads auto-created in CRM & assigned','CRM + web-to-lead integration'],
['Reporting','Monthly Excel, 3 days effort','Real-time dashboards','Data model + dashboard build'],
['Skills','No CRM experience','Users confident in CRM','Training plan & super-users']])}
<h4>SMART objectives</h4>
<p>Specific, Measurable, Achievable, Relevant, Time-bound.</p>
<ul><li>❌ “Improve customer service.”</li>
<li>✅ “Reduce average first response time on service cases from 72 hours to 4 hours within 6 months of CRM go-live.”</li></ul>`}
  ]
});

MODULES.push({
  id:'m3', icon:'👥', title:'Stakeholder Analysis & Engagement', level:'Beginner', mins:20,
  summary:'Identify, analyse and engage stakeholders using power/interest grids, RACI and communication plans.',
  lessons:[
{title:'Identifying Stakeholders', html:`
<p>Missing a key stakeholder is one of the most common causes of requirement failure. Use multiple sources:</p>
<ul><li>Org charts and process documentation</li><li>Brainstorm with the sponsor: “Who uses, funds, supports, regulates or is affected by this?”</li>
<li>The <b>stakeholder onion</b>: core team → business system → wider business → external environment</li></ul>
${T(['Typical stakeholder','Interest'],[['Sponsor','Funds the change, owns the business case'],['End users','Use the solution daily'],['Domain SMEs','Deep knowledge of processes/rules'],['IT / Operations','Support, security, integration'],['Regulators / Legal','Compliance'],['Suppliers / Vendors','Deliver part of the solution'],['Customers','Experience the outcome']])}`},
{title:'Power / Interest Grid', html:`
<div class="matrix">
<div><b>High power · Low interest</b><u>Keep satisfied</u><br>e.g. CFO, Head of Legal</div>
<div><b>High power · High interest</b><u>Manage closely</u><br>e.g. Sponsor, Sales Director</div>
<div><b>Low power · Low interest</b><u>Monitor</u><br>e.g. Facilities team</div>
<div><b>Low power · High interest</b><u>Keep informed</u><br>e.g. Sales reps, service agents</div></div>
<p>Re-assess regularly – stakeholders move quadrants as the project progresses (e.g. IT Security becomes “high interest” at design time).</p>`},
{title:'RACI Matrix', html:`
<p><b>R</b>esponsible (does the work) · <b>A</b>ccountable (signs off – only one) · <b>C</b>onsulted (two-way) · <b>I</b>nformed (one-way)</p>
${T(['Deliverable','Sponsor','BA','PM','SME','IT Lead'],[
['Business case','A','R','C','C','C'],['Requirements (BRD)','A','R','I','C','C'],['Process models','I','R','I','C','I'],['Solution design','C','C','I','C','A/R'],['UAT sign-off','A','R','C','R','I']])}`},
{title:'Communication & Engagement Plan', html:`
${T(['Stakeholder','Info needed','Format','Frequency','Owner'],[
['Steering committee','Progress, risks, decisions','Status deck','Monthly','PM'],
['Sales reps','What changes, when, training','Newsletter + demo','Bi-weekly','BA / Change lead'],
['SMEs','Workshop agenda, draft reqs','Workshop + Confluence','Weekly','BA'],
['IT Security','Data flows, NFRs','Design review','Per milestone','Architect']])}
<div class="callout warn"><b>Handling resistance</b>Listen first, find the underlying concern (job security? workload?), involve resistors in design, show “what’s in it for me” (WIIFM).</div>`}
  ]
});

MODULES.push({
  id:'m4', icon:'🎤', title:'Elicitation Techniques', level:'Intermediate', mins:35,
  summary:'Interviews, workshops, observation, surveys, document analysis, prototyping – when and how to use each.',
  lessons:[
{title:'Choosing a Technique', html:`
${T(['Technique','Best for','Watch out for'],[
['Interviews','Deep understanding from individuals; sensitive topics','Time-consuming; single viewpoint'],
['Workshops (JAD)','Consensus, resolving conflicts, fast progress','Needs a skilled facilitator; dominant voices'],
['Observation / job shadowing','Tacit knowledge, real workarounds','Hawthorne effect (people act differently when watched)'],
['Surveys / questionnaires','Large, dispersed groups; quantitative data','Low response; can’t probe'],
['Document analysis','AS-IS rules, legacy systems, regulations','Documents may be out of date'],
['Prototyping / wireframes','UI requirements; “I’ll know it when I see it”','Users may think the system is nearly built'],
['Brainstorming','Generating many ideas quickly','Needs convergence step afterwards'],
['Focus groups','Customer opinions & attitudes','Group-think'],
['Interface analysis','Integration requirements','Needs technical SMEs']])}`},
{title:'Running an Effective Interview', html:`
<h4>Prepare</h4><ul><li>Define the objective &amp; read background docs</li><li>Prepare open questions, send agenda in advance</li></ul>
<h4>Question types</h4>
${T(['Type','Example'],[['Open','“Walk me through how you handle a new enquiry.”'],['Closed','“Do you approve every quote over £10k?”'],['Probing','“What happens if the customer doesn’t reply?”'],['Hypothetical','“If you could change one thing, what would it be?”'],['Clarifying','“When you say ‘urgent’, what timescale do you mean?”']])}
<h4>Conduct</h4><ul><li>Build rapport; explain purpose</li><li>Listen 80%, talk 20%; avoid leading questions</li><li>Ask for examples, documents and exceptions (“what goes wrong?”)</li></ul>
<h4>Confirm</h4><ul><li>Write up notes within 24 hours, send back for confirmation</li><li>Log open questions and assumptions</li></ul>`},
{title:'Facilitating Requirements Workshops', html:`
<h4>Workshop plan template</h4>
${T(['Item','Example'],[['Objective','Agree TO-BE lead-to-opportunity process'],['Participants','Sales Mgr, 2 reps, Marketing Ops, CRM architect, BA (facilitator), scribe'],['Pre-reads','AS-IS process map, pain point list'],['Agenda','10m intro &amp; ground rules · 30m review AS-IS · 45m design TO-BE · 15m break · 30m business rules · 20m actions &amp; parking lot'],['Outputs','Draft TO-BE map, rules list, decisions, actions']])}
<div class="callout tip"><b>Facilitator tricks</b>Use a “parking lot” for off-topic items; round-robin to include quiet people; time-box debates; capture decisions visibly.</div>`},
{title:'Elicitation Plan & Outputs', html:`
<p>An elicitation plan says who, what technique, when and why.</p>
${T(['Stakeholder group','Technique','Objective','Date'],[['Sales reps','Observation + interview','Understand daily lead handling','Wk 2'],['Service team','Workshop','Map case management process','Wk 3'],['All users (120)','Survey','Quantify pain points &amp; priorities','Wk 2–3'],['IT','Interface analysis','Identify integrations (ERP, email)','Wk 3']])}
<p><b>Outputs:</b> interview notes, workshop minutes, process sketches, issue log, assumptions log, draft requirements.</p>`}
  ]
});

MODULES.push({
  id:'m5', icon:'📝', title:'Requirements Engineering', level:'Intermediate', mins:40,
  summary:'Requirement types, writing good requirements, BRD/FRS structure, non-functional requirements and prioritisation.',
  lessons:[
{title:'Types of Requirements', html:`
${T(['Type','Description','Example'],[
['<b>Business</b>','High-level goals of the organisation','Increase lead conversion by 15% in FY27'],
['<b>Stakeholder</b>','Needs of a particular stakeholder group','Sales managers need a weekly pipeline view by rep'],
['<b>Solution – Functional</b>','What the system must do','The system shall auto-assign web leads to reps by region'],
['<b>Solution – Non-functional</b>','How well the system performs (quality attributes)','Dashboards shall load in under 3 seconds for 95% of requests'],
['<b>Transition</b>','Temporary needs to move from current to future state','Migrate 5 years of customer history; train 52 users']])}
<h4>Common non-functional categories</h4>
<p>Performance · Availability · Scalability · Security · Usability/Accessibility (WCAG 2.2 AA) · Reliability · Maintainability · Compliance (GDPR, ISO 27001) · Data retention · Disaster recovery (RTO/RPO) · Localisation</p>`},
{title:'Writing Good Requirements', html:`
<p>Each requirement should be: <b>Clear, Concise, Complete, Consistent, Correct, Testable (verifiable), Feasible, Traceable, Prioritised, Unambiguous</b>.</p>
${T(['❌ Poor','✅ Better'],[
['The system should be fast.','Search results shall be returned within 2 seconds for 95% of queries with up to 500 concurrent users.'],
['The system must be user friendly.','A new sales rep shall be able to create a lead and log a call within 5 minutes after 1 hour of training.'],
['Reports, etc. should be available.','The system shall provide a pipeline report filterable by region, rep, stage and close date, exportable to Excel.'],
['The system will handle all customer data securely.','Personal data shall be encrypted at rest (AES-256) and in transit (TLS 1.2+).']])}
<div class="callout warn"><b>Ambiguous words to avoid</b>fast, easy, flexible, user-friendly, etc., and/or, approximately, as appropriate, support, handle, robust</div>
<p>Use <b>“shall”</b> for mandatory, <b>“should”</b> for desirable. Give each an ID (e.g. FR-LEAD-001).</p>`},
{title:'BRD & FRS Structure', html:`
<h4>Business Requirements Document (BRD)</h4>
<ol><li>Document control (version, approvers)</li><li>Executive summary</li><li>Background &amp; problem statement</li><li>Business objectives &amp; success measures</li><li>Scope (in / out) &amp; context diagram</li><li>Stakeholders</li><li>AS-IS process</li><li>TO-BE process</li><li>Business requirements</li><li>Business rules</li><li>Assumptions, constraints, dependencies</li><li>Risks</li><li>Glossary · Sign-off</li></ol>
<h4>Functional Requirements Specification (FRS)</h4>
<p>Detailed system behaviour: use cases or user stories, functional requirements by module, data requirements, interfaces, reports, NFRs, UI wireframes, traceability back to BRD.</p>`},
{title:'Prioritisation Techniques', html:`
<h4>MoSCoW</h4>
${T(['Category','Meaning','Guide'],[['<span class="tag-must">Must have</span>','Without it the solution fails / illegal / unsafe','≤60% of effort'],['<span class="tag-should">Should have</span>','Important but workaround exists','~20%'],['<span class="tag-could">Could have</span>','Nice to have, small impact if left out','~20% (contingency)'],['<span class="tag-wont">Won’t have (this time)</span>','Agreed out of scope for this release','Recorded for future']])}
<h4>Other techniques</h4>
<ul><li><b>Kano model</b> – basic needs, performance needs, delighters</li><li><b>Weighted scoring</b> – value × urgency ÷ effort</li><li><b>Cost of Delay / WSJF</b> – (business value + time criticality + risk reduction) ÷ job size</li><li><b>Dot voting / 100-point method</b> – quick stakeholder consensus</li></ul>
<p>👉 Try the <b>MoSCoW board</b> in the Tools tab.</p>`}
  ]
});

MODULES.push({
  id:'m6', icon:'🔀', title:'Process Modelling (BPMN)', level:'Intermediate', mins:30,
  summary:'Model AS-IS and TO-BE processes with BPMN 2.0, swimlanes, SIPOC and value-stream thinking.',
  lessons:[
{title:'BPMN 2.0 Essentials', html:`
${T(['Element','Shape','Use'],[
['Start event','◯ thin circle','Where the process begins (trigger)'],['End event','◉ thick circle','Where the process ends'],['Intermediate event','◎ double circle','Something happens mid-process (timer, message)'],
['Task / Activity','▭ rounded rectangle','A unit of work (verb + noun: “Approve quote”)'],['Sub-process','▭ with [+]','A collapsed set of tasks'],
['Exclusive gateway (XOR)','◇ with ×','Only one path taken (decision)'],['Parallel gateway (AND)','◇ with +','All paths taken simultaneously'],['Inclusive gateway (OR)','◇ with ◯','One or more paths'],
['Pool / Lane','Horizontal band','Organisation / role performing the tasks'],['Sequence flow','→ solid arrow','Order of activities'],['Message flow','⇢ dashed arrow','Communication between pools'],['Data object','📄','Information used/produced']])}`},
{title:'AS-IS vs TO-BE Example', html:`
<h4>AS-IS: Handling a web enquiry</h4>
<div class="swim">
<div class="lane"><div class="ln">Customer</div><div class="lc">${FLOW(['Submit web form'])}</div></div>
<div class="lane"><div class="ln">Admin</div><div class="lc">${FLOW(['Read shared inbox (daily)','Copy to Excel','Email region manager'])}</div></div>
<div class="lane"><div class="ln">Sales Mgr</div><div class="lc">${FLOW(['Pick a rep','Forward email'])}</div></div>
<div class="lane"><div class="ln">Sales Rep</div><div class="lc">${FLOW(['Call customer (avg 3 days)','Track in own spreadsheet'])}</div></div></div>
<p class="small muted">Pain points: 4 hand-offs, 3-day delay, no visibility, duplicate data entry.</p>
<h4>TO-BE: Automated lead routing</h4>
<div class="swim">
<div class="lane"><div class="ln">Customer</div><div class="lc">${FLOW(['Submit web form','Receive auto-acknowledgement'])}</div></div>
<div class="lane"><div class="ln">CRM</div><div class="lc">${FLOW(['Create lead','De-duplicate','Assign by territory rule','Notify rep (SLA 4h)'])}</div></div>
<div class="lane"><div class="ln">Sales Rep</div><div class="lc">${FLOW(['Qualify lead','Convert to opportunity'])}</div></div></div>`},
{title:'SIPOC & Process Metrics', html:`
<p><b>SIPOC</b> gives a high-level view before detailed mapping.</p>
${T(['Suppliers','Inputs','Process','Outputs','Customers'],[['Customers, marketing','Enquiry, campaign data','Capture → Qualify → Assign → Contact → Convert','Qualified opportunity','Sales team, Sales Director']])}
<h4>Measure the process</h4>
<ul><li><b>Cycle time</b> – start to finish (e.g. enquiry → first contact)</li><li><b>Touch time vs wait time</b> – value-added vs idle</li><li><b>Volume / throughput</b></li><li><b>Error / rework rate</b></li><li><b>Cost per transaction</b></li></ul>
<div class="callout tip"><b>Lean wastes (TIMWOODS)</b>Transport, Inventory, Motion, Waiting, Over-production, Over-processing, Defects, Skills (unused)</div>`}
  ]
});

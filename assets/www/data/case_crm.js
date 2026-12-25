CASES.push({
  id:'crm', icon:'🤝', color:'#0E7C86', title:'CRM Implementation', domain:'Sales & service', level:'Beginner–Intermediate',
  org:'Brightwave Home Energy (fictional)',
  tagline:'Replace spreadsheets and inboxes with a cloud CRM for sales, service and marketing.',
  facts:[['Your role','Business Analyst (internal, with SaaS partner)'],['Users','52 (28 sales, 14 service, 6 marketing, 4 managers)'],['Duration','7 months (3 discovery, 4 delivery)'],['Budget','£180k implementation + £95k/yr run'],['Method','Hybrid: BRD + Agile sprints + UAT']],
  phases:[
{title:'1. Brief & Context', html:`
<h3>Background</h3>
<p>Brightwave sells and installs solar panels, batteries and heat pumps to homeowners and small businesses. Revenue grew from £6m to £19m in three years, but tools didn’t keep up: leads arrive by web form, phone and partners and are tracked in <b>14 spreadsheets</b>, personal Outlook folders and a whiteboard.</p>
<h3>Symptoms reported by the Sales Director</h3>
<ul><li>“We lose leads – nobody knows who’s calling whom.”</li><li>“Forecasting takes my managers two days a month.”</li><li>“Service doesn’t know what Sales promised the customer.”</li><li>Trustpilot rating fell from 4.6 to 3.9 – complaints about slow responses.</li></ul>
<h3>Problem statement</h3>
<div class="callout"><b>Problem</b>The problem of <i>fragmented customer data and manual lead handling</i> affects <i>sales, service, marketing and customers</i>, the impact of which is <i>~18% of leads never contacted, 72-hour average response time, and an estimated £1.1m/yr lost revenue</i>. A successful solution would <i>give a single customer view, automate lead routing and service case management, and provide real-time reporting</i>.</div>
<h3>Objectives</h3>
${T(['ID','Objective','KPI','Baseline → Target'],[
['OBJ-1','Respond to leads faster','Avg time to first contact','72h → 4h (6 months post go-live)'],
['OBJ-2','Convert more leads','Lead→Opportunity %','11% → 15% (12 months)'],
['OBJ-3','Reduce reporting effort','Manager hours/month','120h → 10h'],
['OBJ-4','Improve service experience','Case SLA compliance / Trustpilot','N/A → 90% · 3.9 → 4.4'],
['OBJ-5','GDPR compliance','Consent captured for marketing contacts','~40% → 100% of new contacts']])}`},
{title:'2. Stakeholders', html:`
${T(['Stakeholder','Interest / concern','Engagement'],[
['CEO (Sponsor)','Growth, ROI','Monthly steering; business case owner'],
['Sales Director','Pipeline visibility, forecast accuracy','Manage closely – Product Owner'],
['Head of Customer Service','Case tracking, SLA','Manage closely – workshops'],
['Marketing Manager','Campaign ROI, consent','Consult – workshops'],
['Sales reps (28)','“Another system to update?” – fear of admin burden &amp; being monitored','Observation, demos, super-user network'],
['Service agents (14)','Faster access to customer history','Workshops, UAT'],
['Finance','Order → invoice in ERP (Sage)','Interface analysis'],
['IT Manager (1 person)','Supportability, security, SSO','Consult on NFRs, integrations'],
['Data Protection Officer','GDPR, retention, consent','Consult; DPIA'],
['Installation partners','Receive job details','Keep informed']])}
<div class="matrix">
<div><b>Keep satisfied</b>Finance, DPO</div><div><b>Manage closely</b>CEO, Sales Director, Head of Service</div>
<div><b>Monitor</b>Installation partners</div><div><b>Keep informed</b>Sales reps, agents, marketing team, IT</div></div>
<div class="callout warn"><b>Resistance insight</b>Senior reps feared the CRM would expose their “personal” customer lists. The BA involved two senior reps as <b>super-users</b> in design – they became champions.</div>`},
{title:'3. AS-IS Analysis', html:`
<h3>Elicitation</h3>
${T(['Technique','With whom','Output'],[['Job shadowing (2 days)','4 reps, 2 agents','Observed 11 workarounds'],['Interviews','Directors, managers, IT, DPO','Goals, rules, constraints'],['Survey (48/52 replied)','All users','Pain points ranked'],['Document analysis','14 spreadsheets, web form, T&amp;Cs','Data inventory, field list'],['Data analysis','Lead sheets Jan–Jun','18% leads with no contact logged']])}
<h3>AS-IS: Lead to sale</h3>
<div class="swim">
<div class="lane"><div class="ln">Customer</div><div class="lc">${FLOW(['Web form / call','Waits…','Receives quote'])}</div></div>
<div class="lane"><div class="ln">Office admin</div><div class="lc">${FLOW(['Check inbox (2×/day)','Copy to region spreadsheet','Email manager'])}</div></div>
<div class="lane"><div class="ln">Sales Mgr</div><div class="lc">${FLOW(['Allocate by gut feel','Forward email'])}</div></div>
<div class="lane"><div class="ln">Sales Rep</div><div class="lc">${FLOW(['Call','Survey visit','Quote in Word','Own tracker'])}</div></div>
<div class="lane"><div class="ln">Finance</div><div class="lc">${FLOW(['Re-key order in Sage'])}</div></div></div>
<h3>Pain points (top 6 by survey)</h3>
${T(['#','Pain point','Votes','Impact'],[['1','Can’t see customer history across teams','41','Service quality'],['2','Lead allocation slow / unfair','37','Lost revenue'],['3','Quotes in Word – errors in pricing','33','Margin, rework'],['4','Manual pipeline reporting','29','Manager time'],['5','Re-keying orders into Sage','22','Errors, delay'],['6','No reminders for follow-ups','21','Lost leads']])}`},
{title:'4. Requirements (BRD)', html:`
<h3>Scope – Release 1</h3>
<p>Lead management · Account &amp; contact management · Opportunities &amp; quotes · Service cases · Basic marketing lists &amp; consent · Reporting · Sage &amp; Outlook integration. <i>Out of scope R1:</i> customer portal, field-service scheduling, marketing automation journeys.</p>
<h3>Functional requirements (extract)</h3>
${T(['ID','Requirement','MoSCoW','Obj'],[
['FR-LEAD-001','The system shall create a lead automatically from website form submissions, including source and campaign.','<span class="tag-must">M</span>','1'],
['FR-LEAD-003','The system shall assign new leads to a rep using territory (postcode) and round-robin rules.','<span class="tag-must">M</span>','1'],
['FR-LEAD-005','The system shall alert the manager if a lead is not contacted within 4 business hours.','<span class="tag-should">S</span>','1'],
['FR-ACC-002','The system shall warn users of potential duplicate accounts/contacts on creation (name + postcode + email).','<span class="tag-must">M</span>','2'],
['FR-OPP-004','The system shall generate a PDF quote from opportunity products using the current price book.','<span class="tag-must">M</span>','2'],
['FR-OPP-007','Quotes with discount &gt; 10% shall require Sales Director approval.','<span class="tag-should">S</span>','2'],
['FR-CASE-002','The system shall create cases from emails to service@ and link them to the matching contact.','<span class="tag-must">M</span>','4'],
['FR-CASE-009','The system shall escalate P1 cases not resolved within 2 hours to the team lead.','<span class="tag-should">S</span>','4'],
['FR-INT-001','Won opportunities shall create a sales order in Sage within 15 minutes.','<span class="tag-should">S</span>','3'],
['FR-MKT-003','The system shall record marketing consent (channel, date, source) per contact.','<span class="tag-must">M</span>','5'],
['FR-RPT-001','Managers shall see a real-time pipeline dashboard by rep, stage, region and forecast category.','<span class="tag-must">M</span>','3'],
['FR-MOB-001','Reps shall view and update records from a mobile app.','<span class="tag-could">C</span>','1']])}
<h3>Non-functional requirements</h3>
${T(['ID','Requirement'],[['NFR-SEC-01','Single sign-on with Microsoft Entra ID and MFA'],['NFR-SEC-02','Role-based access: reps see own + team records; service sees all accounts read-only for opportunities'],['NFR-PRF-01','Record pages load in &lt; 2 s for 95% of requests'],['NFR-AVL-01','Availability ≥ 99.9% (vendor SLA)'],['NFR-DAT-01','Data hosted in UK/EU; vendor signs GDPR DPA'],['NFR-DAT-02','Contacts with no activity for 6 years flagged for deletion review'],['NFR-USE-01','A new user completes core tasks after ≤ 2 hours training']])}
<h3>Business rules</h3>
<ul class="small"><li>BR-01: Each lead has exactly one owner.</li><li>BR-04: Opportunity amount mandatory from stage “Proposal”.</li><li>BR-07: Lost opportunities require a loss reason.</li><li>BR-09: Case priority P1 = no heating/power, vulnerable customer.</li></ul>`},
{title:'5. TO-BE Process & Data', html:`
<h3>TO-BE: Lead to cash</h3>
<div class="swim">
<div class="lane"><div class="ln">Customer</div><div class="lc">${FLOW(['Web form','Auto email + SMS','e-sign quote'])}</div></div>
<div class="lane"><div class="ln">CRM</div><div class="lc">${FLOW(['Create lead','Dedupe','Assign (territory)','4h SLA timer','Quote PDF from price book'])}</div></div>
<div class="lane"><div class="ln">Sales Rep</div><div class="lc">${FLOW(['Call &amp; qualify','Convert','Survey','Build quote','Mark Won'])}</div></div>
<div class="lane"><div class="ln">Sage (ERP)</div><div class="lc">${FLOW(['Sales order created via API','Invoice'])}</div></div></div>
<h3>Core data model</h3>
<pre>Lead ──convert──> Account ─┬─< Contact ─< Consent
                           ├─< Opportunity ─< Opportunity Line >─ Product/Price Book
                           │        └─< Quote
                           ├─< Case ─< Case Comment
                           └─< Asset (installed system, serial no., warranty)
Activity (call/email/meeting) ─> any record   ·   User ─ owns ─> Lead/Opp/Case</pre>
<h3>Data migration plan</h3>
${T(['Source','Records','Cleansing','Target'],[['14 lead spreadsheets','23,400','Standardise postcodes, remove 3,100 duplicates','Lead / Account'],['Sage customers','9,850','Match on email/postcode; Sage ID as key','Account'],['Installed systems sheet','6,200','Validate serial numbers','Asset'],['Service inbox (2 yrs)','—','Not migrated; archived PDF linked','—']])}
<p class="small muted">Reconciliation: record counts, sum of open pipeline value, 50-record random sample checked by users.</p>`},
{title:'6. Options & Business Case', html:`
<h3>Vendor shortlisting (weighted scoring)</h3>
${T(['Criterion','Weight','CRM A','CRM B','CRM C'],[['Functional fit (BRD)','30%','4','5','3'],['Ease of use','20%','5','3','4'],['Integration (Sage, Outlook)','15%','4','4','2'],['Total cost (3 yr)','20%','4','2','5'],['Vendor viability &amp; support','10%','4','5','3'],['UK/EU hosting &amp; security','5%','5','5','4'],['<b>Weighted score (of 5)</b>','100%','<b>4.20</b>','<b>3.85</b>','<b>3.50</b>']])}
<p class="small">CRM A = 0.3×4 + 0.2×5 + 0.15×4 + 0.2×4 + 0.1×4 + 0.05×5 = 4.20. Demos used scripted scenarios from the BRD, not vendor-led sales demos.</p>
<h3>Cost-benefit (3 years, 8% discount)</h3>
${T(['','Year 0','Year 1','Year 2','Year 3'],[['Costs','£180k','£95k','£95k','£95k'],['Benefits','£0','£210k','£260k','£280k'],['Net','−£180k','£115k','£165k','£185k']])}
<p><b>NPV ≈ £215k · ROI ≈ 61% · Payback ≈ 1.4 years.</b></p>
<p class="small">Benefits: +4 pts lead→opp conversion on 9,000 leads/yr = 360 extra opportunities × 30% win rate × £9.5k avg order × 15% margin ≈ £154k; manager time 110 h/mo × £45 ≈ £59k/yr; reduced quote errors ≈ £20k/yr; ramp-up assumed.</p>`},
{title:'7. Agile Delivery', html:`
<h3>Product backlog → sprints (2-week)</h3>
${T(['Sprint','Goal','Key stories'],[
['0','Foundations','SSO, roles &amp; profiles, data model, sandbox'],
['1','Leads','Web-to-lead, assignment rules, SLA alert'],
['2','Accounts &amp; opps','Duplicate rules, conversion, pipeline stages'],
['3','Quotes','Price book, PDF quote, discount approval'],
['4','Service','Email-to-case, queues, escalation, case view'],
['5','Integration &amp; reporting','Sage order API, dashboards'],
['6','Migration &amp; hardening','Data loads, performance, UAT fixes']])}
<h3>Sample user stories</h3>
<div class="story"><b>US-12</b> As a <b>sales manager</b>, I want leads not contacted within 4 business hours to be flagged to me, so that no lead goes cold.<br><span class="small">AC: Given a lead created at 09:00 Mon with no logged activity, when it is 13:00 Mon, then the manager receives an alert and the lead shows a red SLA flag. Weekends &amp; bank holidays excluded.</span></div>
<div class="story"><b>US-27</b> As a <b>service agent</b>, I want to see the customer’s installed products and open opportunities on the case page, so that I can answer without asking Sales.<br><span class="small">AC: Case page shows Asset list (product, install date, warranty end) and open opportunities (read-only).</span></div>
<div class="story"><b>US-33</b> As a <b>finance officer</b>, I want won deals to create a Sage sales order automatically, so that I don’t re-key orders.<br><span class="small">AC: On stage = Won, order with lines, VAT and customer Sage ID is created within 15 min; failures logged and emailed to Finance.</span></div>
<div class="callout"><b>BA’s role in sprints</b>Refine 1–2 sprints ahead, keep RTM linking stories → BRD requirement IDs, answer dev questions daily, demo at sprint review and log feedback as new stories or change requests.</div>`},
{title:'8. UAT & Go-Live', html:`
<h3>UAT summary</h3>
${T(['Item','Detail'],[['Testers','10 users (4 reps, 3 agents, 1 marketing, 2 managers)'],['Scenarios','64 end-to-end scenarios traced to 112 requirements'],['Duration','2 weeks + 1 week retest'],['Results','61 passed, 3 failed → fixed; 0 open S1/S2; 7 S3 deferred with workarounds']])}
${T(['UAT ID','Scenario','Result'],[['UAT-004','Web lead with Manchester postcode → assigned to NW rep, email sent','Pass'],['UAT-019','Quote with 12% discount → approval request to Sales Director','Pass'],['UAT-031','Won opp → Sage order with correct VAT','Fail → fixed (VAT code mapping) → Pass'],['UAT-047','Email to service@ from unknown sender → case with “Unmatched” contact','Pass']])}
<h3>Go-live approach</h3>
<ul><li><b>Big bang</b> for sales &amp; service (one weekend) – parallel running would double admin</li><li>Training: role-based 2-hour sessions + quick reference guides + 6 super-users</li><li>Spreadsheets made read-only on go-live day</li><li>Hypercare: 3 weeks, daily 15-min triage, adoption dashboard (logins, leads logged)</li></ul>`},
{title:'9. Adoption & Benefits', html:`
<h3>6 months after go-live</h3>
${T(['KPI','Baseline','Target','Actual','RAG'],[['Avg time to first contact','72 h','4 h','3.1 h','🟢'],['Lead→Opp conversion','11%','15%','14.2%','🟠'],['Manager reporting hours/mo','120','10','12','🟢'],['Case SLA compliance','n/a','90%','92%','🟢'],['Trustpilot','3.9','4.4','4.3','🟠'],['Weekly active users','—','95%','97%','🟢']])}
<h3>Post-implementation review findings</h3>
<ul><li>✅ Lead routing and SLA alerts were the biggest win</li><li>⚠️ Conversion still ramping – reps request mobile app (FR-MOB-001, was “Could”) → prioritised for Release 2</li><li>⚠️ 6% of contacts still duplicated – monthly data-quality report introduced with a named data steward</li></ul>
<h3>Release 2 backlog</h3><p>Customer portal · Field-service scheduling for installers · Marketing journeys · Mobile app · AI lead scoring</p>`}
  ],
  exercises:[
{q:'Write a user story with two Gherkin scenarios for “duplicate contact warning”.', a:'As a sales rep, I want to be warned when I create a contact that may already exist, so that we keep one record per customer.<br>Scenario 1: Given contact “Sam Lee, sam@x.com” exists, when I create “Samuel Lee, sam@x.com”, then a duplicate warning shows the existing record with options Merge / Use existing / Create anyway (with reason).<br>Scenario 2: Given no match on email or name+postcode, when I save, then the contact is created without a warning.'},
{q:'Senior reps resist the CRM. Give four practical BA actions.', a:'Involve them as super-users in design; show WIIFM (auto-assignment, commission visibility, less admin, mobile); minimise mandatory fields; use observation to remove pain they experience; agree visibility rules openly; celebrate quick wins with data.'},
{q:'Calculate CRM B’s weighted score from the vendor table.', a:'0.3×5 + 0.2×3 + 0.15×4 + 0.2×2 + 0.1×5 + 0.05×5 = 1.5 + 0.6 + 0.6 + 0.4 + 0.5 + 0.25 = <b>3.85</b>.'},
{q:'Identify three transition requirements for this project.', a:'Migrate and reconcile 23,400 leads/9,850 accounts; train all 52 users before go-live; make spreadsheets read-only and archive service inbox; run parallel Sage interface check for first week; communicate to installation partners.'},
{q:'Which non-functional requirement would the DPO care most about and why?', a:'NFR-DAT-01 (UK/EU hosting + GDPR DPA) and NFR-DAT-02 (retention review), plus consent capture FR-MKT-003 – they ensure lawful processing, data residency and storage limitation under UK GDPR.'}
  ]
});

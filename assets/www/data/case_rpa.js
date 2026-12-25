CASES.push({
  id:'rpa', icon:'🤖', color:'#7C2D12', title:'Invoice Processing Automation',
  domain:'Housing / Finance operations', level:'Intermediate',
  org:'Castleton Housing Group (fictional)',
  tagline:'Automate supplier invoice processing with document AI, workflow and bots, and redeploy staff to higher-value work.',
  facts:[['Your role','Process / Automation Business Analyst'],['Volume','6,000 supplier invoices/month (repairs, utilities, services)'],['Team impacted','AP team of 9 FTE'],['Duration','5 months (discovery, pilot, scale)'],['Budget','£240k one-off + £48k/yr licences'],['Key techniques','Process mining, Pareto, PDD, automation suitability, exception design']],
  phases:[
{title:'1. Context & Baseline', html:`
<h3>Background</h3>
<p>Castleton manages 18,000 homes. Repairs contractors, utilities and service suppliers send around 6,000 invoices a month: 70% PDF by email, 22% paper, 8% e-invoice. A team of 9 keys every invoice into the finance system, matches it to a purchase order or repair job, and chases approvals by email.</p>
<h3>Baseline measures (4-week time-and-motion + system data)</h3>
${T(['Metric','Value'],[['Average handling time','6 min per invoice (36,000 min/month)'],['Invoices paid late','17%'],['Duplicate payments recovered last year','£86k (found by audit)'],['Exception rate (cannot be processed first time)','29%'],['Average cycle time (receipt → approved)','11 days'],['Supplier queries (“where’s my payment?”)','~700 calls/emails a month']])}
<h3>Objectives</h3>
${T(['ID','Objective','Target'],[['OBJ-1','Reduce manual handling','≥ 65% of invoices processed touchless'],['OBJ-2','Pay on time','Late payments 17% → &lt; 5%'],['OBJ-3','Prevent duplicates','Duplicate payments → 0'],['OBJ-4','Faster cycle time','11 days → 3 days'],['OBJ-5','Redeploy capacity','≥ 3 FTE to supplier management and analysis']])}`},
{title:'2. Process Discovery', html:`
<h3>Process mining</h3>
<p>Event logs from the finance system (invoice created, matched, approved, paid) were loaded into a process-mining tool. It found <b>47 process variants</b>. The “happy path” covered only 38% of invoices.</p>
${T(['Variant insight','Share'],[['Happy path: received → keyed → matched → approved → paid','38%'],['Price mismatch loop (sent back to buyer, re-matched)','19%'],['Missing PO → requester chased → retrospective PO','16%'],['Approval reminder sent 2+ times','14%'],['Other / rare variants','13%']])}
<h3>Exception Pareto (1,740 exceptions/month)</h3>
${T(['Reason','Count','Cumulative'],[['No PO or job number on invoice','630','36%'],['Price differs from PO / job','420','60%'],['Work not confirmed complete','310','78%'],['Supplier bank or VAT details mismatch','190','89%'],['Duplicate suspected','110','95%'],['Other','80','100%']])}
<p>Insight: three causes create 78% of exceptions, and most are <b>upstream process problems</b>, not keying problems. Automation alone won’t fix them.</p>`},
{title:'3. AS-IS Process Definition', html:`
<h3>AS-IS: invoice to pay</h3>
<div class="swim">
<div class="lane"><div class="ln">Supplier</div><div class="lc">${FLOW(['Email PDF / post'])}</div></div>
<div class="lane"><div class="ln">Post room</div><div class="lc">${FLOW(['Scan paper','Save to shared drive'])}</div></div>
<div class="lane"><div class="ln">AP clerk</div><div class="lc">${FLOW(['Open PDF','Key 14 fields','Find PO / job','Check price','Email approver'])}</div></div>
<div class="lane"><div class="ln">Approver</div><div class="lc">${FLOW(['Reply to email (avg 4 days)'])}</div></div>
<div class="lane"><div class="ln">AP clerk</div><div class="lc">${FLOW(['Post approval','Weekly payment run'])}</div></div></div>
<h3>Process Definition Document (PDD) contents</h3>
<p>For each step: system, screen, fields, keystrokes, rules, decision points, exceptions, volumes and timings, with screenshots. The PDD is the BA’s core deliverable for bot developers. Example step:</p>
<pre>Step 6: Match invoice to repair job
System: Housing repairs system → Job enquiry screen
Input:  Job number (from invoice field "Your ref")
Rule:   Job status must be "Complete"; invoice net ≤ job value + 5%
Exception E3: Job not complete → route to Repairs Supervisor
Exception E4: Value > tolerance → route to Contract Manager
Volume: ~3,900/month (65% of invoices are repairs)</pre>`},
{title:'4. TO-BE Design', html:`
<h3>Fix the process first</h3>
<ul><li>Supplier communication: “No PO/job number, no payment”, with an invoice template and a supplier portal for upload</li><li>Repairs contractors confirm job completion in the repairs app (closes 310 exceptions/month at source)</li><li>Price lists loaded into the repairs system: contract schedule of rates</li><li>Paper invoices: suppliers asked to move to email or portal (target &lt; 5% paper)</li></ul>
<h3>TO-BE: automated flow</h3>
${FLOW(['Invoice email/portal','IDP extracts fields (confidence scores)','Validation rules','Auto-match PO/job','Duplicate check','Workflow approval (only if required)','Post to ERP','Payment run'])}
<h3>Technology choice per step</h3>
${T(['Step','Technology','Why'],[['Capture &amp; extract','Intelligent Document Processing (IDP)','Varied supplier layouts; machine learning improves with corrections'],['Validation &amp; matching','ERP matching rules + API','Stable, supported; no screen scraping'],['Legacy repairs system lookup','RPA bot','No API available (replace with API in 2027)'],['Approvals','Workflow tool with mobile approval','Reminders, escalation, audit trail'],['Low-confidence extraction','Human-in-the-loop validation screen','Accuracy before posting']])}`},
{title:'5. Rules & Exception Handling', html:`
<h3>Automation rules</h3>
${T(['ID','Rule'],[
['AR-01','Fields with extraction confidence &lt; 90% go to the human validation queue'],
['AR-02','Touchless posting only if PO/job matched, price within tolerance (2% or £25), supplier and bank details match the master record'],
['AR-03','Duplicate check: same supplier + invoice number, OR same supplier + amount + date within 30 days → hold'],
['AR-04','Invoices &gt; £25,000 always require human approval (control)'],
['AR-05','Bank detail changes never accepted from invoices; only via a verified supplier-maintenance process'],
['AR-06','Bot failure (system unavailable) → retry 3 times over 30 min, then queue for staff and alert support']])}
<h3>Exception queues (TO-BE)</h3>
${T(['Queue','Owner','SLA'],[['Low-confidence data','AP team','4 business hours'],['No PO / job match','Requester / Repairs supervisor','2 days'],['Price variance','Contract manager','2 days'],['Possible duplicate','AP senior','1 day'],['Bot / system failure','Automation support','4 hours']])}
<div class="callout warn"><b>Control design</b>Automation must not weaken financial controls. Internal audit reviewed the rules, segregation of duties and audit trail before go-live.</div>`},
{title:'6. Business Case', html:`
${T(['Item','Year 0','Year 1','Year 2','Year 3'],[['Implementation (IDP, workflow, bot, integration)','£240k','—','—','—'],['Licences &amp; support','—','£48k','£48k','£48k'],['Staff capacity released (3.5 FTE × £31k)','—','£81k*','£109k','£109k'],['Late payment interest &amp; lost discounts avoided','—','£22k','£30k','£30k'],['Duplicate payments prevented','—','£60k','£80k','£80k'],['Net','−£240k','£115k','£171k','£171k']])}
<p class="small">*Year 1 at 75% due to ramp-up. Cumulative net after year 3 = <b>£217k</b>; payback ≈ <b>1.7 years</b>.</p>
<h4>Cashable vs non-cashable view</h4>
<p class="small">Released staff capacity is <b>redeployed</b>, not removed, so it is a non-cashable benefit. Counting only cashable benefits (interest avoided + duplicates prevented − licences) gives net £34k, £62k and £62k in years 1–3. That leaves cumulative −£82k after 3 years and a payback of about 4.3 years. The BA presents both views and lets the sponsor decide.</p>
<p><b>Non-financial</b>: supplier satisfaction, fewer “where’s my payment” queries, better audit trail, staff doing more interesting work.</p>
<div class="callout"><b>People commitment</b>The CFO committed to no compulsory redundancies. Released capacity went to supplier relationship management, spend analysis and a new contract compliance role. This was key to the AP team supporting the change.</div>`},
{title:'7. Pilot & Testing', html:`
<h3>Pilot scope</h3>
<p>Utilities and the 10 largest repairs contractors (≈ 2,100 invoices/month) for 6 weeks.</p>
<h3>Test approach</h3>
${T(['Test','Detail'],[['Extraction accuracy','500 historic invoices; field-level accuracy target ≥ 95% after training'],['Rule tests','Boundary tests on tolerances (2.0% vs 2.01%; £25 vs £25.01)'],['Duplicate tests','Same invoice number with different formatting (INV-001 vs INV001)'],['Bot resilience','Repairs system slow or unavailable; screen layout change'],['Control tests','Bank detail on invoice differs from master → must hold'],['Parallel run','2 weeks: bot and humans process the same invoices; compare results']])}
<h3>Pilot results</h3>
<ul><li>Extraction accuracy 96.4% (after 3 weeks of model feedback)</li><li>Touchless rate 58% (target 65%). Main blocker: missing job numbers from 3 contractors</li><li>2 genuine duplicates caught in the pilot (£7,400)</li></ul>`},
{title:'8. Scale & Operating Model', html:`
<h3>Rollout</h3>
<p>Waves by supplier group: repairs (month 3), services (month 4), all remaining (month 5). Suppliers onboarded with letters, webinars and the portal.</p>
<h3>Automation operating model</h3>
${T(['Role','Responsibility'],[['Process owner (AP Manager)','Owns process, rules and KPIs'],['Automation CoE','Standards, bot development, change control, licences'],['Bot controller','Monitors bot runs and queues daily'],['IT support','Infrastructure, credentials vault, system changes'],['BA','New automation opportunities, PDDs, benefits tracking']])}
<p>Change control: any change to the finance or repairs system screens must be checked against the bot register before release.</p>`},
{title:'9. Results', html:`
${T(['KPI','Baseline','Target','6 months live','RAG'],[['Touchless processing','0%','65%','71%','🟢'],['Late payments','17%','&lt; 5%','4%','🟢'],['Duplicate payments','£86k/yr','0','0 paid (19 held)','🟢'],['Cycle time','11 days','3 days','2.6 days','🟢'],['Supplier payment queries/month','700','—','210','🟢'],['FTE redeployed','0','3','3.5','🟢']])}
<div class="callout tip"><b>Lessons</b>1) Process mining replaced opinions with facts. 2) Fixing upstream causes (job completion, supplier references) created as much benefit as the technology. 3) A bot that uses a legacy screen is technical debt; plan to replace it with an API. 4) Bring the people affected into design early.</div>`}
  ],
  exercises:[
{q:'Calculate the FTE effort at baseline (6,000 invoices × 6 minutes) assuming 7,800 productive minutes per FTE per month.', a:'36,000 ÷ 7,800 ≈ <b>4.6 FTE</b> of pure handling effort. The rest of the 9 FTE goes on exceptions, queries, payment runs and reconciliations, which is why tackling exceptions matters.'},
{q:'Why should bank detail changes never be taken from invoices, even if the AI reads them perfectly?', a:'Payment-diversion fraud: criminals send fake invoices or letters with new bank details. Changes must go through an independent verification process (call-back to a known contact, dual approval), which is a segregation-of-duties control.'},
{q:'Write boundary test cases for the 2% / £25 price tolerance on a £1,000 PO.', a:'The tolerance is the lesser of 2% (£20) and £25, so £20 here. Tests: invoice £1,020.00 → auto-match (exactly at the boundary); £1,020.01 → exception; £979.99 → check the under-billing rule (usually accept and flag); £1,000 → match. Note: clarify with the business whether the tolerance is "lesser of" or "greater of". Ambiguous rules must be resolved before build.'},
{q:'Which three exception causes would you tackle first, and with what non-technology fixes?', a:'Missing PO/job number (supplier communication, mandatory references, portal validation); price differs (load contract schedule of rates, PO accuracy); work not confirmed complete (contractors and supervisors confirm completion in the repairs app). Together these are 78% of exceptions.'},
{q:'Payback is 1.7 years including redeployed staff capacity, but about 4.3 years on cashable benefits only. How should the BA present this?', a:'Present both views side by side with explicit assumptions (ramp-up speed, whether released capacity is cashable or redeployed and what it will be used for). Add a sensitivity on touchless rate. Show what the redeployed capacity will deliver (supplier management, spend analysis savings) so non-cashable value is visible. Let the sponsor decide with full transparency.'}
  ]
});

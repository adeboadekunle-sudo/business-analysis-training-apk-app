CASES.push({
  id:'erp', icon:'🏭', color:'#B45309', title:'ERP Finance & Procurement',
  domain:'Manufacturing', level:'Advanced',
  org:'Halden Precision Engineering (fictional)',
  tagline:'Replace a 20-year-old finance system and paper purchasing with a cloud ERP across 3 UK sites.',
  facts:[['Your role','Lead Functional BA (client side)'],['Scope','General ledger, AP, AR, purchasing, inventory costing, fixed assets'],['Users','140 (finance 22, buyers 9, requisitioners 95, managers 14)'],['Duration','12 months (phased: Finance → Procurement)'],['Budget','£1.35m implementation + £210k/yr subscription'],['Key technique','Fit-gap analysis against standard ERP processes']],
  phases:[
{title:'1. Brief & Case for Change', html:`
<h3>Background</h3>
<p>Halden makes precision components for the aerospace and medical sectors (£68m revenue, 520 staff, 3 sites). Finance runs on an on-premise accounting package whose vendor ends support next year. Purchasing uses paper requisitions and spreadsheets. Month-end close takes <b>12 working days</b>, and the auditors raised 9 control findings.</p>
<h3>Pain points</h3>
<ul><li>Purchases made without approved purchase orders (“maverick spend”): 31% of spend</li><li>Three-way match (PO / goods receipt / invoice) done manually; 1,200 invoices/month</li><li>No real-time inventory valuation; stock write-offs of £410k last year</li><li>Inter-company transactions between 3 legal entities reconciled in Excel</li><li>Auditors: weak segregation of duties; same person creates suppliers and pays them</li></ul>
<div class="callout"><b>Problem statement</b>The problem of <i>an unsupported finance system and manual, paper-based purchasing</i> affects <i>finance, procurement, operations and auditors</i>, the impact of which is <i>a 12-day close, £410k stock write-offs, 31% uncontrolled spend and audit findings</i>. A successful solution would <i>provide an integrated, controlled finance and procurement platform with real-time reporting</i>.</div>
<h3>Objectives</h3>
${T(['ID','Objective','Baseline → Target'],[['OBJ-1','Faster close','12 → 5 working days'],['OBJ-2','Spend under control','PO compliance 69% → 95%'],['OBJ-3','Reduce manual AP effort','1,200 invoices manual → 75% auto-matched'],['OBJ-4','Strengthen controls','9 audit findings → 0 repeat findings'],['OBJ-5','Reduce stock losses','£410k → &lt; £150k write-offs']])}`},
{title:'2. Stakeholders & Governance', html:`
${T(['Stakeholder','Interest','Engagement'],[
['CFO (Sponsor)','Controls, close speed, cost','Steering chair; design authority for finance'],
['Financial Controller','Chart of accounts, close process','Process owner: Record-to-Report'],
['Procurement Manager','Supplier management, PO compliance','Process owner: Procure-to-Pay'],
['Operations Directors (3 sites)','Purchasing must not slow production','Consult; site champions'],
['Requisitioners (95)','“Easy to order what I need”','Keep informed; usability testing'],
['Credit Controller','Customer invoicing, cash collection','Process owner: Order-to-Cash (finance side)'],
['External auditors','Controls, data migration evidence','Keep satisfied; review control design'],
['IT Manager','Integrations (MES, payroll, banking)','Consult; architecture'],
['ERP partner','Configuration and delivery','Contract; daily stand-ups']])}
<h3>Design authority</h3>
<p>A weekly <b>Design Authority</b> (CFO, process owners, lead BA, solution architect) approves every gap resolution. The guiding principle: <b>“Adopt standard, adapt only by exception.”</b> Each customisation needs a business case.</p>`},
{title:'3. AS-IS Process Analysis', html:`
<h3>End-to-end processes in scope</h3>
${FLOW(['Procure-to-Pay (P2P)','Record-to-Report (R2R)','Order-to-Cash (O2C finance)','Acquire-to-Retire (fixed assets)','Inventory costing'])}
<h3>AS-IS: Procure-to-pay</h3>
<div class="swim">
<div class="lane"><div class="ln">Requester</div><div class="lc">${FLOW(['Paper requisition','Chase approval'])}</div></div>
<div class="lane"><div class="ln">Manager</div><div class="lc">${FLOW(['Sign paper (avg 4 days)'])}</div></div>
<div class="lane"><div class="ln">Buyer</div><div class="lc">${FLOW(['Type PO in Word','Email supplier'])}</div></div>
<div class="lane"><div class="ln">Stores</div><div class="lc">${FLOW(['Receive goods','Paper GRN to finance'])}</div></div>
<div class="lane"><div class="ln">AP clerk</div><div class="lc">${FLOW(['Key invoice','Match to paper PO + GRN','Chase exceptions','Payment run'])}</div></div></div>
<h3>Data collected</h3>
${T(['Metric','Value'],[['Invoices per month','1,200 (38% have no PO)'],['Avg cost to process an invoice','£11.40'],['Invoice exceptions','27%'],['Late payment interest and lost discounts','£64k/yr'],['Close timeline','Day 1–4 AP cut-off; 5–8 reconciliations; 9–12 consolidation']])}`},
{title:'4. Fit-Gap Analysis', html:`
<p>In ERP projects, the BA does not write requirements from scratch. They run <b>fit-to-standard workshops</b>: the partner demonstrates the standard ERP process, and the business identifies fits and gaps.</p>
<h3>Fit-gap log (extract)</h3>
${T(['ID','Requirement','Fit?','Resolution','Decision'],[
['P2P-04','Approval routing by cost centre and value thresholds','Fit','Standard workflow config','Adopt'],
['P2P-09','Three-way match with 2% / £50 tolerance','Fit','Standard match rules','Adopt'],
['P2P-12','Punch-out catalogue for consumables','Partial','Standard punch-out + supplier onboarding','Adopt'],
['P2P-15','Buyer must record “aerospace certificate of conformity” per receipt','Gap','Custom field + mandatory attachment on receipt','Extend (low-code)'],
['R2R-03','Automated inter-company invoicing between 3 entities','Fit','Standard inter-company module','Adopt'],
['R2R-08','Legacy 9-digit account codes kept','Gap','Redesign chart of accounts instead','Change the business'],
['INV-06','Standard costing with monthly variance analysis','Fit','Standard','Adopt'],
['INV-11','Batch traceability back to raw material heat number','Gap','Lot attributes + custom report','Extend'],
['FA-02','Asset depreciation methods (straight line, reducing balance)','Fit','Standard','Adopt']])}
<h3>Gap resolution options (in order of preference)</h3>
<ol><li><b>Change the business process</b> to fit standard</li><li><b>Configuration</b> (settings, workflows)</li><li><b>Extension</b> (low-code fields, reports)</li><li><b>Integration</b> with another system</li><li><b>Customisation</b> (code): last resort, because it raises upgrade cost and risk</li></ol>
<p>Result: 214 requirements → 178 fit (83%), 22 resolved by process change, 11 extensions, 3 integrations, 0 code customisations.</p>`},
{title:'5. Key Design Decisions', html:`
<h3>Chart of accounts redesign</h3>
<p>Old: 4,800 accounts with meaning embedded in codes. New: <b>420 natural accounts</b> plus separate <b>dimensions</b> (entity, site, cost centre, product line, project). This allows flexible reporting without multiplying accounts.</p>
<pre>Old: 401-03-217  = Sales, Site 3, Product 217
New: Account 4000 Revenue | Entity UK01 | Site LEEDS | Product AERO-HYD</pre>
<h3>Approval matrix (delegation of authority)</h3>
${T(['PO value','Approver','Second approver'],[['&lt; £1,000','Budget holder','—'],['£1,000 – £10,000','Budget holder','Department head'],['£10,000 – £50,000','Department head','Operations Director'],['&gt; £50,000','Operations Director','CFO']])}
<h3>Segregation of duties (SoD) rules</h3>
${T(['Conflict','Why'],[['Create supplier + approve payment','Fraud risk: fictitious suppliers'],['Raise PO + receipt goods','Could receipt goods never delivered'],['Post journal + approve journal','Unauthorised adjustments'],['Maintain bank details + run payments','Payment redirection']])}
<p class="small muted">SoD rules are built into ERP roles and tested in UAT with negative tests (for example “AP clerk tries to approve own supplier: must be blocked”).</p>`},
{title:'6. Data Migration', html:`
${T(['Data object','Approach','Volume','Owner'],[
['Chart of accounts','New design; mapping table old → new','4,800 → 420','Financial Controller'],
['Suppliers','Cleanse; dedupe; verify bank details by call-back','3,900 → 1,450 active','Procurement Mgr'],
['Customers','Active in last 3 years','820','Credit Controller'],
['Open POs','Migrate open lines only','610','Procurement'],
['Open AP / AR items','Migrate open items at cut-off','AP 940 / AR 1,310','AP / AR leads'],
['GL balances','Trial balance at period end + 2 years monthly history (summary)','—','Financial Controller'],
['Fixed assets','Cost, accumulated depreciation, NBV','2,140','Finance'],
['Inventory','Quantities + standard costs at cut-off (stock count)','11,600 SKUs','Operations']])}
<h3>Reconciliation (auditor evidence)</h3>
<ul><li>Trial balance in legacy = opening trial balance in ERP (to the penny)</li><li>AP and AR ledgers: count and value agreed to control accounts</li><li>Inventory value = stock count × standard cost; variance &lt; 0.5%</li><li>Signed reconciliation pack retained for the audit file</li></ul>
<div class="callout warn"><b>Supplier bank details</b>Never migrate bank details without independent verification. Payment-diversion fraud often exploits migrations.</div>`},
{title:'7. Testing', html:`
${T(['Cycle','Focus','Who'],[
['Unit / config test','Each configured process','Partner consultants'],
['SIT 1 &amp; 2','End-to-end flows with integrations (banking, payroll journals, MES stock)','Partner + IT + BA'],
['UAT','Business scenarios with migrated data','Process owners and key users'],
['Payroll / bank parallel test','First payment file validated by the bank','Finance + bank'],
['Mock close','Full month-end close in the test system','Finance team'],
['SoD / role testing','Positive and negative security tests','Internal audit + BA']])}
<h3>Sample UAT scenarios</h3>
${T(['ID','Scenario','Expected'],[
['UAT-P2P-07','£12,500 requisition from Leeds production','Routes to Dept head then Ops Director; PO emailed to supplier'],
['UAT-P2P-15','Invoice £1,030 vs PO £1,000 (3%)','Outside 2% tolerance → exception to buyer'],
['UAT-R2R-04','Inter-company recharge UK01 → UK02','Mirror invoice auto-created; eliminates on consolidation'],
['UAT-SOD-02','AP clerk creates supplier then tries to approve payment','Blocked: SoD violation logged']])}`},
{title:'8. Cutover & Go-Live', html:`
<h3>Phased go-live</h3>
<p><b>Phase 1 (1 April – new financial year)</b>: GL, AP, AR, fixed assets, banking. <b>Phase 2 (July)</b>: purchasing, inventory, catalogues, supplier portal.</p>
<h3>Cutover plan (extract)</h3>
${T(['When','Activity','Owner'],[['T−10 days','Freeze supplier and customer master data changes','Procurement / Credit'],['T−3','Final AP payment run in legacy','AP lead'],['T−1','Close legacy period; extract balances','Financial Controller'],['T0 (weekend)','Load balances and open items; reconcile; sign-off','Partner + Finance'],['T+1','Go/No-Go call 07:00; first invoices processed','Steering'],['T+5','First payment run from ERP (bank-validated)','AP lead'],['T+30','First month-end close in ERP; hypercare ends','Finance']])}
<p>Legacy stays read-only for 7 years (statutory record retention), or the data is archived to a reporting store.</p>`},
{title:'9. Benefits & Lessons', html:`
${T(['KPI','Baseline','Target','12 months after','RAG'],[['Month-end close','12 days','5','6','🟠'],['PO compliance','69%','95%','93%','🟠'],['Invoices auto-matched','0%','75%','78%','🟢'],['Cost per invoice','£11.40','£4.00','£3.60','🟢'],['Repeat audit findings','9','0','0','🟢'],['Stock write-offs','£410k','&lt; £150k','£170k','🟠']])}
<div class="callout tip"><b>Lessons learned</b>1) Redesigning the chart of accounts early was the most valuable decision. 2) “Adopt standard” only works if the sponsor enforces it at the Design Authority. 3) Requisitioner usability (catalogues and mobile approval) drove PO compliance more than policy did. 4) Run at least two mock closes before go-live.</div>`}
  ],
  exercises:[
{q:'A department insists on keeping its own approval spreadsheet in addition to ERP workflow. How do you respond?', a:'Understand why (missing information? distrust of the system? reporting need?). Show how ERP workflow meets the control need, or close the gap with configuration (approval notes, reports). Explain the duplicate effort and control risk. Escalate to the process owner or Design Authority if needed. Record the decision.'},
{q:'Classify each as Fit, Configuration, Extension or Customisation: (a) add a mandatory “certificate number” field on goods receipt; (b) change approval thresholds; (c) rewrite the standard matching engine to use a different algorithm.', a:'(a) Extension (low-code custom field). (b) Configuration. (c) Customisation (code). Avoid this; challenge the requirement first.'},
{q:'List four segregation-of-duties conflicts in procure-to-pay.', a:'Create/maintain supplier vs approve or release payment; raise PO vs approve PO; raise PO vs receipt goods; enter invoice vs approve payment; maintain bank details vs run payments.'},
{q:'What evidence would auditors expect from the data migration?', a:'Signed reconciliations: legacy trial balance = ERP opening balance; sub-ledger (AP/AR) totals agree to control accounts; asset register NBV agreed; inventory valuation agreed; record counts with rejects explained; mapping documents; approval sign-offs; supplier bank-detail verification evidence.'},
{q:'Why go live with Finance on 1 April and Procurement in July?', a:'Starting the ledger at a financial year start simplifies opening balances, reporting and audit. Phasing reduces risk and workload, letting finance stabilise before the process change for 95 requisitioners. It also allows supplier and catalogue onboarding time.'}
  ]
});

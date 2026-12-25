CASES.push({
  id:'cloud', icon:'☁️', color:'#1D4ED8', title:'Cloud Migration Programme', domain:'IT infrastructure', level:'Advanced',
  org:'Meridian Logistics (fictional)',
  tagline:'Exit an ageing data centre and move 42 applications to public cloud in 14 months.',
  facts:[['Your role','Business Analyst in the Cloud Programme'],['Estate','186 VMs, 42 apps, 38 TB data, 1 on-prem data centre'],['Duration','14 months (assess, mobilise, migrate in 4 waves)'],['Budget','£2.4m one-off; target 22% run-cost reduction'],['Method','Cloud Adoption Framework: Strategy → Plan → Ready → Migrate → Govern/Manage']],
  phases:[
{title:'1. Brief & Drivers', html:`
<h3>Background</h3>
<p>Meridian Logistics (1,900 staff, 24 depots) runs its warehouse management, transport planning, finance and HR systems in a single leased data centre. The lease ends in <b>18 months</b>, server hardware is out of support in 2027, and a 9-hour outage last winter halted deliveries.</p>
<h3>Business drivers</h3>
${T(['Driver','Evidence'],[
['Data-centre lease exit','Lease renewal would require 5-year commitment at +35% cost'],
['Resilience','9h outage cost est. £640k; single site, no tested DR'],
['Agility','New customer onboarding needs new environments – takes 6–8 weeks today'],
['Cost','Hardware refresh £1.6m capex due; under-utilised servers (avg CPU 14%)'],
['Skills','Two infrastructure engineers retiring; hard to hire for legacy SAN/VMware skills']])}
<div class="callout"><b>Problem statement</b>The problem of <i>a single, ageing, leased data centre</i> affects <i>all operations, customers and IT</i>, the impact of which is <i>outage risk, a £1.6m refresh bill and slow delivery of new services</i>. A successful solution would <i>migrate workloads to a secure, resilient cloud platform before lease expiry, reducing run cost and enabling self-service environments</i>.</div>
<h3>Objectives</h3>
${T(['ID','Objective','Measure'],[['OBJ-1','Exit the data centre before lease end','100% workloads migrated or retired by month 14'],['OBJ-2','Improve resilience','Tier-1 apps: RTO 2h / RPO 15 min, DR tested twice yearly'],['OBJ-3','Reduce run cost','≥ 22% lower annual infrastructure TCO by year 2'],['OBJ-4','Faster environments','New test environment in &lt; 1 day via infrastructure-as-code'],['OBJ-5','Security &amp; compliance','Maintain ISO 27001; CIS benchmark ≥ 90% compliance']])}`},
{title:'2. Stakeholders', html:`
${T(['Stakeholder','Interest','Strategy'],[
['CFO (Sponsor)','Avoid capex, predictable opex, ROI','Manage closely'],
['CIO','Delivery, risk, operating model','Manage closely – programme owner'],
['Head of Operations','No disruption to depots/peak season','Manage closely; freeze windows'],
['Application owners (12)','Their apps keep working; performance','Consult – per-app assessment'],
['Infrastructure team (9)','Job security, new skills','Involve; training &amp; certification plan'],
['Security &amp; Compliance','Data protection, ISO 27001, access control','Consult closely; design authority'],
['Software vendors (WMS, ERP)','Licensing &amp; support in cloud','Interface; contractual checks'],
['Cloud provider &amp; partner','Delivery partner','Contract / SoW'],
['Customers (retailers)','EDI interfaces, SLAs','Keep informed of cutover windows']])}
<div class="callout warn"><b>Hidden stakeholder</b>Discovery found a forgotten Access database used by Payroll for overtime calculation – owned by nobody in IT. Always ask “What else connects to this?”</div>`},
{title:'3. Discovery & Current State', html:`
<h3>Discovery activities</h3>
<ul><li>Automated discovery tool (agent-less) for 30 days: VMs, CPU/RAM utilisation, network dependencies</li><li>CMDB reconciliation (CMDB listed 151 servers; tool found 186)</li><li>Application owner questionnaires &amp; interviews</li><li>Licence and contract review</li></ul>
<h3>Application inventory (extract)</h3>
${T(['App','Criticality','Users','Tech','Data','Dependencies','Notes'],[
['WMS (warehouse)','Tier 1','900','Windows + SQL Server','4 TB','ERP, EDI, handhelds','Vendor supports cloud; latency-sensitive to depots'],
['Transport Planner','Tier 1','150','Linux + Oracle','1.2 TB','WMS, telematics API','Oracle licensing review needed'],
['ERP (Finance)','Tier 1','220','Windows + SQL','2 TB','WMS, Payroll, Banking','Vendor offers SaaS version'],
['HR &amp; Payroll','Tier 2','1,900','On-prem package','0.4 TB','ERP, Access DB','SaaS replacement planned'],
['Intranet','Tier 3','1,900','SharePoint 2013','0.6 TB','AD','Retire → SharePoint Online'],
['EDI gateway','Tier 1','—','Windows','0.1 TB','Customers, WMS','Fixed IPs whitelisted by 31 customers'],
['File shares','Tier 2','1,900','Windows','18 TB','—','40% not accessed in 3 years']])}
<h3>Dependency insight</h3>
<pre>Handhelds ─> WMS ─┬─> ERP ─> Banking (SFTP)
                  ├─> EDI gateway ─> 31 customers (IP allow-lists!)
                  └─> Transport Planner ─> Telematics API
Payroll ─> Access DB (overtime)  ← undocumented</pre>
<p class="small muted">Apps that talk to each other heavily must move in the same wave (“move groups”) to avoid latency over the WAN.</p>`},
{title:'4. Migration Strategy (7 Rs)', html:`
${T(['Strategy','Meaning','Applied to'],[
['<b>Retire</b>','Switch off – no longer needed','Intranet 2013, 23 unused VMs'],
['<b>Retain</b>','Keep on-prem for now','Depot-local print servers (edge)'],
['<b>Rehost</b> (lift &amp; shift)','Move VMs as-is to IaaS','EDI gateway, Transport Planner app tier'],
['<b>Relocate</b>','Move hypervisor platform wholesale (e.g. VMware in cloud)','Not used'],
['<b>Replatform</b> (lift, tinker &amp; shift)','Minor changes, e.g. managed database','WMS database → managed SQL; file shares → cloud file service'],
['<b>Refactor / Re-architect</b>','Redesign for cloud-native','Customer tracking API → serverless (Release 2)'],
['<b>Repurchase</b>','Move to SaaS','HR &amp; Payroll, ERP → vendor SaaS']])}
<h3>Disposition summary</h3>
${T(['Strategy','Apps','VMs'],[['Retire','6','23'],['Retain','2','8'],['Rehost','18','92'],['Replatform','10','51'],['Repurchase','5','12'],['Refactor','1','0 (new)'],['<b>Total</b>','<b>42</b>','<b>186</b>']])}
<h3>Service model &amp; shared responsibility</h3>
${T(['','On-prem','IaaS','PaaS','SaaS'],[['Applications','You','You','You','Provider'],['Data','You','You','You','You (always!)'],['Runtime / middleware','You','You','Provider','Provider'],['OS','You','You','Provider','Provider'],['Virtualisation, servers, storage, network','You','Provider','Provider','Provider'],['Physical data centre','You','Provider','Provider','Provider']])}`},
{title:'5. Requirements', html:`
<h3>Business &amp; functional requirements</h3>
${T(['ID','Requirement','Pri'],[
['BR-01','All in-scope workloads shall be migrated or retired before lease expiry.','M'],
['BR-02','Migrations of Tier-1 apps shall avoid peak season (1 Nov – 10 Jan) and occur in agreed weekend windows.','M'],
['FR-ENV-01','Development teams shall provision standard test environments via a self-service catalogue using infrastructure-as-code.','S'],
['FR-EDI-02','The EDI gateway shall retain its public IP addresses or customers shall be notified ≥ 60 days before change.','M'],
['FR-FIN-03','Cloud costs shall be tagged by application, environment and cost centre for monthly showback.','M']])}
<h3>Non-functional requirements (landing zone)</h3>
${T(['Category','Requirement'],[
['Availability','Tier 1: 99.95%, multi-zone deployment; Tier 2: 99.9%; Tier 3: 99.5%'],
['DR (RTO / RPO)','Tier 1: 2h / 15 min to secondary region; Tier 2: 8h / 4h; Tier 3: 48h / 24h'],
['Performance','WMS transaction response ≤ 1.5 s at depots (≤ 40 ms network latency)'],
['Security','Central identity (SSO + MFA + least privilege); encryption at rest and in transit; no public IPs except via managed gateway/WAF; centralised logging to SIEM'],
['Compliance','UK region for primary data; ISO 27001 controls mapped; CIS benchmark ≥ 90%'],
['Backup','Daily backups, 35-day retention; monthly for 7 years for finance data; immutable copies'],
['Operability','Monitoring &amp; alerting for all Tier 1/2; runbooks; patching within 14 days for critical'],
['Cost governance','Budgets and alerts per subscription; auto-shutdown of non-prod out of hours']])}
<div class="callout tip"><b>BA tip</b>NFRs are the heart of a cloud project. For each app, agree its tier with the business owner by asking: “What does 1 hour of downtime cost? How much data can you afford to lose?”</div>`},
{title:'6. Business Case & TCO', html:`
<h3>Options</h3>
${T(['Option','Summary','5-yr TCO'],[['A. Renew lease &amp; refresh','Stay on-prem, new hardware, 5-yr lease','£9.8m'],['B. Co-location','Move hardware to third-party DC','£8.9m'],['C. Public cloud (recommended)','Migrate per 7 Rs; landing zone; managed services','£7.6m'],['D. Full SaaS/rebuild','Re-architect everything','£11.2m, too slow']])}
<h3>TCO comparison – annual run (steady state, £k)</h3>
${T(['Cost line','On-prem today','Cloud (yr 2+)'],[['Facilities / lease / power','620','0'],['Hardware depreciation &amp; maintenance','540','0'],['Cloud compute &amp; storage','0','760'],['Software licences','480','390'],['Network &amp; connectivity','160','140'],['Staff &amp; support','720','560'],['Backup &amp; DR','140','90'],['<b>Total</b>','<b>2,660</b>','<b>1,940</b>']])}
<p><b>Annual saving ≈ £720k (27%)</b> vs. one-off migration cost £2.4m (incl. dual running £450k, partner £1.1m, training £120k, contingency 15%). Avoids £1.6m capex. <b>Payback ≈ 3.3 years</b> on migration cost alone (£2.4m ÷ £0.72m); ≈ 1.1 years once the avoided £1.6m hardware refresh is included.</p>
<div class="callout warn"><b>Cost assumptions to validate</b>Right-sizing (servers sized on actual utilisation, not current allocation); reserved instances / savings plans for 1–3 yr commitments; licence portability (bring-your-own-licence); egress charges for EDI and reporting.</div>`},
{title:'7. Migration Plan (Waves)', html:`
${T(['Wave','Month','Scope','Why this order'],[
['0 – Foundation','1–3','Landing zone: identity, network hub, security, logging, policies, cost tags; connectivity to depots (VPN + private link)','Everything depends on it'],
['1 – Pilot','4–5','Intranet retire, 3 Tier-3 apps, dev/test environments','Low risk; build team skills &amp; runbook'],
['2 – Data &amp; Tier 2','6–8','File shares (archive cold data), reporting, HR SaaS','Reduce data volume early; independent apps'],
['3 – Core Tier 1','9–12','WMS + Transport Planner + EDI as one move group; ERP to SaaS','Tightly coupled; needs mature runbook'],
['4 – Close','13–14','Remaining apps, DR tests, decommission DC, data wipe certificates','Lease exit']])}
<h3>Per-application migration runbook (WMS)</h3>
${FLOW(['Pre-checks &amp; freeze','Final DB sync (replication)','Stop app on-prem','Cut DNS / EDI routes','Smoke tests','Business verification (pick, pack, ship)','Go / rollback decision (T+4h)'])}
<p class="small muted">Rollback plan: on-prem kept warm for 14 days; DNS revert in 15 minutes.</p>`},
{title:'8. Testing & Cutover', html:`
<h3>Test approach</h3>
${T(['Test type','Purpose','Example'],[
['Functional regression','App still works','Create delivery, print label, post invoice'],
['Integration','Interfaces work','EDI order from customer flows into WMS'],
['Performance','Meets NFRs','500 handheld scans/min with ≤ 1.5 s response'],
['Security','Controls in place','Pen test, vulnerability scan, access review'],
['DR / failover','RTO/RPO achievable','Fail WMS to secondary region in 1h 40m ✓'],
['Business verification (UAT)','Business can operate','Depot supervisor runs a full shift scenario']])}
<h3>Wave 3 Go/No-Go (extract)</h3>
${T(['Criterion','Status'],[['Performance test passed (1.2 s avg)','✅'],['DR test within RTO','✅'],['31 EDI customers confirmed connectivity test','⚠️ 29/31 – 2 customers use fixed IP; NAT solution agreed'],['Rollback rehearsed','✅'],['Peak-season freeze respected (cutover 18 Oct)','✅'],['Hypercare rota (24×7 for 2 weeks)','✅']])}`},
{title:'9. Run, FinOps & Benefits', html:`
<h3>Operating model changes</h3>
<ul><li>Cloud Centre of Excellence (CCoE): architecture standards, guardrails, reusable templates</li><li>Infrastructure team retrained: 9/9 achieved cloud associate certification</li><li><b>FinOps</b> cycle: <i>Inform</i> (tag &amp; show costs) → <i>Optimise</i> (right-size, reserve, schedule) → <i>Operate</i> (budgets, accountability)</li></ul>
<h3>Benefits – 12 months after DC exit</h3>
${T(['KPI','Target','Actual','RAG'],[['Data centre exited before lease end','Month 14','Month 13','🟢'],['Annual run cost','≤ £2.07m (−22%)','£1.98m (−26%)','🟢'],['Tier-1 availability','99.95%','99.97%','🟢'],['DR tested','2×/yr','2×','🟢'],['Test environment lead time','&lt; 1 day','2 hours','🟢'],['CIS compliance','≥ 90%','87%','🟠']])}
<div class="callout tip"><b>Lessons learned</b>1) Discovery tooling found 35 servers missing from the CMDB – never trust inventory alone. 2) Cold data archiving cut storage 40%. 3) Non-prod auto-shutdown alone saved £96k/yr. 4) Customer IP allow-lists needed 60+ days’ notice – engage external parties early.</div>`}
  ],
  exercises:[
{q:'Choose a 7R strategy for: (a) a 15-year-old custom VB6 app used by 4 people for an annual report; (b) an on-prem email server; (c) a stable .NET web app with SQL Server.', a:'(a) Retire (or replace with a spreadsheet/BI report) – very low value, high risk. (b) Repurchase – move to SaaS email. (c) Rehost first, or Replatform the database to a managed SQL service for lower operational effort.'},
{q:'An app owner says “it must be available 100% of the time.” How do you elicit a realistic RTO/RPO?', a:'Ask for the business impact per hour of downtime and per hour of data lost; identify workarounds (manual processes); show the cost of each availability tier; agree a tier with the owner and sponsor; document as NFR and test via DR exercise.'},
{q:'Write two measurable NFRs for the WMS in cloud.', a:'1) WMS scan transactions shall complete in ≤ 1.5 s for 95% of requests at 500 scans/min from any depot. 2) WMS shall be recoverable in the secondary region within 2 hours with ≤ 15 minutes of data loss, verified by DR test twice a year.'},
{q:'Using the TCO table, what is the annual saving and % reduction?', a:'£2,660k − £1,940k = £720k; 720 ÷ 2,660 = <b>27%</b> reduction (exceeds 22% target).'},
{q:'Why must the WMS, Transport Planner and EDI gateway move in the same wave?', a:'They are tightly coupled with high-volume, latency-sensitive integrations. Splitting them would route traffic over the WAN between cloud and on-prem, degrading performance and adding complex temporary connectivity and risk.'}
  ]
});

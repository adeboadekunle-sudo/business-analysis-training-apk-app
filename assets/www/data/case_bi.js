CASES.push({
  id:'bi', icon:'📊', color:'#047857', title:'Data & BI Analytics Platform',
  domain:'Retail', level:'Advanced',
  org:'Greenfield Home & Garden (fictional retailer)',
  tagline:'Create a single source of truth for sales, stock and customer KPIs, replacing 60+ manual Excel reports.',
  facts:[['Your role','Data / BI Business Analyst'],['Business','86 stores + online; £410m revenue; 4,200 staff'],['Sources','POS, e-commerce, ERP, WMS, loyalty CRM, HR rota'],['Duration','9 months (MVP dashboards in month 4)'],['Budget','£780k build + £160k/yr platform'],['Key techniques','KPI definition, dimensional modelling, data quality, report rationalisation']],
  phases:[
{title:'1. Problem & Objectives', html:`
<h3>Background</h3>
<p>Every Monday, 14 analysts spend <b>2 days</b> building the weekly trading pack from 6 systems in Excel. Store managers receive 60+ different reports, and numbers rarely agree: “sales” means gross, net of returns, or ex-VAT depending on who built the report. The board recently made a decision on a regional promotion using figures that later turned out to be 8% wrong.</p>
<div class="callout"><b>Problem statement</b>The problem of <i>inconsistent, manually produced reporting</i> affects <i>the board, buyers, store and online managers</i>, the impact of which is <i>~1,450 analyst hours per month, slow decisions and costly errors</i>. A successful solution would <i>deliver governed, automated KPIs from a single source of truth, refreshed daily</i>.</div>
<h3>Objectives</h3>
${T(['ID','Objective','Measure'],[['OBJ-1','One version of the truth','100% of board KPIs from certified datasets with agreed definitions'],['OBJ-2','Timely data','Daily refresh by 07:00; weekly pack automated'],['OBJ-3','Reduce manual effort','Analyst reporting hours −70%; free time for insight'],['OBJ-4','Better decisions','Stock availability +2 pts; markdown spend −10% (year 1)'],['OBJ-5','Self-service','150 managers using dashboards weekly']])}`},
{title:'2. Stakeholders & Decisions', html:`
${T(['Stakeholder','Key decisions they make','Info need'],[
['CEO &amp; Board','Strategy, investment','Weekly trading vs budget and last year; margin; online share'],
['Commercial Director &amp; Buyers','Ranging, pricing, promotions, markdown','Sales, margin, sell-through by product, promo uplift'],
['Supply Chain','Replenishment, allocation','Stock cover, availability, stock-outs by store/SKU'],
['Retail Ops (regional &amp; store managers)','Staffing, store actions','Sales vs target, footfall, conversion, labour cost %'],
['Online Director','Digital marketing, UX','Sessions, conversion, basket, fulfilment SLA'],
['Finance','Reporting, forecasting','Reconciled sales, margin, shrinkage'],
['Data Protection Officer','Privacy','Customer data minimised and pseudonymised']])}
<div class="callout tip"><b>Start from decisions, not data</b>The BA asked each stakeholder: “What decisions do you make every week? What would you do differently if you knew X?” Each answer became a candidate KPI with a named decision owner.</div>`},
{title:'3. Report Rationalisation', html:`
<h3>Current report inventory</h3>
<p>The BA catalogued <b>64 recurring reports</b>: owner, audience, frequency, source, effort, and whether anyone uses them (checked by asking recipients and looking at file access logs).</p>
${T(['Outcome','Reports','Action'],[['Retire (unused or duplicated)','23','Switch off after notifying recipients'],['Merge into a core dashboard','29','Replaced by 6 dashboards with filters'],['Rebuild as a governed report','8','Finance statutory and regulatory reports'],['Keep as ad hoc analysis','4','Analysts use self-service datasets']])}
<p>Result: 64 reports → <b>6 core dashboards + 8 governed reports</b>.</p>
<h3>The “sales” problem</h3>
${T(['Report','Definition used'],[['Weekly trading pack','Gross sales incl. VAT'],['Store league table','Net sales ex VAT, after returns'],['Online dashboard','Order value at checkout (before cancellations)'],['Finance P&amp;L','Net sales ex VAT, recognised at dispatch']])}
<p>Four definitions of one word. The fix was a <b>business glossary</b> with owned, certified definitions.</p>`},
{title:'4. KPI Definitions', html:`
<h3>KPI specification (extract)</h3>
${T(['KPI','Definition / formula','Grain','Owner'],[
['Net Sales','Sales value ex VAT − returns ex VAT; store sales at till time, online at dispatch','Day × store/channel × product','Finance Director'],
['Like-for-like (LFL) sales %','(Net sales this year − last year) ÷ last year, stores open ≥ 13 months in both periods','Week × store','Finance Director'],
['Gross margin %','(Net sales − cost of goods sold) ÷ net sales','Day × product','Commercial Director'],
['Availability %','SKU-store combos with stock &gt; 0 at 08:00 ÷ ranged SKU-store combos','Day × store × SKU','Supply Chain Director'],
['Sell-through %','Units sold ÷ (opening stock + units received) in the period','Season × product','Commercial Director'],
['Store conversion %','Transactions ÷ footfall','Hour × store','Retail Ops Director'],
['Labour cost % of sales','Rota wage cost ÷ net sales','Week × store','Retail Ops Director']])}
<h3>KPI card template</h3>
<pre>Name:  Availability %
Why:   Lost sales when shelves are empty
Formula, inclusions & exclusions: excludes discontinued & seasonal-out SKUs
Source: WMS store stock snapshot 08:00; ERP range table
Refresh: daily 07:00 · Target: 97% · Amber < 95% · Red < 93%
Visual: trend line + store heatmap; drill to SKU list
Decision: Supply chain prioritises replenishment for red stores</pre>`},
{title:'5. Data Model & Architecture', html:`
<h3>Target architecture</h3>
${FLOW(['Sources (POS, e-com, ERP, WMS, CRM, HR)','Ingest (daily + hourly)','Raw / bronze','Cleansed / silver','Business model / gold (star schemas)','Semantic layer &amp; certified datasets','Dashboards &amp; self-service'])}
<h3>Star schema: Sales</h3>
<pre>               DIM_DATE (day, week, retail period, LY-equivalent day)
                    │
DIM_STORE ──── FACT_SALES_LINE ──── DIM_PRODUCT (SKU → subcategory → category → dept)
(store, region,     │   measures: qty, net_sales, vat, cost, discount
 open date, LFL flag)│
               DIM_CHANNEL (store, web, click&collect)    DIM_CUSTOMER (pseudonymised loyalty id)</pre>
<ul><li><b>Facts</b> = measurable events (sales lines, stock snapshots, footfall counts)</li><li><b>Dimensions</b> = context for slicing (date, store, product)</li><li><b>Grain</b> must be stated for every fact: “one row per sales line per transaction”</li><li><b>Slowly changing dimensions</b>: when a store moves region, do historical sales move too? (Type 1 overwrite vs Type 2 keep history.) This is a business decision the BA must get answered.</li></ul>`},
{title:'6. Data Quality', html:`
<h3>Profiling findings</h3>
${T(['Issue','Scale','Impact','Resolution'],[
['Products with no category','3.2% of SKUs (1,900)','Sales in “Unknown” bucket','Buyers fix in ERP; DQ rule blocks new SKUs without category'],
['Returns not linked to original sale','41% of returns','Margin per product wrong','POS change to scan receipt; else allocate by SKU'],
['Duplicate loyalty customers','~8%','Inflated customer counts','Match rules (email + postcode + name)'],
['Store open dates missing','11 stores','LFL flag wrong','Property team supplies dates'],
['Online timestamps in UTC; stores local','All online orders','Day-boundary errors in BST','Convert to UK local time in silver layer']])}
<h3>Data quality rules &amp; monitoring</h3>
<p>Each certified dataset has automated tests (row counts vs source, nulls in key fields, referential integrity, reconciliation to the finance ledger within 0.5%). Failures alert the data steward, and the dashboard shows a “data freshness / quality” banner.</p>`},
{title:'7. Dashboard Requirements & Design', html:`
<h3>Weekly Trading dashboard (board)</h3>
${T(['Element','Requirement'],[
['Headline tiles','Net sales, LFL %, gross margin %, online share. Each vs last year and budget, with RAG'],
['Trend','13-week net sales vs LY vs budget (line)'],
['Breakdown','Sales and margin by department (bar, sorted by variance)'],
['Regions','Map / table of regions with LFL % and availability'],
['Drill-through','Department → category → top/bottom 20 SKUs'],
['Filters','Week, channel, region'],
['Footer','Data refreshed at; definitions link; certified badge']])}
<h3>Design principles</h3>
<ul><li>Answer the decision question in 5 seconds; put the most important number top-left</li><li>Always show comparison context (vs LY, vs budget, vs target)</li><li>Use colour sparingly: grey by default, colour only for exceptions</li><li>Consistent definitions and number formats; tooltips with KPI definitions</li><li>Mobile view for store managers: 3 tiles + “today vs target”</li></ul>
<p>Prototypes were tested with 3 board members and 8 store managers before build.</p>`},
{title:'8. Testing, Governance & Rollout', html:`
<h3>Testing</h3>
${T(['Test','Example'],[['Reconciliation','Weekly net sales = finance ledger ±0.5% for 13 historic weeks'],['KPI logic','LFL excludes stores opened &lt; 13 months (test with 3 new stores)'],['Row-level security','Regional manager sees only own region; store manager only own store'],['Performance','Dashboard loads in ≤ 4 s'],['UAT','Analysts rebuild last 4 weekly packs from the platform; numbers agreed']])}
<h3>Data governance</h3>
<ul><li>Data owners per domain (sales = Finance, product = Commercial, stock = Supply Chain)</li><li>Monthly data governance forum: definition changes, DQ issues, new data requests</li><li>Certified vs sandbox datasets: only certified ones feed board KPIs</li><li>Privacy: loyalty data pseudonymised; access to personal data only for approved CRM analysts</li></ul>
<h3>Rollout</h3>
<p>Board pack in parallel for 4 weeks, then Excel pack retired. Store managers trained in 30-minute virtual sessions; “dashboard of the week” tips; usage analytics monitored.</p>`},
{title:'9. Value Delivered', html:`
${T(['Measure','Baseline','Target','After 9 months','RAG'],[['Analyst hours on reporting / month','1,450','435','390','🟢'],['Board KPIs from certified data','0%','100%','100%','🟢'],['Weekly active dashboard users','—','150','212','🟢'],['Availability','93.1%','95.1%','95.6%','🟢'],['Markdown spend','£18.2m','−10%','−6%','🟠']])}
<h3>Example insight that paid back the project</h3>
<p>The availability heatmap showed 14 stores with chronic gaps in garden furniture during peak weeks. Root cause: allocation rules based on last year’s sales, which had been suppressed by last year’s stock-outs. Fixing the allocation rules added an estimated <b>£1.3m</b> in sales in one season.</p>
<div class="callout tip"><b>Lessons</b>1) Agreeing definitions was harder and more valuable than the technology. 2) Retiring reports needs active sponsorship. 3) Show data quality openly; it builds trust.</div>`}
  ],
  exercises:[
{q:'Write a full KPI definition for “Online conversion rate”.', a:'Name: Online conversion %. Formula: orders placed ÷ sessions × 100. Inclusions: all web and app sessions; orders net of fraud-cancelled. Exclusions: bot traffic, internal IPs. Grain: day × device × channel. Source: web analytics + order system. Refresh: daily. Owner: Online Director. Target 2.8%, amber &lt; 2.5%. Visual: trend by device with marketing channel drill-down.'},
{q:'A store changes region in July. Should last year’s sales for that store show under the old or new region? How do you decide?', a:'It is a business decision about slowly changing dimensions. For regional performance management, managers usually want like-for-like comparisons, so restate history under the new region (Type 1). For historical accountability, keep the old region (Type 2). Present both options, impacts and examples to the data owner (Retail Ops) and record the decision.'},
{q:'Why define the “grain” of a fact table, and what is the grain of FACT_SALES_LINE?', a:'Grain defines what one row represents. It prevents double-counting and determines which questions can be answered. FACT_SALES_LINE: one row per product line per sales transaction (or per order line for online).'},
{q:'List three automated data-quality checks for the sales dataset.', a:'Daily row count within ±10% of the same weekday average; no null product or store keys; total net sales reconciles to the finance ledger within 0.5%; no future-dated transactions; every SKU exists in DIM_PRODUCT.'},
{q:'How would you decide which of the 64 reports to retire?', a:'Inventory each report (owner, audience, purpose, decision supported, frequency, effort). Check actual usage (access logs, ask recipients). Map to KPIs and dashboards. Retire unused or duplicated reports after notice ("scream test" with the ability to restore). Get the sponsor to endorse the retirement list.'}
  ]
});

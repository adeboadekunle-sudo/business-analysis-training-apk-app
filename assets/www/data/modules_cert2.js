// Certification-aligned modules (part 2): IIBA BABOK, PMI, solution design, benefits & acceptance, professional practice.
// Original material aligned to published syllabi; not reproduced from, or endorsed by, IIBA or PMI.
const TECHS = [
['Acceptance and Evaluation Criteria','Define the measures a solution must meet to be acceptable','m11'],['Backlog Management','Record, order and track work items','m8'],
['Balanced Scorecard','Measure performance across four perspectives','m22'],['Benchmarking and Market Analysis','Compare with peers and market to find options','m4'],
['Brainstorming','Generate many ideas quickly','m4'],['Business Capability Analysis','Assess what the business does and how well','m2'],
['Business Cases','Justify a change with costs, benefits and risks','m9'],['Business Model Canvas','Describe how the organisation creates and captures value','m2'],
['Business Rules Analysis','Define and manage rules that govern behaviour','m5'],['Collaborative Games','Structured games to encourage shared understanding','m4'],
['Concept Modelling','Define business terms and their relationships','m7'],['Data Dictionary','Define data elements consistently','m7'],
['Data Flow Diagrams','Show how information moves through processes','m7'],['Data Mining','Find patterns in large data sets','m13'],
['Data Modelling','Describe entities, attributes and relationships','m7'],['Decision Analysis','Compare options against criteria and uncertainty','m18'],
['Decision Modelling','Model how repeatable decisions are made (e.g. decision tables)','m5'],['Document Analysis','Elicit information from existing documents','m4'],
['Estimation','Forecast cost, effort or duration','m9'],['Financial Analysis','Assess financial value (NPV, ROI, payback)','m9'],
['Focus Groups','Moderated group discussion to gather opinions','m4'],['Functional Decomposition','Break complex things into smaller parts','m7'],
['Glossary','Define key terms for shared understanding','m1'],['Interface Analysis','Identify and define interfaces between systems and people','m19'],
['Interviews','Structured conversations with individuals','m4'],['Item Tracking','Track issues, actions and defects to resolution','m10'],
['Lessons Learned','Review what worked and what to improve','m11'],['Metrics and KPIs','Measure performance against goals','m13'],
['Mind Mapping','Organise ideas around a central topic','m22'],['Non-Functional Requirements Analysis','Define quality attributes and constraints','m5'],
['Observation','Watch people perform work','m4'],['Organisational Modelling','Describe structures, roles and reporting lines','m3'],
['Prioritisation','Rank requirements and work by value and urgency','m5'],['Process Analysis','Assess processes for efficiency and improvement','m6'],
['Process Modelling','Visualise process flows (e.g. BPMN)','m6'],['Prototyping','Build early models of the solution to explore needs','m17'],
['Reviews','Evaluate work products (walkthroughs, inspections)','m5'],['Risk Analysis and Management','Identify, assess and respond to risks','m18'],
['Roles and Permissions Matrix','Define who can do what in a solution','m7'],['Root Cause Analysis','Find underlying causes (5 Whys, fishbone)','m2'],
['Scope Modelling','Define boundaries (context diagrams, in/out lists)','m7'],['Sequence Diagrams','Show interactions between objects or systems over time','m7'],
['Stakeholder List, Map, or Personas','Identify and analyse stakeholders','m3'],['State Modelling','Show the life cycle states of an entity','m7'],
['Survey or Questionnaire','Collect information from many people','m4'],['SWOT Analysis','Assess strengths, weaknesses, opportunities and threats','m2'],
['Use Cases and Scenarios','Describe actor–system interactions to achieve goals','m7'],['User Stories','Short statements of value from a user’s perspective','m8'],
['Vendor Assessment','Assess suppliers’ ability to meet needs','m12'],['Workshops','Focused, facilitated sessions to reach outcomes','m4']];
window.BABOK_TECHS = TECHS;
const techTable = (from, to) => T(['#','Technique','Use it to…','Learn it in'], TECHS.slice(from, to).map((t, i) => {
  const m = MODULES.find(x => x.id === t[2]);
  return [from + i + 1, '<b>' + t[0] + '</b>', t[1], m ? m.title : ''];
}));

MODULES.push({
  id:'m24', icon:'📘', title:'IIBA BABOK® Guide in Depth', level:'Advanced', mins:70,
  summary:'BABOK v3 structure: 6 knowledge areas and 30 tasks, the 50 techniques, underlying competencies, five perspectives, the Agile Extension and IIBA specialist certifications.',
  lessons:[
{title:'Knowledge areas and the 30 tasks', html:`
<p>BABOK v3 organises business analysis into <b>6 knowledge areas</b> containing <b>30 tasks</b>. Each task describes its purpose, inputs, elements, guidelines and tools, techniques, stakeholders and outputs.</p>
${T(['Knowledge area','Tasks'],[
['Business Analysis Planning and Monitoring','Plan BA Approach · Plan Stakeholder Engagement · Plan BA Governance · Plan BA Information Management · Identify BA Performance Improvements'],
['Elicitation and Collaboration','Prepare for Elicitation · Conduct Elicitation · Confirm Elicitation Results · Communicate BA Information · Manage Stakeholder Collaboration'],
['Requirements Life Cycle Management','Trace Requirements · Maintain Requirements · Prioritise Requirements · Assess Requirements Changes · Approve Requirements'],
['Strategy Analysis','Analyse Current State · Define Future State · Assess Risks · Define Change Strategy'],
['Requirements Analysis and Design Definition (RADD)','Specify and Model Requirements · Verify Requirements · Validate Requirements · Define Requirements Architecture · Define Design Options · Analyse Potential Value and Recommend Solution'],
['Solution Evaluation','Measure Solution Performance · Analyse Performance Measures · Assess Solution Limitations · Assess Enterprise Limitations · Recommend Actions to Increase Solution Value']])}
<p>RADD has the most tasks (6) and carries the heaviest weighting in the CCBA and CBAP exams.</p>
<h4>Requirements classification schema</h4>
<p><b>Business</b> requirements (goals, objectives, outcomes) · <b>Stakeholder</b> requirements (needs of groups) · <b>Solution</b> requirements: <i>functional</i> and <i>non-functional</i> · <b>Transition</b> requirements (temporary capabilities to move to the future state).</p>
<h4>Requirements vs designs</h4>
<p>A <b>requirement</b> is a usable representation of a need; a <b>design</b> is a usable representation of a solution. BABOK treats both as BA work products, and they are refined together.</p>
<div class="callout"><b>Also from IIBA</b>IIBA publishes <i>The Business Analysis Standard</i>, a concise companion to the BABOK Guide that sets out core concepts and practices in a more approachable form. It is a good first read for ECBA candidates.</div>`},
{title:'The 50 BABOK techniques (1–25)', html:`<p>BABOK lists 50 techniques that can be used across tasks. Know what each is for. Exam questions often ask which technique best fits a scenario.</p>${techTable(0,25)}`},
{title:'The 50 BABOK techniques (26–50)', html:`${techTable(25,50)}<div class="callout tip"><b>Exam tip</b>Look for the purpose in the question stem. For example, “understand who can do what” points to a roles and permissions matrix, and “life cycle of an order” points to state modelling.</div>`},
{title:'Underlying competencies and stakeholder roles', html:`
<h4>Six categories of underlying competencies</h4>
${T(['Category','Includes'],[
['Analytical thinking and problem solving','Creative thinking, decision making, learning, problem solving, systems thinking, conceptual thinking, visual thinking'],
['Behavioural characteristics','Ethics, personal accountability, trustworthiness, organisation and time management, adaptability'],
['Business knowledge','Business acumen, industry knowledge, organisation knowledge, solution knowledge, methodology knowledge'],
['Communication skills','Verbal, non-verbal, written communication, listening'],
['Interaction skills','Facilitation, leadership and influencing, teamwork, negotiation and conflict resolution, teaching'],
['Tools and technology','Office productivity tools, BA tools and technology, communication tools']])}
<p>The app’s <b>Skills</b> section turns these into practical skill guides with self-assessment.</p>
<h4>Generic stakeholder roles in BABOK</h4>
<p>Business analyst · Customer · Domain subject matter expert · End user · Implementation subject matter expert · Operational support · Project manager · Regulator · Sponsor · Supplier · Tester.</p>`},
{title:'The five BABOK perspectives', html:`
${T(['Perspective','Focus','What changes for the BA'],[
['Agile','Iterative delivery, continuous feedback','Just-in-time analysis, backlog refinement, collaboration'],
['Business Intelligence','Data-driven decision making','Decision requirements, data sources, data quality, analytics outputs'],
['Information Technology','Developing or changing IT systems','Solution requirements, interfaces, NFRs, transition to operations'],
['Business Architecture','Enterprise structure: capabilities, value streams, information','Capability maps, value streams, organisation and information models'],
['Business Process Management','Managing and improving processes end to end','Process discovery, modelling, analysis, monitoring and continuous improvement']])}
<p>Each perspective changes which tasks and techniques matter most, but the core concepts (BACCM) and knowledge areas still apply.</p>`},
{title:'Agile Extension and the AAC', html:`
<p>The <b>Agile Extension to the BABOK Guide</b> underpins IIBA’s Agile Analysis Certification (AAC). It describes agile analysis at three planning <b>horizons</b>:</p>
${T(['Horizon','Focus','Examples'],[['Strategy','Direction of the organisation and portfolio','Business goals, portfolio decisions, funding'],['Initiative','Delivering a product or major capability','Product vision, roadmap, MVP definition'],['Delivery','Building and testing increments','Backlog refinement, stories, acceptance criteria, reviews']])}
<h4>Seven principles of agile analysis</h4>
<ol><li>See the whole</li><li>Think as a customer</li><li>Analyse to determine what is valuable</li><li>Get real using examples</li><li>Understand what is doable</li><li>Stimulate collaboration and continuous improvement</li><li>Avoid waste</li></ol>
<p>Agile techniques highlighted include backlog refinement, behaviour-driven development, impact mapping, story mapping, personas, planning workshops, purpose alignment model, real options, relative estimation and value stream mapping.</p>`},
{title:'IIBA specialist areas: data, cybersecurity and product ownership', html:`
<h4>Business data analytics (CBDA)</h4>
<p>The analytics work cycle covers six domains: <b>identify research questions</b> · <b>source data</b> · <b>analyse data</b> · <b>interpret and report results</b> · <b>use results to influence business decision-making</b> · <b>guide organisation-level strategy for business analytics</b>.</p>
<h4>Cybersecurity analysis (CCA, with IEEE)</h4>
<ul><li>Security objectives: <b>confidentiality, integrity, availability</b> (the CIA triad)</li><li>Identify assets, threats, vulnerabilities and risks; agree risk appetite</li><li>Define security requirements and controls (preventive, detective, corrective)</li><li>Identity and access management, data classification, incident response, business continuity</li><li>The BA translates security needs into requirements, and business impact into risk language</li></ul>
<h4>Product ownership analysis (CPOA)</h4>
<p>Combines BA and product ownership: define the product vision, understand customers, deliver value iteratively, make product decisions with evidence, and measure outcomes.</p>`}
  ]
});

MODULES.push({
  id:'m25', icon:'🟠', title:'PMI Business Analysis Practices', level:'Advanced', mins:55,
  summary:'Business analysis as described by PMI: needs assessment and situation statements, BA planning, PMI analysis techniques, traceability and monitoring, and solution evaluation.',
  lessons:[
{title:'Business analysis in the PMI world', html:`
<p>PMI describes business analysis in <i>The PMI Guide to Business Analysis</i> and the practice guide <i>Business Analysis for Practitioners</i>. Its knowledge areas are:</p>
${T(['Knowledge area','Focus'],[['Needs Assessment','Why the change is needed: problem, opportunity, goals and value'],['Stakeholder Engagement','Identify stakeholders, plan BA work and communication'],['Elicitation','Plan, prepare, conduct and confirm elicitation'],['Analysis','Model, specify, verify, validate and prioritise requirements'],['Traceability and Monitoring','Trace requirements and manage changes'],['Solution Evaluation','Assess whether the solution delivers the expected value']])}
<h4>PMI-PBA exam domains</h4>
${T(['Domain','Approx. weighting'],[['Needs Assessment','18%'],['Planning','22%'],['Analysis','35%'],['Traceability and Monitoring','15%'],['Evaluation','10%']])}
<h4>Product scope vs project scope</h4>
<p><b>Product scope</b> is the features and functions of the solution; the BA leads this. <b>Project scope</b> is the work required to deliver it; the project manager leads this. They work as partners. The BA owns the requirements, and the PM owns the plan to deliver them.</p>
<p>Business analysis also happens at <b>portfolio</b> level (choosing the right initiatives) and <b>programme</b> level (coordinating related projects for benefits).</p>`},
{title:'Needs assessment and the situation statement', html:`
<p>PMI starts every initiative with a clear understanding of the need.</p>
<h4>Situation statement</h4>
<div class="callout"><b>Template</b>Problem (or opportunity) of <i>a</i> has the effect of <i>b</i> with the impact of <i>c</i>.</div>
<p>Example: <i>The problem of patients being unable to change appointments outside office hours has the effect of 8.9% of appointments being missed, with the impact of about £5.1m of wasted clinical capacity each year.</i></p>
<h4>Needs assessment steps</h4>
<ol><li>Identify the problem or opportunity and write the situation statement</li><li>Assess the current state (root cause analysis, process analysis, capability analysis)</li><li>Determine the future state and goals and objectives (SMART)</li><li>Identify the capability gap</li><li>Recommend an action (options analysis, feasibility)</li><li>Assemble the business case and get a decision</li></ol>
<h4>Purpose alignment model</h4>
${T(['Quadrant','Mission-critical?','Market-differentiating?','Strategy'],[['Differentiating','Yes','Yes','Invest and excel'],['Parity','Yes','No','Achieve parity; simplify, don’t gold-plate'],['Partner','No','Yes','Partner with others'],['Who cares?','No','No','Minimise or eliminate effort']])}
<p>Use it to decide where to invest, for example customise a differentiating capability but use a standard package for parity processes such as payroll.</p>`},
{title:'Planning BA work the PMI way', html:`
<h4>Business analysis plan vs requirements management plan</h4>
${T(['Plan','Contents'],[
['Business analysis plan','BA approach (predictive or adaptive), deliverables, activities, roles, estimates, stakeholder engagement, elicitation and analysis approach, communication'],
['Requirements management plan','How requirements will be traced, prioritised, approved, baselined and changed; tools; configuration management; change control board']])}
<h4>Planning considerations</h4>
<ul><li>Delivery life cycle: predictive, iterative, incremental or adaptive</li><li>Organisational standards and governance</li><li>Stakeholder availability and location</li><li>Level of formality required (regulation, contracts)</li><li>Tools for requirements management</li></ul>
<h4>Stakeholder analysis tools used by PMI</h4>
<p>Stakeholder register · RACI · onion diagram · personas · job analysis · power/interest and salience models (power, legitimacy, urgency).</p>`},
{title:'PMI analysis techniques to know', html:`
${T(['Technique','What it is','Use it to…'],[
['Ecosystem map','Shows systems, their relationships and data flows across the wider environment','Understand the system landscape'],
['Feature injection','Identify the value, inject the features that deliver it, spot examples','Work backwards from value'],
['Real options','Delay decisions until the last responsible moment while keeping options open','Reduce risk under uncertainty'],
['Delphi technique','Anonymous rounds of expert estimates until they converge','Estimate or forecast without groupthink'],
['Interrelationship diagram','Arrows show cause-and-effect between issues; most outgoing arrows = key driver','Find root drivers'],
['Kano model','Basic, performance and delighter features','Prioritise by customer satisfaction'],
['Force field analysis','Forces for and against a change','Plan change and adoption'],
['Story slicing','Split large stories into thin, valuable slices','Deliver value incrementally'],
['Weighted ranking','Score options against weighted criteria','Prioritise objectively'],
['Value stream mapping','Map flow and waiting time from request to delivery','Find waste']])}`},
{title:'Traceability, monitoring and solution evaluation', html:`
<h4>Traceability relationships</h4>
${T(['Relationship','Example'],[['Derive','A solution requirement derived from a business requirement'],['Depend','One requirement depends on another'],['Satisfy','A design element satisfies a requirement'],['Validate','A test case validates a requirement'],['Implement','A component implements a requirement']])}
<h4>Change control</h4>
<p>Requirements are baselined and changes go through impact analysis to a change control board (or the Product Owner in adaptive approaches). Keep the traceability matrix or backlog up to date.</p>
<h4>Solution evaluation (PMI Evaluation domain)</h4>
<ul><li>Compare actual results with expected results and acceptance criteria</li><li>Analyse and report gaps (defects, unmet requirements, performance)</li><li>Recommend a <b>go/no-go</b> or release decision with evidence</li><li>Evaluate long-term performance and value after release</li></ul>`}
  ]
});

MODULES.push({
  id:'m26', icon:'🧪', title:'Solution Design and Options', level:'Intermediate', mins:40,
  summary:'Move from requirements to solution: design options, feasibility, prototypes and user journeys, and decision records.',
  lessons:[
{title:'From requirements to design options', html:`
<p>BABOK describes this as <i>Define Requirements Architecture</i>, <i>Define Design Options</i> and <i>Analyse Potential Value and Recommend Solution</i>.</p>
<h4>Building design options</h4>
<ul><li>Identify <b>improvement opportunities</b>: automate, simplify, access information, reduce complexity, increase consistency</li><li>Identify <b>solution components</b> across people, process, information and technology (POPIT)</li><li>Consider <b>approaches</b>: create (build), purchase (buy, SaaS), or a combination</li><li>Allocate requirements to components and releases</li></ul>
${T(['Option','Components','Pros','Cons'],[
['A. Configure SaaS CRM','SaaS licence, configuration, process redesign, training','Fast; proven; vendor upgrades','Must adapt process to product'],
['B. Extend existing ERP','ERP module, custom screens','One system','Poor fit for sales; heavy customisation'],
['C. Build bespoke','Custom application, hosting, support team','Exact fit','Cost, time, key-person risk']])}`},
{title:'Feasibility assessment', html:`
<p>Assess each option’s feasibility before recommending one. A common checklist is <b>TELOS</b>:</p>
${T(['Dimension','Question','Example evidence'],[['Technical','Can it be built and supported with available technology and skills?','Vendor demo against scripted scenarios; architecture review'],['Economic','Do benefits outweigh costs? Is it affordable?','NPV, payback, TCO'],['Legal','Does it comply with law and contracts?','GDPR DPA, data residency, licence terms'],['Operational','Will people and processes work with it?','Usability tests, change impact, support model'],['Scheduling','Can it be delivered in the time available?','Delivery plan, dependencies, resource availability']])}
<p>BCS also groups feasibility as <b>business, technical and financial</b> feasibility. Record evidence for each option and show any “show-stopper” that rules an option out.</p>`},
{title:'Prototypes and user journeys in design', html:`
${T(['Prototype type','Use'],[['Throwaway (exploratory)','Explore ideas quickly; discarded afterwards'],['Evolutionary','Refined into the real product'],['Low fidelity','Sketches and paper; early concepts'],['High fidelity','Clickable, realistic; usability testing and sign-off'],['Proof of concept','Test technical feasibility of one risky part']])}
<h4>Designing from the user journey</h4>
<ol><li>Start from the TO-BE journey or process and the moments that matter</li><li>Sketch screens or steps for each journey stage</li><li>Annotate with requirement IDs and business rules</li><li>Walk through the prototype with real users using scenarios</li><li>Record feedback as new or changed requirements</li><li>Iterate until the critical journeys work</li></ol>
<div class="callout warn"><b>Manage expectations</b>Tell stakeholders what the prototype is and is not, so a realistic mock-up isn’t mistaken for a nearly finished system.</div>`},
{title:'Decision records and design governance', html:`
<p>Design decisions are often questioned months later. A short <b>decision record</b> keeps the reasoning visible.</p>
${T(['Field','Example'],[['ID and date','DR-007 · 14 March'],['Context','Quotes must include live prices; ERP holds the price book'],['Options considered','A: copy price book nightly · B: real-time API lookup · C: manage prices in CRM'],['Decision','B: real-time API lookup'],['Rationale','Prices change daily; avoids stale quotes; API available'],['Consequences','Dependency on ERP availability; fallback to cached prices if ERP is down'],['Requirements affected','FR-OPP-004, NFR-PRF-01'],['Decided by','Design Authority (CFO, architect, lead BA)']])}
<p>Link decision records to requirements and models, and review them at a design authority or architecture board.</p>`}
  ]
});

MODULES.push({
  id:'m27', icon:'📈', title:'Benefits, Acceptance and Commercial Awareness', level:'Intermediate', mins:45,
  summary:'Benefits management from identification to realisation, business acceptance, and the commercial and financial basics every BA needs.',
  lessons:[
{title:'The benefits management life cycle', html:`
${FLOW(['Identify benefits','Plan benefits (owners, measures, baselines)','Track during delivery','Realise after go-live','Review and evaluate'])}
<h4>Classifying benefits</h4>
${T(['Type','Example'],[['Financial: cashable','Licence cost no longer paid; reduced overtime'],['Financial: non-cashable','Staff time released and redeployed'],['Quantifiable non-financial','Customer satisfaction up 0.5; response time from 72 to 4 hours'],['Qualitative','Better morale; improved reputation'],['Dis-benefit','Reps spend 5 more minutes a day logging calls']])}
<h4>Benefits register entry</h4>
<p>Benefit · description · type · measure · baseline · target · timescale · <b>benefit owner</b> (a business manager, not the project) · dependencies (business changes needed) · status.</p>
<div class="callout"><b>Key idea</b>Technology enables benefits, but business change realises them. Every benefit needs an owner who will change how work is done.</div>`},
{title:'Planning and measuring benefits realisation', html:`
${T(['Benefit','Measure','Baseline','Target','When','Owner','Data source'],[['Faster lead response','Avg hours to first contact','72','4','Monthly from M+1','Sales Director','CRM report'],['Higher conversion','Lead to opportunity %','11%','15%','Quarterly','Sales Director','CRM'],['Reporting time saved','Manager hours per month','120','10','M+3','Sales Ops','Timesheet sample']])}
<ul><li>Capture the <b>baseline before</b> the change goes live</li><li>Use the same measurement method before and after</li><li>Allow for ramp-up: benefits rarely arrive on day one</li><li>Report realisation against the business case and explain variances</li><li>Hold a post-implementation review 3–6 months after go-live</li></ul>`},
{title:'Business acceptance', html:`
<p>Business acceptance confirms that the solution meets the business’s needs and that the business is ready to use it.</p>
${T(['Element','Content'],[['Acceptance criteria','Agreed, measurable conditions for each requirement or story'],['Acceptance plan','Scope, approach, roles, environments, data, schedule, entry and exit criteria'],['Business acceptance testing (BAT) or UAT','Business users test realistic scenarios end to end'],['Operational acceptance','Support, monitoring, backup and recovery are ready'],['Readiness','Training, procedures, communications and support model in place'],['Sign-off','Accountable business owner accepts, with any agreed open issues']])}
<p>BCS treats <b>business acceptance testing</b> as a BA service. The BA helps define acceptance criteria and scenarios, supports testers, and makes sure acceptance decisions are based on evidence.</p>`},
{title:'Commercial awareness for business analysts', html:`
<p>Understanding basic finance helps BAs speak the sponsor’s language and build credible business cases.</p>
${T(['Concept','Meaning'],[['Revenue (turnover)','Income from selling goods or services'],['Gross margin','Revenue minus cost of goods sold, as a percentage of revenue'],['Operating costs (overheads)','Salaries, rent, IT, marketing'],['Operating profit','Gross profit minus operating costs'],['Capex vs opex','Capital spend on long-term assets vs day-to-day running costs (SaaS is usually opex)'],['Depreciation','Spreading the cost of an asset over its useful life'],['Cash flow','Timing of money in and out; profitable firms can still run out of cash'],['Balance sheet','Assets, liabilities and equity at a point in time'],['Profit and loss (P&L)','Revenue, costs and profit over a period']])}
<h4>Linking change to the P&L</h4>
<p>A CRM that raises conversion increases <b>revenue</b>; invoice automation reduces <b>operating costs</b>; a cloud migration moves spend from <b>capex to opex</b>. Ask Finance how each benefit will appear in the accounts.</p>
<h4>Commercial considerations</h4>
<p>Pricing models (per user, per transaction, outcome-based), contract length and exit terms, supplier viability, total cost of ownership and procurement rules all affect which option is commercially best.</p>`}
  ]
});

MODULES.push({
  id:'m28', icon:'🧭', title:'Professional Practice and BA Frameworks', level:'All levels', mins:35,
  summary:'How BCS, IIBA, PMI and AgileBA frame business analysis; professional judgement and codes of conduct; and judging the quality of evidence.',
  lessons:[
{title:'BA frameworks compared: BCS, IIBA, PMI and AgileBA', html:`
${T(['','BCS (UK)','IIBA','PMI','AgileBA (APMG / DSDM)'],[
['Core reference','Business Analysis (BCS textbook) and syllabi','BABOK Guide v3; Business Analysis Standard','PMI Guide to Business Analysis; practice guide','AgileBA Handbook; DSDM / AgilePM'],
['Structure','BA process model (5 stages), POPIT, BA Service Framework','6 knowledge areas, 30 tasks, 50 techniques','6 knowledge areas (needs assessment → solution evaluation)','DSDM principles, lifecycle, roles, products, practices'],
['Distinctive ideas','Holistic change (POPIT), soft systems, requirements catalogue','BACCM, requirements classification, perspectives','Situation statement, product vs project scope, purpose alignment','Fix time and cost, flex features; MoSCoW; timeboxing; facilitated workshops'],
['Certifications','Foundation, Practitioner certificates, International Diploma (oral exam)','ECBA, CCBA, CBAP; AAC, CBDA, CCA, CPOA','PMI-PBA','AgileBA Foundation and Practitioner']])}
<h4>Same idea, different words</h4>
${T(['Concept','BCS','IIBA','PMI'],[['Record of requirements','Requirements catalogue','Requirements (stated, specified, models)','Requirements documentation, product backlog'],['Why change','Business case','Business case; Strategy Analysis','Needs assessment; situation statement'],['After go-live','Benefits management','Solution Evaluation','Solution evaluation; Evaluation domain'],['Planning BA work','BA approach','BA Planning and Monitoring','Business analysis plan, requirements management plan']])}
<p>The frameworks are complementary. Learn the shared core once, then the vocabulary and emphasis each exam expects.</p>`},
{title:'Professional judgement and codes of conduct', html:`
<p>BAs often hold confidential information, influence investment and supplier decisions, and must report uncomfortable facts. Professional bodies set out expected conduct:</p>
${T(['Body','Key principles'],[['BCS Code of Conduct','Public interest · Professional competence and integrity · Duty to relevant authority · Duty to the profession'],['IIBA Code of Ethical Conduct','Integrity, competence, accountability, confidentiality, fairness and respect in professional practice'],['PMI Code of Ethics and Professional Conduct','Responsibility · Respect · Fairness · Honesty']])}
<h4>Judgement in practice</h4>
${T(['Situation','Professional response'],[['Sponsor asks you to hide a known risk from the board','Explain the duty to report; present the risk with mitigation; escalate if needed'],['You know one of the bidders personally','Declare the conflict of interest and step back from scoring that bid'],['Data suggests the business case is over-optimistic','Show the evidence and a realistic scenario; don’t adjust numbers to please'],['Asked to work outside your competence','Say so; seek support or training; don’t bluff']])}`},
{title:'Evidence quality and triangulation', html:`
<p>Requirements and recommendations are only as good as the evidence behind them. Grade your evidence.</p>
${T(['Quality test','Question'],[['Source','Who said it, and are they in a position to know?'],['Reliability','Would we get the same answer if we asked again or asked someone else?'],['Validity','Does it measure what we think it measures?'],['Recency','Is it current?'],['Sample','Is it representative, or one loud voice?'],['Bias','Could the source have a reason to exaggerate or minimise?']])}
<h4>Triangulation</h4>
<p>Confirm important findings from at least <b>three different types</b> of source, for example interviews (what people say), observation (what they do) and data (what the system records). When sources disagree, that is a finding in itself.</p>
${T(['Finding','Interview','Observation','Data','Confidence'],[['Leads are not followed up','Sales Manager says so','Reps check inbox twice a day','18% of leads have no activity','High'],['Reps dislike CRM idea','2 reps complained','—','—','Low: test further']])}`}
  ]
});

(function(){
  const order = ['m1','m28','m2','m22','m15','m3','m4','m5','m6','m16','m7','m19','m26','m8','m23','m17','m9','m27','m18','m10','m11','m12','m24','m25','m13','m20','m21','m14'];
  MODULES.sort((a,b)=>{ const ia = order.indexOf(a.id), ib = order.indexOf(b.id); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
})();

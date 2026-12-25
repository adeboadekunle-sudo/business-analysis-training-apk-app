// Certification-aligned modules (part 1): BCS techniques, DSDM / AgileBA
// Original material written to align with published syllabi; not reproduced from, or endorsed by, BCS or APMG.
MODULES.push({
  id:'m22', icon:'🇬🇧', title:'BCS Business Analysis Techniques', level:'Intermediate', mins:70,
  summary:'The BCS view of business analysis: POPIT, MOST, Balanced Scorecard, the BA process model, rich pictures, CATWOE and Business Activity Models, investigation techniques and the requirements catalogue.',
  lessons:[
{title:'POPIT: the holistic view of change', html:`
<p>BCS emphasises that business change is never only about technology. The <b>POPIT</b> model reminds the analyst to consider five interdependent dimensions of any change:</p>
${T(['Dimension','Questions to ask','Example: CRM implementation'],[
['People','Skills, roles, motivation, culture, headcount?','Reps need CRM skills; new “data steward” role'],
['Organisation','Structure, management, governance, policies?','Lead ownership policy; sales and service share accounts'],
['Processes','Which processes change, start or stop?','Lead routing automated; quote approval workflow'],
['Information','What information is created, used, owned?','Single customer record; consent data; pipeline reports'],
['Technology','Systems, integrations, infrastructure?','Cloud CRM, Sage integration, mobile app']])}
<p>Use POPIT for <b>gap analysis</b> (compare AS-IS and TO-BE in each dimension) and for <b>change impact assessment</b>. A change that only fills the Technology column is unlikely to deliver benefits.</p>
<div class="callout tip"><b>Exam tip</b>BCS questions often describe a failed project where only the technology was changed. The answer usually points to a missing POPIT dimension, typically people or process.</div>`},
{title:'MOST analysis and strategic alignment', html:`
<p><b>MOST</b> analyses the organisation’s internal strategic direction. It is read top-down: each level supports the one above.</p>
${T(['Element','Meaning','Example: Brightwave Home Energy'],[
['Mission','Why the organisation exists; its purpose','Help households switch to clean, affordable energy'],
['Objectives','Measurable targets that show progress towards the mission','Grow revenue to £30m by 2028; Trustpilot ≥ 4.5'],
['Strategy','The long-term approach to achieving the objectives','Win share through fast, trusted, end-to-end service'],
['Tactics','Short-term actions that carry out the strategy','Implement a CRM; respond to leads within 4 hours']])}
<p>BAs use MOST to check that a proposed change (a <i>tactic</i>) genuinely supports the strategy and objectives. If a project can’t be traced up the MOST hierarchy, question why it is being done.</p>
<h4>Internal vs external analysis</h4>
<p>MOST and the resource audit look <b>inside</b> the organisation; PESTLE and Porter’s Five Forces look <b>outside</b>. SWOT combines both: strengths and weaknesses from internal analysis, opportunities and threats from external analysis.</p>`},
{title:'Balanced Scorecard, CSFs and KPIs', html:`
<p>The <b>Balanced Scorecard</b> (Kaplan and Norton) stops organisations measuring only finance. It balances four perspectives:</p>
${T(['Perspective','Question','Example measures'],[
['Financial','How do we look to shareholders and funders?','Revenue growth, gross margin, cost per sale'],
['Customer','How do customers see us?','Net Promoter Score, response time, repeat purchase rate'],
['Internal business process','What must we excel at?','Lead-to-quote cycle time, first-time-fix rate'],
['Learning and growth','Can we keep improving and creating value?','Training hours, CRM adoption, staff retention']])}
<h4>From critical success factors to KPIs</h4>
<p>A <b>critical success factor (CSF)</b> is an area where the organisation must perform well to succeed. A <b>key performance indicator (KPI)</b> is a measure, with a target, that shows whether a CSF is being achieved.</p>
${T(['CSF','KPI','Target'],[['Respond quickly to enquiries','Average time to first contact','≤ 4 business hours'],['Convert interest into sales','Lead-to-opportunity conversion','≥ 15%'],['Delight customers after installation','Trustpilot rating','≥ 4.5']])}
<div class="callout"><b>Link to requirements</b>Each business requirement should trace to a CSF or KPI. This makes the benefits measurable later.</div>`},
{title:'The BCS business analysis process model', html:`
<p>BCS describes business analysis work as five broad stages. They are not strictly sequential, and analysts iterate between them.</p>
${T(['Stage','Purpose','Typical techniques'],[
['1. Investigate situation','Understand the current situation and the problems or opportunities','Interviews, observation, workshops, document analysis, rich pictures, mind maps'],
['2. Consider perspectives','Understand different stakeholders’ views and values','Stakeholder analysis, CATWOE, power/interest grid'],
['3. Analyse needs','Model the required business system and identify gaps','Business Activity Models, process models, gap analysis'],
['4. Evaluate options','Identify, assess and recommend options','Feasibility analysis, cost-benefit, investment appraisal, business case'],
['5. Define requirements','Specify what the chosen solution must provide','Requirements catalogue, use cases, data models, user stories']])}
<h4>BA Service Framework</h4>
<p>BCS also describes the <b>services</b> a BA practice can offer an organisation, such as situation investigation and problem analysis, feasibility assessment and business case development, business process improvement, requirements definition, business acceptance testing, and stakeholder engagement. Thinking in services helps a BA team explain its value and agree its remit.</p>
<h4>The BA role spectrum</h4>
<p>BA roles range from a narrow IT requirements focus, through business process improvement, to strategic business analysis that shapes the change portfolio. The <b>T-shaped</b> analyst combines broad business knowledge with deep analysis skills.</p>`},
{title:'Rich pictures, mind maps and spaghetti maps', html:`
<p>Early in an investigation, visual techniques help capture a complex situation before you impose structure on it.</p>
<h4>Rich pictures</h4>
<p>A <b>rich picture</b> is a cartoon-style drawing of a problem situation: people, structures, processes, relationships, conflicts and concerns. It comes from Soft Systems Methodology (SSM).</p>
<ul><li>Use symbols: stick figures for people, crossed swords for conflict, thought bubbles for concerns, arrows for relationships</li><li>Include both hard facts (systems, flows) and soft issues (worries, politics)</li><li>Draw with stakeholders; the conversation matters more than the art</li><li>Use it to agree the problem situation before modelling solutions</li></ul>
<h4>Mind maps</h4>
<p>A <b>mind map</b> places a central topic in the middle with branches for themes and sub-themes. It is useful for summarising interviews, planning a workshop or structuring a document.</p>
<h4>Spaghetti maps</h4>
<p>A <b>spaghetti map</b> traces the physical movement of a person, document or item through a workplace on a floor plan. Tangled lines show wasted motion and transport, which are two of the Lean wastes.</p>
<div class="callout tip"><b>When to use which</b>Rich picture: messy, political situations. Mind map: organising ideas and information. Spaghetti map: physical workflows such as warehouses, clinics and offices.</div>`},
{title:'CATWOE, root definitions and Business Activity Models', html:`
<p>Soft Systems Methodology helps when stakeholders see the situation differently. BCS uses three linked steps.</p>
<h4>1. CATWOE for each important perspective</h4>
${T(['Element','Meaning'],[['Customer','Who benefits from (or is affected by) the system'],['Actor','Who carries out the activities'],['Transformation','The input that is changed into an output'],['Worldview (Weltanschauung)','The belief that makes the transformation meaningful'],['Owner','Who could stop or change the system'],['Environment','Constraints outside the system’s control']])}
<h4>2. Root definition</h4>
<p>A one-sentence statement built from the CATWOE: “A system owned by <i>Brightwave’s Sales Director</i>, operated by <i>sales reps and the CRM</i>, to turn <i>customer enquiries</i> into <i>qualified opportunities</i> quickly, for the benefit of <i>homeowners and the business</i>, because <i>fast, trusted response wins sales</i>, within <i>GDPR and a budget of £180k</i>.”</p>
<h4>3. Business Activity Model (BAM)</h4>
<p>A BAM shows the <b>logical activities</b> needed to deliver the root definition. It shows what must be done, not who does it or how. Activities fall into five types:</p>
${T(['Type','Example for lead management'],[['Plan','Plan sales targets and territories'],['Enable','Recruit and train reps; obtain lead sources'],['Do','Capture, qualify and convert leads'],['Monitor','Monitor response times and conversion'],['Control','Take corrective action when targets are missed']])}
<p>Comparing the BAM with the current situation reveals <b>gaps</b>. For example, no one monitors response time today. Those gaps become candidate requirements.</p>`},
{title:'Investigation techniques: the BCS toolkit', html:`
<p>As well as interviews and workshops, BCS highlights several techniques that are often forgotten:</p>
${T(['Technique','Description','Good for'],[
['Formal observation','Watching a task being performed, often with timings','Understanding real practice and volumes'],
['Protocol analysis','The user performs the task and describes aloud what they are doing and why','Expert decision making, tacit knowledge'],
['Shadowing','Following a person through their working day','Seeing the variety of work and interruptions'],
['Scenarios','Walking through a specific example of a business situation from start to finish','Exceptions, validating processes'],
['Prototyping','Building mock-ups to explore requirements','Interface and usability requirements'],
['Activity sampling','Recording what people are doing at random intervals to estimate the proportion of time spent on each activity','Quantifying workload and waste'],
['Special purpose records','Asking staff to keep a simple tally or diary of specific events for a period','Frequency of problems or interruptions'],
['Surveys and questionnaires','Structured questions to many people','Quantifying opinions and pain points'],
['Document analysis','Reviewing forms, reports, procedures and system screens','Data and rule discovery']])}
<p>Combine qualitative techniques (interviews, observation) with quantitative ones (activity sampling, surveys, records) to build reliable evidence.</p>`},
{title:'The requirements catalogue and requirement categories', html:`
<p>BCS recommends documenting each requirement as a structured <b>requirements catalogue entry</b>:</p>
${T(['Field','Purpose'],[['Identifier','Unique reference, for example FR-LEAD-003'],['Name','Short descriptive title'],['Description','The requirement, stated clearly and unambiguously'],['Source','Where it came from (person, document, workshop)'],['Owner','The business person who is accountable for it'],['Stakeholders','Others with an interest'],['Type','General, technical, functional or non-functional'],['Priority','For example MoSCoW'],['Rationale','Why it is needed; link to objective or KPI'],['Acceptance criteria','How we will know it has been met'],['Related requirements and documents','Traceability links'],['Comments and resolution','Issues raised and how they were resolved'],['Version history','Changes over time']])}
<h4>Categories of requirement (BCS)</h4>
${T(['Category','Examples'],[
['General (business)','Business constraints, policies, legal and regulatory, branding, cultural and language'],
['Technical','Hardware, software, interoperability, internet and hosting standards'],
['Functional','Data entry, data maintenance, procedural, data retrieval and reporting'],
['Non-functional','Performance, security, access, backup and recovery, archiving and retention, availability, usability, accessibility, capacity, robustness, scalability']])}
<h4>The requirements engineering framework</h4>
${FLOW(['Elicitation','Analysis','Validation'])}
<p class="small muted">Supported throughout by requirements documentation and requirements management. Analysis includes filtering, removing overlaps and conflicts, and checking quality.</p>`},
{title:'Stakeholder categories and perspectives', html:`
<p>BCS groups stakeholders into categories, sometimes drawn as a <b>stakeholder wheel</b>, to make sure none are missed:</p>
${T(['Category','Examples'],[['Owners','Shareholders, trustees, government (public sector)'],['Managers','Senior managers, department heads'],['Employees','Staff doing the work, trade unions'],['Regulators','Industry regulators, auditors, data protection authority'],['Suppliers','Vendors, contractors, implementation partners'],['Partners','Joint-venture and channel partners'],['Customers','Buyers, service users, citizens'],['Competitors','Rival organisations (indirect stakeholders)']])}
<h4>Managing different perspectives</h4>
<p>Stakeholders often hold different <b>worldviews</b> about the same situation. Capture a CATWOE for each important perspective, look for common ground, and make conflicts explicit early. Stakeholder management strategies come from the power/interest grid: constant active management, keep satisfied, keep informed, watch, and also no or minimal communication for those with little power or interest.</p>`}
  ]
});

MODULES.push({
  id:'m23', icon:'🔁', title:'DSDM and Agile Business Analysis (AgileBA)', level:'Intermediate', mins:60,
  summary:'The DSDM agile framework that underpins AgileBA: philosophy and principles, lifecycle, roles, products, timeboxing, MoSCoW, facilitated workshops and the agile BA role.',
  lessons:[
{title:'DSDM philosophy and the eight principles', html:`
<p>DSDM (from the Agile Business Consortium) is one of the oldest agile frameworks and the basis of AgilePM and the APMG AgileBA qualifications. Its philosophy is that <b>best business value emerges when projects are aligned to clear business goals, deliver frequently and involve the collaboration of motivated and empowered people</b>.</p>
${T(['Principle','What it means for the BA'],[
['1. Focus on the business need','Keep every requirement linked to the business case; challenge “nice to have” work'],
['2. Deliver on time','Fix time; flex features using MoSCoW'],
['3. Collaborate','Facilitate shared understanding between business and solution team'],
['4. Never compromise quality','Agree acceptance criteria and quality levels early'],
['5. Build incrementally from firm foundations','Do enough design up front (Foundations) to avoid rework'],
['6. Develop iteratively','Expect requirements to be refined through feedback'],
['7. Communicate continuously and clearly','Use models, prototypes, workshops and stand-ups'],
['8. Demonstrate control','Make progress and priorities visible']])}
<h4>Fix time and cost, flex features</h4>
<p>Traditional projects fix features and let time and cost overrun. DSDM fixes <b>time, cost and quality</b> at the Foundations phase and varies the <b>features delivered</b>, protected by MoSCoW prioritisation.</p>`},
{title:'The DSDM lifecycle and BA activities', html:`
${T(['Phase','Purpose','Key BA activities'],[
['Pre-Project','Make sure only the right projects start','Help shape the idea; outline the business need'],
['Feasibility','Is the project likely to be feasible technically and commercially?','High-level requirements, stakeholder identification, outline business case and options'],
['Foundations','Establish a firm understanding of the business rationale, solution and approach','Prioritised Requirements List (PRL), business processes, outline solution, refined business case'],
['Evolutionary Development','Evolve the solution iteratively in timeboxes','Refine requirements and stories, facilitate, model, support testing, manage changes to the PRL'],
['Deployment','Assemble, review and deploy a release into live use','Support business acceptance, transition and readiness; confirm benefits approach'],
['Post-Project','Assess whether expected benefits have been achieved','Benefits assessment, lessons learned']])}
<p>Evolutionary Development and Deployment repeat for each increment (release). Foundations is “enough design up front”. It is deliberately not exhaustive, but is firm enough to plan and to avoid architectural rework.</p>
<div class="callout tip"><b>Exam tip</b>Questions often ask which phase a product is created or baselined in. The PRL is baselined at the end of Foundations, and benefits are assessed in Post-Project.</div>`},
{title:'DSDM roles and the business analyst', html:`
${T(['Role','Interest','Responsibility'],[
['Business Sponsor','Business','Owns the business case and funding; the most senior project-level business role'],
['Business Visionary','Business','Owns and communicates the business vision; interprets the needs of the sponsor'],
['Technical Coordinator','Solution or technical','Technical authority; ensures the solution is technically coherent'],
['Project Manager','Management','High-level planning, coordination, risk and issue management; empowers the team'],
['Team Leader','Management','Servant-leader of the Solution Development Team; day-to-day progress'],
['Business Ambassador','Business','Day-to-day business decision maker in the team; provides detail and examples'],
['Business Analyst','Solution (spans business and solution)','Facilitates the relationship between business and technical roles; ensures requirements are analysed and understood'],
['Solution Developer and Solution Tester','Solution or technical','Build and test the evolving solution'],
['Business Advisor','Business','Specialist input, for example legal or finance'],
['Technical Advisor','Solution or technical','Specialist technical input, for example operations or security'],
['Workshop Facilitator','Process','Runs facilitated workshops independently of the content'],
['DSDM Coach','Process','Helps the team apply DSDM effectively']])}
<p>The <b>Business Analyst</b> is part of the Solution Development Team but works across all levels. They support the Business Visionary at project level and the Business Ambassadors and developers in each timebox. The BA does not replace the Business Ambassador as the business decision-maker.</p>`},
{title:'DSDM products', html:`
${T(['Product','When','Purpose','BA involvement'],[
['Terms of Reference','Pre-Project','High-level justification and scope','Contribute'],
['Business Case','Feasibility, Foundations (baselined)','Justification: costs, benefits, risks','High'],
['Prioritised Requirements List (PRL)','Feasibility, Foundations (baselined)','All requirements at an appropriate level, with MoSCoW priorities','Owns or leads'],
['Solution Architecture Definition','Feasibility, Foundations','High-level design framework for the solution','Contribute (business architecture)'],
['Development Approach Definition','Feasibility, Foundations','How the solution will be developed and tested','Contribute'],
['Delivery Plan','Feasibility, Foundations','Increments and timeboxes','Contribute'],
['Management Approach Definition','Feasibility, Foundations','Governance and stakeholder management','Contribute'],
['Feasibility Assessment and Foundation Summary','End of each phase','Snapshot and decision point','Contribute'],
['Evolving Solution','Evolutionary Development','The solution plus models, prototypes and documentation','High (models and stories)'],
['Timebox Review Record','Each timebox','What was achieved, feedback and changes','Contribute'],
['Project Review Report','End of each increment','Review of delivery and benefits to date','Contribute'],
['Benefits Assessment','Post-Project','Whether benefits have been realised','High']])}`},
{title:'Timeboxing and MoSCoW in DSDM', html:`
<h4>Timeboxes</h4>
<p>A timebox is a fixed period, typically 2–4 weeks, with fixed end date and agreed objectives. DSDM describes a <b>structured timebox</b>:</p>
${FLOW(['Kick-off','Investigation','Refinement','Consolidation','Close-out'])}
<p>The team also holds daily stand-ups. The BA helps agree timebox objectives, clarifies requirements during Investigation, and supports review against acceptance criteria during Consolidation.</p>
<h4>MoSCoW the DSDM way</h4>
<ul><li><b>Must Have</b> = the Minimum Usable SubseT (MUST): without it the solution is unworkable, illegal, unsafe or pointless</li><li><b>Should Have</b>: important but not vital; a painful workaround is possible</li><li><b>Could Have</b>: desirable; less impact if left out; this is the main <b>contingency</b></li><li><b>Won’t Have this time</b>: agreed out of scope for now</li></ul>
<p>Rules of thumb: Musts no more than <b>60%</b> of the effort, and around <b>20% Could Haves</b> as contingency. Prioritise at project, increment and timebox levels. A requirement can be a Must for the project but a Should for a particular timebox.</p>
<div class="callout warn"><b>Common mistake</b>Labelling everything a Must removes all contingency. The only way to protect the deadline is then to lose quality or overrun.</div>`},
{title:'Facilitated workshops, modelling and prototyping', html:`
<h4>Facilitated workshops (DSDM)</h4>
${T(['Workshop role','Responsibility'],[['Workshop Owner','Owns the objective and outcome; usually the person needing the decision'],['Facilitator','Neutral; manages the process, not the content'],['Participants','Provide knowledge and make decisions'],['Scribe or Recorder','Captures decisions and actions'],['Observer','Attends to learn, not to contribute']])}
<p>Benefits: faster decisions, buy-in, shared understanding and fewer misunderstandings. Prepare carefully, with clear objectives and the right people, and follow up promptly.</p>
<h4>Modelling in agile projects</h4>
<p>Models are used just enough and just in time: context diagrams and business process models in Foundations; use cases, story maps, wireframes and state models during Evolutionary Development. A model is a communication tool. Keep it as simple as the conversation needs.</p>
<h4>Iterative development and prototyping</h4>
<p>DSDM evolves the solution through cycles of <b>thought, action and conversation</b>. Prototypes (or early working increments) are reviewed by Business Ambassadors, and feedback refines the requirements. Agree in advance whether a prototype will be thrown away or evolved into the product.</p>`},
{title:'The agile business analyst', html:`
<p>The AgileBA qualifications describe the BA as an essential agile role, not a waterfall leftover. The agile BA works at several levels:</p>
${T(['Level','Agile BA focus'],[['Strategy and portfolio','Ensure initiatives align with business goals; outline business cases'],['Project or product','Vision, scope, PRL or backlog, stakeholder engagement, business architecture'],['Timebox or sprint','Story refinement, acceptance criteria, examples, modelling, supporting testing']])}
<h4>Agile BA mindset</h4>
<ul><li>Value over documents: produce artefacts only when they help a conversation or decision</li><li>Holistic view: keep the end-to-end business process and POPIT in mind while the team builds features</li><li>Facilitation and collaboration: bring business and technical people together</li><li>Embrace change: refine requirements as understanding grows</li><li>Prioritise relentlessly with MoSCoW and business value</li></ul>
<h4>Requirements in agile</h4>
<p>Requirements are captured at a high level early (epics, the PRL) and elaborated progressively into user stories with acceptance criteria. A useful hierarchy is: business goal → epic or feature → user story → acceptance criteria and examples.</p>
<h4>BA and Product Owner</h4>
<p>In Scrum the Product Owner orders the backlog. In DSDM the Business Visionary and Business Ambassadors make business decisions. In both, the BA supports the decision-makers with analysis and does not replace them.</p>`}
  ]
});

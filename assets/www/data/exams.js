// Exam materials: certification guides, exam-style questions, oral practice, flashcards.
// Questions are original practice items, not official exam questions. Always confirm exam details in the official handbook.

// Tag existing questions: shared core topics count towards every certification mock.
(function(){
  const core = ['Foundations','Strategy','Stakeholders','Elicitation','Requirements','Modelling','Agile','Business Case','Lifecycle','Testing','Planning','Decision & Risk','UX','Process Improvement','Data','Skills'];
  QUIZ.forEach(q => { if (!q.t) q.t = core.includes(q.c) ? ['core'] : ['domain']; if (q.c === 'Agile') q.t.push('agileba'); });
})();

const BCSQ = [
['POPIT stands for…',['People, Organisation, Processes, Information, Technology','Plan, Operate, Perform, Improve, Test','Policy, Outcomes, Processes, IT, Training','People, Objectives, Priorities, Issues, Tasks'],0,'POPIT reminds analysts that change involves all five dimensions, not just technology.'],
['In MOST analysis, which element describes short-term actions?',['Mission','Objectives','Strategy','Tactics'],3,'Tactics are the short-term actions that carry out the strategy.'],
['Which is NOT one of the Balanced Scorecard perspectives?',['Financial','Customer','Competitor','Learning and growth'],2,'The four perspectives are financial, customer, internal business process, and learning and growth.'],
['A critical success factor is best described as…',['A measure with a target','An area where the organisation must perform well to succeed','A project milestone','A type of risk'],1,'A CSF is an area of performance; a KPI is the measure that tracks it.'],
['What is the first stage of the BCS business analysis process model?',['Define requirements','Evaluate options','Investigate situation','Analyse needs'],2,'Investigate situation → consider perspectives → analyse needs → evaluate options → define requirements.'],
['Business Activity Models are mainly used in which stage of the BCS process model?',['Investigate situation','Analyse needs','Evaluate options','Define requirements'],1,'A BAM models the required business system, so that gaps can be identified.'],
['In CATWOE, the “W” stands for…',['Workflow','Worldview','Workload','Weakness'],1,'Worldview (Weltanschauung): the belief that makes the transformation meaningful.'],
['Which set lists the types of activity in a Business Activity Model?',['Plan, enable, do, monitor, control','Input, process, output, feedback','Define, measure, analyse, improve, control','Initiate, plan, execute, close'],0,'BAM activities are planning, enabling, doing, monitoring and controlling.'],
['The main purpose of a rich picture is to…',['Specify database tables','Capture a complex problem situation, including soft issues such as conflict and concerns','Show the project schedule','Define test cases'],1,'Rich pictures come from Soft Systems Methodology and capture hard facts and soft issues.'],
['In protocol analysis, the user…',['Completes a questionnaire','Performs a task while describing aloud what they are doing and why','Is interviewed by a panel','Keeps a diary for a month'],1,'It reveals tacit knowledge and expert decision making.'],
['Activity sampling is used to…',['Estimate the proportion of time spent on activities by observing at random intervals','Sample customer opinions','Test software randomly','Select stakeholders'],0,'It quantifies how time is spent, which is useful for workload and waste analysis.'],
['Asking staff to tally each time a specific event occurs over two weeks is an example of…',['Shadowing','Special purpose records','Protocol analysis','Focus groups'],1,'Special purpose records quantify the frequency of events.'],
['In a requirements catalogue, which field explains why the requirement is needed?',['Source','Owner','Rationale','Version history'],2,'The rationale links the requirement to the business need or objective.'],
['“The system must comply with UK GDPR” is which BCS category of requirement?',['Functional','Technical','General','Non-functional'],2,'General requirements include legal and regulatory constraints, policies and branding.'],
['“Customer records shall be archived after six years of inactivity” is best classed as…',['Functional','Non-functional (archiving and retention)','Technical','General branding'],1,'Archiving and retention are listed among non-functional requirements.'],
['What is the core sequence of the requirements engineering framework?',['Validation, analysis, elicitation','Elicitation, analysis, validation','Analysis, elicitation, testing','Design, build, test'],1,'Elicitation, analysis and validation, supported by documentation and management.'],
['Which technique analyses the organisation’s internal direction and capability?',['PESTLE','Porter’s Five Forces','MOST','Benchmarking'],2,'MOST (with a resource audit) analyses internally; PESTLE and Porter analyse externally.'],
['In SWOT, strengths and weaknesses come from…',['External analysis','Internal analysis','Competitor analysis only','Customer surveys only'],1,'Internal analysis gives strengths and weaknesses; external analysis gives opportunities and threats.'],
['Porter’s Five Forces is used to analyse…',['Internal processes','The competitive environment of an industry','Staff motivation','Project risks'],1,'It assesses rivalry, new entrants, substitutes, and buyer and supplier power.'],
['A stakeholder with high power and high interest needs…',['No communication','Watching','Constant active management','Keeping informed only'],2,'Key players need close, active management.'],
['A “T-shaped” business analyst has…',['Only technical skills','Broad business knowledge with deep analysis skills','Only domain knowledge','Management responsibilities'],1,'Breadth across the business, depth in analysis.'],
['Gap analysis in BCS terms compares…',['Two suppliers','The current situation with the desired situation, often across POPIT','Budget and actual spend','Test results'],1,'Gaps across POPIT become the scope of change.'],
['Which investment appraisal technique accounts for the time value of money?',['Payback','Net present value','Simple ROI','Break-even'],1,'NPV discounts future cash flows.'],
['A weakness of the payback method is that it…',['Is hard to calculate','Ignores cash flows after the payback point and the time value of money','Requires a discount rate','Cannot be used for IT projects'],1,'Payback shows speed of return, not overall value.'],
['A spaghetti map shows…',['Data relationships','The physical movement of people or items through a workplace','Project dependencies','Organisation structure'],1,'Tangled lines reveal wasted motion and transport.'],
['Who should own a business benefit?',['The project manager','The business analyst','A business manager who will change how work is done','The supplier'],2,'Benefits are realised by the business after the project ends.'],
['Business acceptance testing is carried out mainly by…',['Developers','Business users or their representatives','Auditors','Suppliers'],1,'It confirms the solution meets business needs in realistic scenarios.'],
['“Improved staff morale” is an example of which kind of benefit?',['Cashable','Quantifiable financial','Intangible (qualitative)','Dis-benefit'],2,'It is valuable but hard to measure in money.'],
['A root definition is built from…',['A RACI matrix','CATWOE','A Gantt chart','A use case'],1,'CATWOE elements form the root definition, which then drives the BAM.'],
['Which BCS stage involves feasibility checks and the business case?',['Investigate situation','Consider perspectives','Evaluate options','Define requirements'],2,'Options are assessed for business, technical and financial feasibility.']
];

const IIBAQ = [
['How many tasks are there in BABOK v3?',['18','24','30','50'],2,'6 knowledge areas contain 30 tasks; there are 50 techniques.'],
['“Define Change Strategy” belongs to which knowledge area?',['Strategy Analysis','RADD','Solution Evaluation','BA Planning and Monitoring'],0,'Strategy Analysis covers current state, future state, risks and change strategy.'],
['“Assess Requirements Changes” belongs to…',['Elicitation and Collaboration','Requirements Life Cycle Management','RADD','Strategy Analysis'],1,'RLCM covers trace, maintain, prioritise, assess changes and approve.'],
['“Define Design Options” belongs to…',['Strategy Analysis','RADD','Solution Evaluation','RLCM'],1,'RADD includes specify, verify, validate, requirements architecture, design options and recommend solution.'],
['“Assess Enterprise Limitations” belongs to…',['Solution Evaluation','Strategy Analysis','BA Planning and Monitoring','RADD'],0,'It looks for organisational factors that limit solution value.'],
['“Plan Business Analysis Information Management” belongs to…',['RLCM','BA Planning and Monitoring','Elicitation and Collaboration','RADD'],1,'It decides how BA information is stored, accessed and reused.'],
['“Confirm Elicitation Results” belongs to…',['Elicitation and Collaboration','RLCM','Strategy Analysis','Solution Evaluation'],0,'It checks elicited information for accuracy and consistency.'],
['Transition requirements describe…',['Long-term business goals','Temporary capabilities needed to move from current to future state','User interface designs','Test scripts'],1,'For example data migration and training.'],
['In BABOK, a design is…',['A usable representation of a need','A usable representation of a solution','A test plan','A business rule'],1,'A requirement represents a need; a design represents a solution.'],
['The purpose of “Verify Requirements” is to ensure requirements…',['Deliver business value','Are well-formed, consistent and of sufficient quality','Are approved by the sponsor','Are traced to tests'],1,'Validation checks value and alignment with the business need.'],
['Which technique best shows who can create, read, update or delete information in a solution?',['State modelling','Roles and permissions matrix','Mind mapping','Benchmarking'],1,'It defines access by role.'],
['Which technique best describes the life cycle of an order (new, paid, shipped, returned)?',['Sequence diagram','State modelling','Functional decomposition','Focus group'],1,'State models show states and transitions.'],
['Concept modelling is used to…',['Organise business vocabulary and how concepts relate','Design a database index','Estimate cost','Plan sprints'],0,'It builds shared understanding of terms.'],
['Which perspective focuses on capabilities, value streams and the structure of the enterprise?',['Agile','Business Intelligence','Business Architecture','Information Technology'],2,'Business architecture models the enterprise as a whole.'],
['The Business Intelligence perspective focuses on…',['Transforming data into insight for decision making','Writing user stories','Procurement','Network design'],0,'Decision requirements, data sources and analytics.'],
['What are the three planning horizons in the Agile Extension?',['Plan, Do, Check','Strategy, Initiative, Delivery','Portfolio, Programme, Project','Vision, Roadmap, Backlog'],1,'Agile analysis happens at all three.'],
['Which is one of the seven principles of agile analysis?',['Document everything first','Get real using examples','Fix scope early','Avoid customers'],1,'Examples make requirements concrete and testable.'],
['Facilitation is part of which underlying competency category?',['Behavioural characteristics','Interaction skills','Business knowledge','Tools and technology'],1,'Interaction skills: facilitation, leadership, teamwork, negotiation, teaching.'],
['Business acumen is part of which underlying competency category?',['Business knowledge','Communication skills','Analytical thinking','Interaction skills'],0,'Business knowledge also includes industry, organisation, solution and methodology knowledge.'],
['Which IIBA certification focuses on data analytics?',['AAC','CBDA','CCA','ECBA'],1,'Certification in Business Data Analytics.'],
['In cybersecurity analysis, the CIA triad stands for…',['Control, Inspection, Audit','Confidentiality, Integrity, Availability','Cost, Impact, Assurance','Compliance, Identity, Access'],1,'These are the core security objectives.'],
['Item tracking is used to…',['Track stakeholder satisfaction','Capture and manage issues, actions and defects to resolution','Estimate story points','Draw process maps'],1,'Every item has an owner and status.'],
['The output of “Prioritise Requirements” is…',['Requirements (prioritised)','Change strategy','Solution recommendation','Stakeholder engagement approach'],0,'Prioritised requirements or designs.'],
['Scope modelling helps to…',['Define and communicate boundaries of the change','Calculate NPV','Write test scripts','Choose a supplier'],0,'For example context diagrams and in/out lists.'],
['Functional decomposition…',['Combines systems','Breaks complex things into smaller, manageable parts','Measures performance','Tracks defects'],1,'Useful for scope, estimating and analysis.'],
['A change strategy defines…',['How the organisation will move from the current state to the future state, including transition states','Only the project budget','The test approach','The org chart'],0,'It includes options, recommended approach and transition states.'],
['Scenario: the sponsor wants to start building immediately, but stakeholders disagree about what the problem is. What should the BA do first?',['Start writing user stories','Analyse the current state and clarify the business need with stakeholders','Choose a vendor','Escalate to the board'],1,'Without a shared understanding of the need, any solution risks solving the wrong problem.'],
['Scenario: in UAT, users say a feature works as specified but doesn’t support how they actually work. This mainly indicates a problem with…',['Verification','Validation of requirements against the real business need','Performance','Traceability tools'],1,'The requirement was well-formed but not the right requirement.'],
['Scenario: requirements are uncertain, stakeholders are available daily and early feedback is valuable. Which approach fits best?',['Predictive','Adaptive (agile)','No approach','Fixed-price waterfall'],1,'Adaptive approaches suit uncertainty and engaged stakeholders.'],
['Scenario: after go-live, the system meets all requirements but sales have not increased because incentives reward old behaviour. This is an example of…',['A solution limitation','An enterprise limitation','A defect','A transition requirement'],1,'The constraint is organisational, not in the solution itself.']
];

const AGILEQ = [
['DSDM’s philosophy is that best business value emerges when projects…',['Document everything before starting','Are aligned to clear business goals, deliver frequently and involve empowered people','Fix scope and flex time','Avoid business involvement'],1,'This philosophy underpins the eight principles.'],
['Which is NOT a DSDM principle?',['Focus on the business need','Deliver on time','Document everything before development','Never compromise quality'],2,'DSDM does enough design up front, not everything.'],
['In DSDM, which project variables are fixed?',['Features only','Time, cost and quality','Scope and cost','Nothing is fixed'],1,'Features are flexed using MoSCoW.'],
['In DSDM, “Must Have” is often described as the…',['Most Urgent Story Type','Minimum Usable SubseT','Maximum Useful Scope','Mandatory User Story Template'],1,'Without the Musts, the solution is unworkable, illegal, unsafe or pointless.'],
['What is the recommended maximum effort for Must Haves?',['20%','40%','60%','100%'],2,'About 60% Musts leaves contingency.'],
['Which MoSCoW category provides the main contingency?',['Must','Should','Could','Won’t'],2,'Could Haves can be dropped to protect the deadline.'],
['In which phase is the Prioritised Requirements List baselined?',['Pre-Project','Feasibility','Foundations','Deployment'],2,'Foundations establishes firm foundations, including a baselined PRL.'],
['In which phase are benefits assessed?',['Feasibility','Evolutionary Development','Deployment','Post-Project'],3,'The Benefits Assessment is produced after delivery.'],
['Which phase checks whether the project is likely to be feasible technically and commercially?',['Pre-Project','Feasibility','Foundations','Post-Project'],1,'A brief phase, not a full study.'],
['Who owns and communicates the business vision?',['Business Sponsor','Business Visionary','Team Leader','Technical Coordinator'],1,'The Business Visionary interprets the sponsor’s needs into a vision.'],
['Who makes day-to-day business decisions within the Solution Development Team?',['Business Ambassador','Project Manager','DSDM Coach','Business Advisor'],0,'The Business Ambassador represents the business in the team.'],
['Which role is the technical authority for the project?',['Solution Developer','Technical Coordinator','Business Analyst','Team Leader'],1,'They ensure technical coherence.'],
['Which role facilitates the relationship between business and technical roles to make sure requirements are understood?',['Business Analyst','Business Sponsor','Workshop Owner','Solution Tester'],0,'The BA spans business and solution.'],
['A workshop facilitator should be…',['The main decision-maker','Neutral about the content and focused on the process','The scribe','The project sponsor'],1,'Neutrality builds trust and better outcomes.'],
['The Workshop Owner is responsible for…',['Taking notes','The workshop objective and outcome','Booking rooms only','Testing'],1,'Usually the person who needs the decision.'],
['What is the order of the main steps inside a structured timebox?',['Refinement, Investigation, Consolidation','Investigation, Refinement, Consolidation','Consolidation, Investigation, Refinement','Plan, Do, Check'],1,'With a Kick-off before and a Close-out after.'],
['A typical DSDM timebox lasts…',['1 day','2–4 weeks','3 months','6 months'],1,'Short enough for fast feedback.'],
['Which product provides a high-level design framework for the solution?',['Terms of Reference','Solution Architecture Definition','Benefits Assessment','Timebox Review Record'],1,'Created in Feasibility and Foundations.'],
['The Deployment phase consists of…',['Assemble, Review, Deploy','Plan, Build, Test','Discover, Define, Deliver','Kick-off, Close-out'],0,'A release is assembled, reviewed and deployed.'],
['In agile projects, the business analyst…',['Replaces the Product Owner','Supports business decision-makers with analysis, without replacing them','Only writes documents','Only tests'],1,'Decision rights stay with the business roles.'],
['A requirement can be a Must for the project but a Should for a particular timebox. This statement is…',['True','False','Only true in Scrum','Only true for NFRs'],0,'Priorities apply at project, increment and timebox levels.'],
['“Build incrementally from firm foundations” means…',['Design everything up front','Do enough design up front to understand scope and avoid rework','Never design','Only build infrastructure first'],1,'Enough design up front (EDUF).'],
['A key benefit of facilitated workshops is…',['Avoiding stakeholders','Fast decisions with buy-in from participants','Fewer meetings in total, always','No preparation needed'],1,'Decisions made together are owned together.'],
['The Business Sponsor…',['Writes user stories','Owns the business case and funding','Is the scrum master','Tests the solution'],1,'The most senior project-level business role.'],
['“Develop iteratively” relies mainly on…',['Detailed upfront specifications','Feedback from Business Ambassadors on the evolving solution','Supplier contracts','Long timeboxes'],1,'Feedback refines the solution each iteration.']
];

const PMIQ = [
['Which PMI-PBA domain has the highest weighting?',['Needs Assessment','Planning','Analysis','Evaluation'],2,'Analysis is about 35% of the exam.'],
['About what weighting does the Needs Assessment domain have?',['10%','18%','35%','50%'],1,'Needs Assessment is about 18%.'],
['Which is the PMI situation statement format?',['As a… I want… so that…','Problem (or opportunity) of “a” has the effect of “b” with the impact of “c”','Given… when… then…','If… then… else…'],1,'It defines the problem before solutions are considered.'],
['Who leads definition of product scope?',['Project manager','Business analyst','Sponsor only','Supplier'],1,'The PM leads project scope: the work to deliver it.'],
['In the purpose alignment model, a mission-critical but non-differentiating capability should…',['Be invested in heavily to excel','Achieve parity: do it well, but don’t gold-plate','Be eliminated','Be outsourced to a partner always'],1,'This is the parity quadrant.'],
['A mission-critical and market-differentiating capability should…',['Be minimised','Be invested in to excel','Be ignored','Be standardised to parity'],1,'This is the differentiating quadrant.'],
['The “who cares?” quadrant suggests…',['Investing more','Minimising or eliminating effort','Partnering','Differentiating'],1,'It is neither critical nor differentiating.'],
['The Delphi technique uses…',['Open debate in one meeting','Anonymous rounds of expert input until opinions converge','Random sampling','Prototypes'],1,'It reduces groupthink and the influence of dominant personalities.'],
['In an interrelationship diagram, the key driver usually has…',['The most incoming arrows','The most outgoing arrows','No arrows','A red colour'],1,'Outgoing arrows indicate causes; incoming indicate effects.'],
['Real options thinking means…',['Deciding everything now','Delaying commitment until the last responsible moment while keeping options open','Buying share options','Ignoring risks'],1,'It reduces risk under uncertainty.'],
['Feature injection works by…',['Adding features at random','Identifying the value, injecting the features that deliver it, then spotting examples','Injecting code','Reducing scope'],1,'It works backwards from business value.'],
['An ecosystem map shows…',['Office layout','Systems and their relationships across the wider environment','Org chart','Test coverage'],1,'It helps understand the system landscape.'],
['A requirements management plan describes…',['The project budget','How requirements will be traced, prioritised, approved and changed','The test environment','Marketing activities'],1,'It sets the rules for managing requirements.'],
['“A test case validates a requirement” is which traceability relationship?',['Derive','Depend','Validate','Implement'],2,'Validate links tests to requirements.'],
['The PMI Evaluation domain includes…',['Writing the charter','Comparing results with acceptance criteria and supporting a release (go/no-go) decision','Hiring staff','Choosing office space'],1,'It also covers long-term evaluation of value.'],
['The salience model classifies stakeholders by…',['Power, legitimacy and urgency','Age, location and role','Cost, time and scope','Interest only'],0,'It helps prioritise stakeholder attention.'],
['In the Kano model, a basic (must-be) feature…',['Delights when present','Is expected; its absence causes dissatisfaction','Has no effect','Is a performance feature'],1,'For example, brakes on a car.'],
['Force field analysis identifies…',['Forces supporting and resisting a change','Network capacity','Physical forces','Story points'],0,'Use it to plan change and adoption.'],
['How many questions are in the PMI-PBA exam?',['100','150','200','250'],2,'200 multiple-choice questions in 4 hours.'],
['How many contact hours of business analysis education does PMI-PBA eligibility require?',['21','35','60','100'],1,'35 contact hours of BA education.'],
['A capability gap is…',['A gap in the project schedule','The difference between current capabilities and those needed for the future state','A budget shortfall','A skills test'],1,'Closing it defines the scope of the solution.'],
['Story slicing aims to…',['Split work into thin, end-to-end slices of value','Split work by technical layer','Merge stories','Remove acceptance criteria'],0,'Each slice delivers something usable.'],
['At portfolio level, business analysis mainly helps…',['Write test scripts','Select and prioritise the right initiatives','Configure systems','Run stand-ups'],1,'Aligning investment to strategy.'],
['Scenario: halfway through delivery, a senior stakeholder asks for a new feature. The requirements are baselined. What should the BA do first?',['Add it immediately','Reject it immediately','Analyse its impact and follow the agreed change control process','Ask developers to estimate quietly'],2,'Baselined requirements change only through change control with impact analysis.'],
['Scenario: the solution is live, but KPIs are not improving and users keep using spreadsheets instead. What should the BA do?',['Declare success','Assess adoption and enterprise limitations, find root causes and recommend actions','Rebuild the system','Stop measuring'],1,'This is solution evaluation: measure, analyse, find limitations, recommend.'],
['Scenario: the solution needs regulator approval of detailed requirements before a fixed-price contract is signed. Which approach suits best?',['Adaptive with no documentation','Predictive (or a hybrid with detailed upfront requirements)','No approach','Ad hoc'],1,'Contracts and regulation favour more upfront definition.']
];

const mk = (arr, c, t) => arr.map(([q, o, a, w]) => ({ c, t, q, o, a, w }));
QUIZ.push(...mk(BCSQ, 'BCS', ['bcs']), ...mk(IIBAQ, 'IIBA BABOK', ['iiba']), ...mk(AGILEQ, 'AgileBA (DSDM)', ['agileba']), ...mk(PMIQ, 'PMI-PBA', ['pmi']));

// Certification guides. ✓ = format checked against the official site in December 2026.
window.CERTS = [
{id:'bcs-f', body:'BCS', name:'Foundation Certificate in Business Analysis', short:'BCS Foundation', level:'Entry', checked:true,
 who:'New and aspiring BAs, and anyone working with BAs. The first step towards the BCS International Diploma.',
 eligibility:['No formal entry requirements','Accredited training is recommended','Core reading: the BCS book “Business Analysis” (4th edition)'],
 format:[['Questions','40 multiple choice'],['Duration','60 minutes'],['Book','Closed book'],['Pass mark','65% (26/40)']],
 syllabus:[['Rationale for business analysis and the BA role',['c1','m28:0']],['Strategic context: PESTLE, Porter, SWOT, MOST, Balanced Scorecard, CSFs and KPIs',['c2','m22:1','m22:2']],['The BA process model and holistic change (POPIT)',['m22:3','m22:0']],['Investigation techniques',['c4','m22:6','m22:4']],['Stakeholder analysis and management',['c3','m22:8']],['Modelling business systems: CATWOE, root definitions, BAM',['m22:5']],['Modelling business processes',['c5']],['Requirements engineering and the requirements catalogue',['c6','m22:7']],['Modelling requirements: use cases and data',['m7:4','m7:2']],['Making a business case and investment appraisal',['c10']],['Delivering the solution and benefits',['c11','c12','m27:0']]],
 plan:['Week 1: Course modules 1–2 and lessons on POPIT, MOST and Balanced Scorecard','Week 2: Modules 3–4, BCS process model and investigation techniques','Week 3: Modules 5–6, CATWOE, BAM and the requirements catalogue','Week 4: Modules 10–12, flashcards (Models deck), then two timed BCS mocks'],
 mock:{n:40, min:60, pass:65, tags:['bcs'], mix:0.6},
 tips:['Questions test definitions and the BCS vocabulary: learn the models exactly','Read every option. Two may look right, so choose the most complete','Watch for “NOT” and “BEST” in the question stem','Aim for 1 minute per question, then review flagged ones']},
{id:'bcs-dip', body:'BCS', name:'International Diploma in Business Analysis', short:'BCS Diploma', level:'Practitioner', checked:false,
 who:'BAs with some experience who want the full BCS professional qualification.',
 eligibility:['Pass the Foundation and a set of practitioner and specialist certificates (for example Business Analysis Practice, Requirements Engineering, Modelling Business Processes, Data Analysis, Benefits Management and Business Acceptance)','Then pass an oral examination with BCS examiners','Check the current module combinations on the BCS website'],
 format:[['Practitioner modules','Scenario-based exams (see each syllabus)'],['Final assessment','Oral examination covering knowledge and its application'],['Preparation','Oral practice in this app']],
 syllabus:[['Business Analysis Practice',['c2','c3','c4','c7']],['Requirements Engineering',['c6','c9']],['Modelling Business Processes',['c5']],['Benefits Management and Business Acceptance',['c10','c11','c12']],['Data Analysis',['m13','m7:2']],['Commercial awareness',['m27:3']],['Agile business analysis',['c8']]],
 plan:['Choose your modules and book them in sequence','For each module, complete the matching course modules and practical outputs','Practise scenario questions with the Diploma practice mock','Use Oral practice weekly for the final month'],
 mock:{n:30, min:45, pass:65, tags:['bcs','scenario'], mix:0.6},
 tips:['In the oral, structure answers: define, explain, give an example from experience','Use the practical outputs in this app as your examples','It is fine to pause and think before answering']},
{id:'ecba', body:'IIBA', name:'Entry Certificate in Business Analysis (ECBA)', short:'IIBA ECBA', level:'Entry', checked:false,
 who:'Newcomers to business analysis. Based on the BABOK Guide. The exam was updated in July 2025.',
 eligibility:['Professional development hours in BA training are required','No work experience required','Check the current ECBA handbook for hours, fees and format'],
 format:[['Questions','Multiple choice, knowledge-based (see handbook)'],['Reference','BABOK Guide v3'],['Practice mock here','50 questions · 60 minutes · target 70%']],
 syllabus:[['Business analysis key concepts (BACCM, requirements classification, stakeholders)',['c1','m24:0']],['BA Planning and Monitoring',['c3']],['Elicitation and Collaboration',['c4']],['Requirements Life Cycle Management',['c9']],['Strategy Analysis',['c2']],['RADD',['c6','c7']],['Solution Evaluation',['c12']],['Underlying competencies and techniques',['m24:3','m24:1','m24:2']]],
 plan:['Weeks 1–2: Course modules 1–4 and BABOK knowledge areas','Weeks 3–4: Modules 5–7, BABOK techniques catalogue','Week 5: Modules 9 and 12, underlying competencies','Week 6: Flashcards (BABOK tasks, techniques), two ECBA mocks'],
 mock:{n:50, min:60, pass:70, tags:['iiba'], mix:0.5},
 tips:['Know which knowledge area each task belongs to','Learn the purpose of all 50 techniques','Use BABOK terms (for example “solution”, “stakeholder”, “change”)']},
{id:'ccba', body:'IIBA', name:'Certification of Capability in Business Analysis (CCBA)', short:'IIBA CCBA', level:'Practitioner', checked:false,
 who:'BAs with around 2–3 years of experience.',
 eligibility:['Documented BA work experience aligned to BABOK knowledge areas','Professional development hours','References; see the current CCBA handbook'],
 format:[['Questions','Scenario-based multiple choice (see handbook)'],['Weighting','RADD carries the largest share'],['Practice mock here','60 questions · 90 minutes · target 70%']],
 syllabus:[['All six BABOK knowledge areas',['c2','c3','c4','c6','c7','c9','c12']],['Techniques in context',['m24:1','m24:2']],['Perspectives',['m24:4']]],
 plan:['Weeks 1–4: one or two course modules a week with practical outputs','Week 5: BABOK techniques and perspectives','Week 6: scenario questions and two CCBA mocks'],
 mock:{n:60, min:90, pass:70, tags:['iiba','scenario'], mix:0.5},
 tips:['Scenario questions: identify the knowledge area and task first, then the best next step','Prefer answers that involve stakeholders and evidence over unilateral action']},
{id:'cbap', body:'IIBA', name:'Certified Business Analysis Professional (CBAP)', short:'IIBA CBAP', level:'Senior', checked:false,
 who:'Senior BAs with extensive experience (typically 5+ years).',
 eligibility:['Substantial documented BA work experience across BABOK knowledge areas','Professional development hours','References; see the current CBAP handbook'],
 format:[['Questions','Scenario and case-study based (typically 120 questions in 3.5 hours; check handbook)'],['Practice mock here','60 questions · 105 minutes · target 70% (half length)']],
 syllabus:[['All six BABOK knowledge areas in depth',['c2','c3','c4','c6','c7','c9','c12']],['Perspectives and Agile Extension',['m24:4','m24:5']],['Case studies',['crm','tender','cloud']]],
 plan:['Weeks 1–6: course modules with outputs, focusing on RADD and Strategy','Weeks 7–8: projects as case studies; scenario questions','Weeks 9–10: full mocks under time pressure'],
 mock:{n:60, min:105, pass:70, tags:['iiba','scenario'], mix:0.5},
 tips:['Case studies: skim the questions first, then read the case for what they need','Think “what would an experienced BA do next?”']},
{id:'iiba-spec', body:'IIBA', name:'Specialist certifications: AAC, CBDA, CCA, CPOA', short:'IIBA specialist', level:'Specialist', checked:false,
 who:'BAs specialising in agile analysis, data analytics, cybersecurity analysis or product ownership.',
 eligibility:['See each certification’s handbook'],
 format:[['AAC','Agile Analysis: Agile Extension (strategy, initiative, delivery horizons)'],['CBDA','Business data analytics work cycle'],['CCA','Cybersecurity analysis (with IEEE)'],['CPOA','Product ownership analysis']],
 syllabus:[['Agile analysis (AAC)',['c8','m24:5']],['Business data analytics (CBDA)',['m24:6','m13']],['Cybersecurity analysis (CCA)',['m24:6','m19:3']],['Product ownership analysis (CPOA)',['c8','m17']]],
 plan:['Pick one specialism; complete the linked lessons','Use the matching topic quizzes; then the CCBA-style mock for scenario practice'],
 mock:null, tips:['Specialist exams test applying the core BA concepts in a specialist context']},
{id:'agileba-f', body:'APMG', name:'AgileBA Foundation', short:'AgileBA Foundation', level:'Entry', checked:false,
 who:'BAs working in, or moving to, agile environments. Based on DSDM.',
 eligibility:['No prerequisites','Reference: the AgileBA Handbook'],
 format:[['Questions','50 multiple choice (typical)'],['Duration','40 minutes (typical)'],['Book','Closed book'],['Pass mark','50% (typical; check the current APMG handbook)']],
 syllabus:[['Agile principles and DSDM philosophy',['m23:0']],['DSDM lifecycle and the BA',['m23:1']],['Roles and responsibilities',['m23:2']],['Products',['m23:3']],['Timeboxing and MoSCoW',['m23:4']],['Facilitated workshops, modelling and prototyping',['m23:5']],['The agile BA, requirements and user stories',['m23:6','c8']],['Stakeholders',['c3']]],
 plan:['Week 1: DSDM module (all lessons) and course module 8','Week 2: Flashcards (DSDM deck), two AgileBA Foundation mocks'],
 mock:{n:50, min:40, pass:50, tags:['agileba'], mix:0.7},
 tips:['Know which phase each product belongs to','Know each role’s responsibility exactly','MoSCoW percentages are commonly tested']},
{id:'agileba-p', body:'APMG', name:'AgileBA Practitioner', short:'AgileBA Practitioner', level:'Practitioner', checked:false,
 who:'Holders of AgileBA Foundation who want to show they can apply it.',
 eligibility:['AgileBA Foundation (or as specified by APMG)'],
 format:[['Format','Objective test questions based on a scenario (typical)'],['Duration','About 2.5 hours (typical)'],['Book','Open book: AgileBA Handbook (typical)'],['Pass mark','50% (typical; check the current APMG handbook)']],
 syllabus:[['Applying DSDM and agile BA to a scenario',['m23','c8']],['Requirements and user stories in context',['c6','c8']],['Stakeholders and workshops',['c3','c4']],['Prioritisation and timeboxing',['m23:4']]],
 plan:['Work through the Mobile Banking project as if it were a DSDM project','Do the practical outputs for modules 6 and 8','Take the scenario mock with the handbook beside you'],
 mock:{n:40, min:75, pass:50, tags:['agileba','scenario'], mix:0.7},
 tips:['Open book is not “no study”: tab the handbook for roles, products and MoSCoW','Read the scenario carefully. Answers must fit that situation']},
{id:'pmi-pba', body:'PMI', name:'PMI Professional in Business Analysis (PMI-PBA)', short:'PMI-PBA', level:'Practitioner', checked:true,
 who:'Experienced BAs, and project professionals who do significant BA work.',
 eligibility:['35 contact hours of business analysis education','Business analysis experience; the amount depends on your education (see PMI handbook)','Maintain with 60 PDUs every 3 years'],
 format:[['Questions','200 multiple choice'],['Duration','4 hours'],['Domains','Needs Assessment 18% · Planning 22% · Analysis 35% · Traceability and Monitoring 15% · Evaluation 10%'],['Practice mock here','100 questions · 120 minutes · target 70% (half length)']],
 syllabus:[['Needs Assessment',['c2','m25:1']],['Planning',['c3','m25:2']],['Analysis',['c5','c6','c7','m25:3']],['Traceability and Monitoring',['c9','m25:4']],['Evaluation',['c11','c12']]],
 plan:['Weeks 1–2: PMI module and course modules 2–3','Weeks 3–5: Modules 5–7 (Analysis is 35%)','Week 6: Modules 9, 11, 12','Weeks 7–8: Flashcards (PMI deck), full-length timed practice'],
 mock:{n:100, min:120, pass:70, tags:['pmi','scenario'], mix:0.5},
 tips:['PMI answers favour proactive, collaborative, process-following actions','Use PMI terms: situation statement, product scope, requirements management plan','Stamina matters: practise long sessions']}
];

// Mark scenario questions
QUIZ.forEach(q => { if (/^Scenario:/.test(q.q)) q.t.push('scenario'); });

// BCS Diploma-style oral questions (practice)
window.ORAL = [
{q:'What is the role of a business analyst, and how does it differ from a project manager?', p:['BA focuses on the need, requirements and value; PM on delivering to time, cost and scope','BA owns product scope; PM owns project scope','They are partners: give an example of working together','Mention the BA’s strategic and holistic contribution (POPIT)']},
{q:'Explain POPIT and how you would use it on a project.', p:['People, Organisation, Processes, Information, Technology','Use for gap analysis between AS-IS and TO-BE','Use for change impact assessment','Example: CRM needed training, ownership policy and process change, not just software']},
{q:'Describe the BCS business analysis process model.', p:['Investigate situation, consider perspectives, analyse needs, evaluate options, define requirements','Iterative, not strictly sequential','Name techniques at each stage','Link to a real example']},
{q:'How would you handle conflicting requirements from two senior stakeholders?', p:['Understand the interests behind the positions','Use objective criteria: objectives, data, cost','Generate options that meet both; facilitate','Escalate to the decision-maker with options if needed; document the decision']},
{q:'Which techniques would you use to investigate a situation where staff are reluctant to talk?', p:['Build trust; explain purpose and confidentiality','Observation, shadowing, document analysis, activity sampling','Anonymous surveys','Triangulate findings']},
{q:'Explain the difference between business requirements and solution requirements, with examples.', p:['Business: goals and outcomes (increase conversion 4 points)','Solution: functional (auto-assign leads) and non-functional (pages under 2 seconds)','Traceability between them','Transition requirements as a third type']},
{q:'How do you make sure requirements are of good quality?', p:['Quality criteria: clear, testable, unambiguous, prioritised, traceable','Requirements catalogue with source and rationale','Reviews and walkthroughs; validation with stakeholders','Acceptance criteria for each']},
{q:'How would you build a business case, and which investment appraisal techniques might you use?', p:['Options including do nothing','Costs and benefits, tangible and intangible; risks','Payback, NPV/DCF, IRR and their strengths and weaknesses','Sensitivity analysis and assumptions']},
{q:'What is a Business Activity Model and how does it differ from a process model?', p:['BAM: logical activities needed (what), from the root definition','Plan, enable, do, monitor, control','Process model: who does what and in what sequence (how)','Comparing BAM with reality reveals gaps']},
{q:'How do you manage changes to baselined requirements?', p:['Change request, impact analysis, decision by an authorised body','Update the baseline and traceability','Communicate the change','Agile: reprioritise in the backlog with the Product Owner']},
{q:'How would you plan business acceptance testing?', p:['Acceptance criteria and plan: scope, entry and exit criteria, roles, data, environment','Realistic end-to-end scenarios by business users','Defect severity and triage','Sign-off by the accountable business owner']},
{q:'What is benefits management, and who owns benefits?', p:['Identify, plan, track, realise and review benefits','Measures, baselines and targets','Business owners, not the project','Post-implementation review']},
{q:'How would you approach business analysis on an agile project?', p:['Just enough, just in time','Vision, story map, backlog refinement, acceptance criteria','Support the Product Owner or Business Ambassadors','Keep the holistic view and value focus']},
{q:'Tell us about a time your analysis changed a decision.', p:['Situation and task','What analysis you did and the evidence','How you presented it','The result, with numbers']},
{q:'How do you decide which elicitation technique to use?', p:['Consider the objective, stakeholders, their availability and location','Type of knowledge: tacit needs observation; opinions suit surveys','Time and budget','Combine techniques and triangulate']}
];

// Flashcard decks (front, back)
window.DECKS = {
 models:{name:'Models and frameworks', cards:[
  ['POPIT','People, Organisation, Processes, Information, Technology: the holistic view of change'],['MOST','Mission, Objectives, Strategy, Tactics: internal strategic analysis'],['PESTLE','Political, Economic, Social, Technological, Legal, Environmental: external analysis'],['SWOT','Strengths and weaknesses (internal); opportunities and threats (external)'],['Porter’s Five Forces','Rivalry, new entrants, substitutes, buyer power, supplier power'],['Balanced Scorecard perspectives','Financial · Customer · Internal business process · Learning and growth'],['CSF vs KPI','A CSF is an area where you must perform well; a KPI is a measure with a target that tracks it'],['CATWOE','Customer, Actor, Transformation, Worldview, Owner, Environment'],['BAM activity types','Plan, enable, do, monitor, control'],['BCS BA process model','Investigate situation → consider perspectives → analyse needs → evaluate options → define requirements'],['BCS requirement categories','General · Technical · Functional · Non-functional'],['Requirements engineering framework','Elicitation → analysis → validation (plus documentation and management)'],['BACCM','Change, Need, Solution, Stakeholder, Value, Context'],['IIBA requirements classification','Business · Stakeholder · Solution (functional, non-functional) · Transition'],['MoSCoW','Must, Should, Could, Won’t have (this time)'],['INVEST','Independent, Negotiable, Valuable, Estimable, Small, Testable'],['SMART','Specific, Measurable, Achievable, Relevant, Time-bound'],['RACI','Responsible, Accountable, Consulted, Informed'],['TELOS','Technical, Economic, Legal, Operational, Scheduling feasibility'],['ADKAR','Awareness, Desire, Knowledge, Ability, Reinforcement'],['DMAIC','Define, Measure, Analyse, Improve, Control'],['7 Rs (cloud)','Retire, Retain, Rehost, Relocate, Replatform, Refactor, Repurchase'],['Purpose alignment model','Differentiating (invest) · Parity (keep up) · Partner · Who cares? (minimise)'],['Situation statement (PMI)','Problem of a has the effect of b with the impact of c'],['Kano','Basic (expected) · Performance (more is better) · Delighters'],['NPV','Sum of discounted net cash flows; above 0 means value is created'],['Payback','Time until cumulative net cash flow reaches 0'],['RTO vs RPO','RTO: maximum downtime · RPO: maximum data loss (time)']]},
 babok:{name:'BABOK tasks → knowledge area', cards:[
  ['Plan Business Analysis Approach','BA Planning and Monitoring'],['Plan Stakeholder Engagement','BA Planning and Monitoring'],['Plan Business Analysis Governance','BA Planning and Monitoring'],['Plan BA Information Management','BA Planning and Monitoring'],['Identify BA Performance Improvements','BA Planning and Monitoring'],
  ['Prepare for Elicitation','Elicitation and Collaboration'],['Conduct Elicitation','Elicitation and Collaboration'],['Confirm Elicitation Results','Elicitation and Collaboration'],['Communicate BA Information','Elicitation and Collaboration'],['Manage Stakeholder Collaboration','Elicitation and Collaboration'],
  ['Trace Requirements','Requirements Life Cycle Management'],['Maintain Requirements','Requirements Life Cycle Management'],['Prioritise Requirements','Requirements Life Cycle Management'],['Assess Requirements Changes','Requirements Life Cycle Management'],['Approve Requirements','Requirements Life Cycle Management'],
  ['Analyse Current State','Strategy Analysis'],['Define Future State','Strategy Analysis'],['Assess Risks','Strategy Analysis'],['Define Change Strategy','Strategy Analysis'],
  ['Specify and Model Requirements','RADD'],['Verify Requirements','RADD'],['Validate Requirements','RADD'],['Define Requirements Architecture','RADD'],['Define Design Options','RADD'],['Analyse Potential Value and Recommend Solution','RADD'],
  ['Measure Solution Performance','Solution Evaluation'],['Analyse Performance Measures','Solution Evaluation'],['Assess Solution Limitations','Solution Evaluation'],['Assess Enterprise Limitations','Solution Evaluation'],['Recommend Actions to Increase Solution Value','Solution Evaluation']]},
 techniques:{name:'BABOK techniques', cards: (window.BABOK_TECHS || []).map(t => [t[0], t[1]])},
 dsdm:{name:'DSDM / AgileBA', cards:[
  ['DSDM principles (8)','Focus on the business need · Deliver on time · Collaborate · Never compromise quality · Build incrementally from firm foundations · Develop iteratively · Communicate continuously and clearly · Demonstrate control'],['DSDM lifecycle','Pre-Project → Feasibility → Foundations → Evolutionary Development → Deployment → Post-Project'],['Fixed in DSDM','Time, cost and quality; features flex'],['MUST','Minimum Usable SubseT'],['Must Have effort limit','About 60%'],['Main contingency','Could Haves (about 20%)'],['PRL baselined','End of Foundations'],['Benefits Assessment','Post-Project'],['Structured timebox','Kick-off → Investigation → Refinement → Consolidation → Close-out'],['Deployment steps','Assemble → Review → Deploy'],['Business Visionary','Owns and communicates the business vision'],['Business Ambassador','Day-to-day business decision-maker in the team'],['Technical Coordinator','Technical authority for the solution'],['Business Analyst (DSDM)','Facilitates the relationship between business and technical roles'],['Workshop Owner','Owns the workshop objective and outcome'],['Workshop Facilitator','Neutral; manages process, not content']]},
 pmi:{name:'PMI-PBA', cards:[
  ['PMI-PBA domains','Needs Assessment 18% · Planning 22% · Analysis 35% · Traceability and Monitoring 15% · Evaluation 10%'],['PMI-PBA exam','200 questions, 4 hours'],['Eligibility hours','35 contact hours of BA education'],['Product vs project scope','Product: features and functions (BA) · Project: work to deliver (PM)'],['Requirements management plan','How requirements are traced, prioritised, approved and changed'],['Delphi','Anonymous rounds of expert input until they converge'],['Real options','Delay commitment until the last responsible moment'],['Feature injection','Identify value → inject features → spot examples'],['Interrelationship diagram','Most outgoing arrows = key driver'],['Salience model','Power, legitimacy, urgency'],['Traceability relationships','Derive, depend, satisfy, validate, implement'],['Evaluation domain','Compare results with acceptance criteria; support go/no-go; long-term value']]}
};

window.EXAM_TECHNIQUE = [
['Before the exam','Read the official candidate handbook: format, timing, ID and rules. Take at least two timed mocks. Know your weakest areas from mock results.'],
['Reading questions','Find the key words: BEST, FIRST, NOT, MOST likely. In scenario questions, identify the knowledge area or phase first, then the best next step.'],
['Choosing answers','Eliminate clearly wrong options. Between two plausible answers, choose the one that follows good BA practice: evidence, stakeholders, process.'],
['Time management','Work out minutes per question (for example BCS Foundation 1.5 min, PMI-PBA 1.2 min). Flag and move on, and come back at the end.'],
['Open-book exams','Tab the handbook for roles, products and techniques. Don’t look up every answer; use the book to confirm.'],
['Oral exams','Structure answers: define, explain, give an example. It is fine to pause. Use your own projects or the app’s practical outputs as examples.']
];

window.GLOSSARY = [
['Acceptance criteria','Conditions a story/requirement must satisfy to be accepted; often written in Gherkin (Given/When/Then).'],
['AS-IS / Current state','How a process or system works today.'],
['Assumption','Something believed true but not verified; must be logged and validated.'],
['BABOK®','IIBA’s Guide to the Business Analysis Body of Knowledge.'],
['BACCM™','Business Analysis Core Concept Model: Change, Need, Solution, Stakeholder, Value, Context.'],
['Backlog','Ordered list of work items (epics, stories, defects) for a product.'],
['Baseline','An approved version of requirements used as a reference for change control.'],
['Benefits realisation','Measuring and managing that expected benefits are actually achieved.'],
['BPMN','Business Process Model and Notation – standard for process diagrams.'],
['BRD','Business Requirements Document.'],
['Business case','Justification for an initiative: options, costs, benefits, risks and recommendation.'],
['Business rule','A policy or constraint that governs behaviour (e.g. discount > 10% needs approval).'],
['CAPEX / OPEX','Capital expenditure (assets) vs operating expenditure (ongoing costs).'],
['Change request (CR)','Formal proposal to change a baselined requirement or scope.'],
['CMDB','Configuration Management Database – inventory of IT assets and relationships.'],
['Constraint','A limitation on the solution (budget, time, technology, regulation).'],
['Context diagram','Diagram showing a system and the external entities it exchanges data with.'],
['COTS','Commercial Off-The-Shelf software.'],
['CRM','Customer Relationship Management – system and practice for managing customer interactions.'],
['Cutover','The planned switch from old to new system/service.'],
['Data dictionary','Definitions of data elements: name, type, format, rules, source.'],
['Definition of Done (DoD)','Shared checklist a story must meet to be considered complete.'],
['Definition of Ready (DoR)','Criteria a story must meet before being taken into a sprint.'],
['DPIA','Data Protection Impact Assessment (GDPR).'],
['Elicitation','Drawing out information from stakeholders and other sources.'],
['Epic','A large user story that is split into smaller stories.'],
['ERD','Entity Relationship Diagram.'],
['FinOps','Practice of financial accountability for variable cloud spend.'],
['Functional requirement','What a system must do (behaviour, functions).'],
['Gap analysis','Comparison of current and future states to identify needed changes.'],
['Gherkin','Given/When/Then syntax for acceptance criteria.'],
['Hypercare','Period of enhanced support immediately after go-live.'],
['IaaS / PaaS / SaaS','Infrastructure, Platform and Software as a Service – cloud service models.'],
['Impact analysis','Assessing the effects of a proposed change.'],
['INVEST','Independent, Negotiable, Valuable, Estimable, Small, Testable – user story qualities.'],
['IRR','Internal Rate of Return – discount rate where NPV = 0.'],
['ITT','Invitation to Tender.'],
['ITSM','IT Service Management (e.g. ITIL processes and tools).'],
['Kano model','Classifies features as basic, performance or delighters.'],
['KPI','Key Performance Indicator.'],
['Landing zone','Pre-configured, secure cloud environment (identity, network, policies) ready for workloads.'],
['MEAT','Most Economically Advantageous Tender.'],
['MoSCoW','Must, Should, Could, Won’t – prioritisation technique.'],
['MVP','Minimum Viable Product – smallest release that delivers value and learning.'],
['Non-functional requirement','Quality attribute: performance, security, availability, usability etc.'],
['NPV','Net Present Value – sum of discounted future cash flows minus investment.'],
['Payback period','Time for cumulative benefits to equal cumulative costs.'],
['PESTLE','Political, Economic, Social, Technological, Legal, Environmental analysis.'],
['PIR','Post-Implementation Review.'],
['Power/Interest grid','Stakeholder analysis matrix guiding engagement strategy.'],
['Process map','Visual representation of a sequence of activities.'],
['Product Owner','Agile role accountable for maximising product value and the backlog.'],
['RACI','Responsible, Accountable, Consulted, Informed matrix.'],
['RAID log','Risks, Assumptions, Issues, Dependencies log.'],
['RFI / RFP / RFQ','Request for Information / Proposal / Quotation.'],
['ROI','Return on Investment = (benefits − costs) ÷ costs.'],
['RPO','Recovery Point Objective – maximum acceptable data loss measured in time.'],
['RTM','Requirements Traceability Matrix.'],
['RTO','Recovery Time Objective – maximum acceptable time to restore service.'],
['SIAM','Service Integration and Management – managing multiple IT suppliers as one service.'],
['SIPOC','Suppliers, Inputs, Process, Outputs, Customers.'],
['SLA','Service Level Agreement – measurable service commitments.'],
['SME','Subject Matter Expert (or Small/Medium Enterprise in procurement).'],
['SMART','Specific, Measurable, Achievable, Relevant, Time-bound.'],
['SoW','Statement of Work.'],
['Sponsor / SRO','Senior person who owns the business case and is accountable for outcomes.'],
['Stakeholder','Individual or group with a relationship to the change, need or solution.'],
['Standstill period','Mandatory pause between award notice and contract signature in public procurement.'],
['Story map','Visual arrangement of user stories by activity and priority.'],
['SWOT','Strengths, Weaknesses, Opportunities, Threats.'],
['TCO','Total Cost of Ownership over the solution’s life.'],
['TO-BE / Future state','How a process or system will work after the change.'],
['Traceability','Ability to link requirements to sources, designs, tests and other requirements.'],
['Transition requirement','Temporary capability needed to move from current to future state.'],
['TUPE','UK regulations protecting employees when a service transfers to a new provider.'],
['UAT','User Acceptance Testing.'],
['Use case','Description of how an actor interacts with a system to achieve a goal.'],
['User story','Short statement of a need: As a… I want… so that…'],
['Validation','Confirming requirements deliver value and meet the business need.'],
['Verification','Confirming requirements are well-formed, consistent and testable.'],
['WSJF','Weighted Shortest Job First = Cost of Delay ÷ Job Size.'],
['XLA','Experience Level Agreement – measures user experience rather than technical outputs.'],
['7 Rs','Cloud migration strategies: Retire, Retain, Rehost, Relocate, Replatform, Refactor, Repurchase.']
];

window.TEMPLATES = [
{t:'Problem Statement', b:`The problem of [describe problem]
affects [stakeholders],
the impact of which is [quantified impact].
A successful solution would [benefits / outcomes].`},
{t:'SMART Objective', b:`[Verb] [metric] from [baseline] to [target]
by [date / timeframe] for [scope],
measured by [data source], owned by [role].`},
{t:'User Story + Acceptance Criteria', b:`ID: US-___
As a [role]
I want [capability]
So that [benefit]

Acceptance criteria:
Scenario: [name]
  Given [context]
  And [more context]
  When [action / event]
  Then [expected outcome]

Notes / business rules:
Priority (MoSCoW):      Estimate:
Linked requirement(s):`},
{t:'Functional Requirement', b:`ID: FR-[AREA]-###
Statement: The system shall [verb] [object] [condition/constraint].
Rationale:
Source (stakeholder / document):
Priority: Must / Should / Could / Won't
Acceptance criteria / fit criterion:
Dependencies:
Status: Draft / Reviewed / Approved / Implemented / Verified`},
{t:'Non-Functional Requirement', b:`ID: NFR-[CATEGORY]-##
Category: Performance / Availability / Security / Usability / Compliance / DR
Statement: [Quality] shall be [measurable target] under [conditions].
Measurement method:
Priority:
Example: Search results shall be returned in ≤ 2 s for 95% of
requests with 500 concurrent users, measured by load test.`},
{t:'Use Case Specification', b:`ID / Name: UC-## [Verb Noun]
Primary actor:
Secondary actors:
Preconditions:
Trigger:
Main success scenario:
  1.
  2.
  3.
Alternative flows:
  2a.
Exceptions:
Postconditions:
Business rules:
Non-functional notes:`},
{t:'Interview Plan', b:`Interviewee / role:
Date / location:
Objective:
Background read:
Questions:
  1. (Open) Walk me through...
  2. (Probing) What happens when...
  3. (Pain) What frustrates you most about...
  4. (Future) If you could change one thing...
  5. (Data) How often / how many...
Documents to request:
Follow-up actions:`},
{t:'Workshop Agenda', b:`Title:
Objective / outputs:
Participants & roles (facilitator, scribe, SMEs):
Pre-reads:
Agenda:
  00:00 Welcome, objectives, ground rules
  00:10 Review current state
  00:40 Design future state
  01:25 Break
  01:40 Business rules & exceptions
  02:10 Decisions, actions, parking lot
  02:30 Close
Materials:`},
{t:'Stakeholder Register', b:`Name | Role | Interest | Influence (H/M/L) | Impact (H/M/L)
| Attitude (+/0/-) | Engagement strategy | Comms frequency | Owner`},
{t:'Requirements Traceability Matrix', b:`Req ID | Description | Objective | Source | Priority
| Design ref | Build ref (story) | Test case ID | Test status | Comments`},
{t:'Change Request', b:`CR ID:            Date raised:
Requested by:
Description of change:
Reason / benefit:
Requirements affected:
Impact – Scope:  Time:  Cost:  Risk:  Quality:
Options considered:
Recommendation:
Decision (Approve / Reject / Defer):  By:  Date:`},
{t:'Risk Register Entry', b:`Risk ID:
Description: There is a risk that [event] caused by [cause],
             resulting in [impact].
Likelihood (1-5):   Impact (1-5):   Score:
Response: Avoid / Reduce / Transfer / Accept
Actions:
Owner:            Review date:`},
{t:'UAT Test Scenario', b:`UAT ID:            Requirement(s):
Scenario:
Preconditions / test data:
Steps:
  1.
  2.
Expected result:
Actual result:
Pass / Fail:      Defect ID:    Severity:
Tester:           Date:`},
{t:'Tender Quality Question', b:`Question Q#: [title]   Weighting: __%   Max words: ___
Please describe how you will [outcome], including:
  a) [aspect 1]
  b) [aspect 2]
  c) evidence from comparable contracts
Linked requirements: [IDs]
Evaluator guidance – a score of 5 will demonstrate: ...
                     a score of 3 will demonstrate: ...`},
{t:'Cloud Application Assessment', b:`Application:        Owner:
Business criticality (Tier 1/2/3):
Users / locations:
Tech stack (OS, DB, middleware):
Data volume & classification:
Dependencies (upstream / downstream):
Licensing constraints:
RTO / RPO required:
Peak periods / freeze windows:
Proposed 7R strategy & rationale:
Target wave:
Risks / notes:`}
];

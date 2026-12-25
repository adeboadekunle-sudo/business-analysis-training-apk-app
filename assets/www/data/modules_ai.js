// AI modules: Prompting for BAs (m20) and AI Engineering for BAs (m21)
MODULES.push({
  id:'m20', icon:'💬', title:'Prompting & AI for Business Analysts', level:'All levels', mins:45,
  summary:'How large language models work, how to write effective prompts, a ready-made BA prompt library, and how to check and use AI output responsibly.',
  lessons:[
{title:'How Large Language Models Work', html:`
<p>A <b>large language model (LLM)</b> is an AI model trained on very large amounts of text to predict the next piece of text. Through that training it learns language, facts, reasoning patterns and formats. Generative AI assistants and chatbots are built on LLMs.</p>
<h4>Key concepts</h4>
${T(['Concept','What it means','Why a BA should care'],[
['Token','A chunk of text (roughly ¾ of an English word). Models read and write tokens','Cost, speed and limits are measured in tokens'],
['Context window','The maximum tokens the model can consider at once (prompt + documents + answer)','Very long documents may need splitting or retrieval'],
['Probabilistic output','The model picks likely next tokens; the same prompt can give different answers','Expect variation; test with several runs'],
['Temperature','A setting for randomness: low = focused and repeatable, high = more creative','Low for extraction and analysis; higher for brainstorming'],
['Training cutoff','The model only “knows” what was in its training data up to a date','Give it current facts yourself; don’t rely on its memory for recent events'],
['Hallucination','Confident but false output (invented facts, numbers, references)','Always verify facts, figures and quotes'],
['System prompt','Standing instructions set by the application, applied to every conversation','Where an AI product’s rules, tone and boundaries live']])}
<div class="callout tip"><b>Mental model</b>Treat an LLM like a very fast, well-read new colleague who has no knowledge of your organisation, can’t see anything you don’t show it, and sometimes guesses. Brief it well and check its work.</div>
<h4>What LLMs are good and bad at</h4>
<div class="grid2"><div class="card small"><b>Good at</b><ul><li>Summarising and restructuring text</li><li>Drafting (stories, emails, documents)</li><li>Classifying and extracting</li><li>Generating options and questions</li><li>Explaining concepts and code</li><li>Spotting gaps and inconsistencies</li></ul></div>
<div class="card small"><b>Weak at, without help</b><ul><li>Exact arithmetic over many numbers</li><li>Facts after its training cutoff</li><li>Your organisation’s context and politics</li><li>Guaranteed consistency</li><li>Knowing when it is wrong</li><li>Accountability (that stays with you)</li></ul></div></div>`},
{title:'Anatomy of a Good Prompt', html:`
<p>Most poor AI output comes from a poor brief. A strong prompt has these parts:</p>
${T(['Part','Purpose','Example'],[
['Role / perspective','Sets expertise and tone','“You are an experienced business analyst in UK retail banking.”'],
['Context','Background the model can’t know','“We are replacing a CRM for 52 users. Sales and service teams…”'],
['Task','The exact thing to do, with a clear verb','“Write user stories for the lead-assignment feature.”'],
['Input','The material to work on, clearly separated','Interview notes inside &lt;notes&gt; … &lt;/notes&gt; tags'],
['Constraints','Rules and boundaries','“Use only the notes. If something is unclear, list it as a question. UK English.”'],
['Output format','Structure you want back','“A table with columns: ID, Story, Acceptance criteria, Source quote.”'],
['Examples','Show what good looks like','One well-written story in your house style'],
['Success criteria','How to judge the answer','“Each story must be INVEST and testable.”']])}
<h4>Before and after</h4>
<div class="callout warn"><b>Weak prompt</b>“Write some requirements for a CRM.”</div>
<pre>You are a senior business analyst. Context: Brightwave sells and installs
solar panels and heat pumps. 28 sales reps track leads in spreadsheets;
18% of leads are never contacted.

Task: From the interview notes below, write functional requirements for
lead capture and assignment only.

Rules:
- Use only information in the notes. Do not invent volumes or rules.
- One requirement per line, using "The system shall…".
- Give each an ID (FR-LEAD-001…) and MoSCoW priority.
- After the table, list open questions and any assumptions you made.

Output: a table with columns ID | Requirement | Priority | Source (quote).

&lt;notes&gt;
[paste notes here]
&lt;/notes&gt;</pre>
<div class="callout tip"><b>Iterate</b>Prompting is a conversation. Review the first answer, then refine: “Split FR-LEAD-004 into two”, “Make the acceptance criteria measurable”, “What edge cases are missing?”</div>
<p>👉 Try the <b>Prompt builder</b> in the Tools tab.</p>`},
{title:'Prompting Techniques', html:`
${T(['Technique','How','BA example'],[
['Zero-shot','Just ask clearly, with no examples','“Summarise these workshop notes into decisions, actions and open issues.”'],
['Few-shot','Give 1–3 examples of the desired output','Show two user stories in your team’s format, then ask for more'],
['Delimiters / tags','Separate instructions from data with tags or headings','&lt;policy&gt;…&lt;/policy&gt; &lt;question&gt;…&lt;/question&gt;'],
['Ask it to think step by step','Request reasoning before the answer for complex analysis','“First list the stakeholders affected, then assess the impact on each, then recommend.”'],
['Decomposition / prompt chaining','Split a big job into steps, feeding each output into the next','1) extract facts → 2) draft requirements → 3) review against checklist'],
['Ask clarifying questions','Let the model ask before it answers','“Before drafting, ask me up to 5 questions about anything unclear.”'],
['Self-critique','Ask the model to review its own output against criteria','“Check each requirement for ambiguous words and rewrite any that fail.”'],
['Structured output','Request tables, JSON or a template','“Return JSON with fields id, title, priority, acceptanceCriteria[].”'],
['Persona / perspective switching','Review from different viewpoints','“Critique this BRD as the CFO, then as an IT security lead.”'],
['Grounding','Tell it to answer only from supplied sources and cite them','“Answer only from the attached contract. Quote the clause number for each point.”']])}
<h4>Reducing hallucinations</h4>
<ul><li>Provide the source material and say “use only this”</li><li>Give it permission to say “I don’t know” or “not in the notes”</li><li>Ask for quotes or references for each claim, then spot-check them</li><li>Do calculations in a spreadsheet, or ask for the working so you can verify it</li><li>Keep prompts specific: vague questions invite invented detail</li></ul>`},
{title:'BA Prompt Library', html:`
<p>Copy and adapt these prompts. Replace [brackets], and remove confidential details unless your organisation has approved the tool for that data.</p>
<details><summary>1. Prepare for a stakeholder interview</summary><div><pre>I am a BA preparing to interview [role] about [process/system].
Project goal: [goal]. What I already know: [summary].
Draft 15 interview questions grouped by: current process,
pain points, exceptions, data, future needs. Mix open and probing
questions. Avoid leading questions. Flag 3 sensitive topics to
approach carefully.</pre></div></details>
<details><summary>2. Turn workshop notes into tagged findings</summary><div><pre>Below are raw notes from a requirements workshop.
Classify every point as FACT, PAIN POINT, REQUIREMENT, BUSINESS RULE,
ASSUMPTION, ISSUE, DECISION or ACTION (with owner if stated).
Keep the participants' wording. Do not add anything not in the notes.
Output a table: Type | Statement | Who said it.
&lt;notes&gt;[paste]&lt;/notes&gt;</pre></div></details>
<details><summary>3. Write user stories with Gherkin acceptance criteria</summary><div><pre>Act as a senior agile BA. For the feature "[feature]" used by
[personas], write user stories that follow INVEST.
For each: "As a… I want… so that…", then 2–4 Gherkin scenarios
including at least one negative or edge case.
Business rules: [list]. Out of scope: [list].
Finish with a list of questions for the Product Owner.</pre></div></details>
<details><summary>4. Find ambiguity and gaps in requirements</summary><div><pre>Review these requirements as a strict requirements reviewer.
For each one: (a) flag ambiguous words, (b) say whether it is
testable, (c) propose a measurable rewrite.
Then list missing requirements you would expect for [system type],
including non-functional ones (security, performance,
accessibility, audit, data retention).
&lt;requirements&gt;[paste]&lt;/requirements&gt;</pre></div></details>
<details><summary>5. Describe a process as BPMN steps</summary><div><pre>Convert this process description into a BPMN-style outline:
lanes (roles), start event, tasks (verb + noun), gateways (as
questions with labelled outcomes), end events, and exceptions.
Then list 5 inefficiencies and suggest a TO-BE improvement for each.
&lt;process&gt;[paste]&lt;/process&gt;</pre></div></details>
<details><summary>6. Generate UAT scenarios</summary><div><pre>From these requirements and business rules, write UAT scenarios.
Use columns: ID | Requirement ID | Scenario | Preconditions/test data |
Steps | Expected result. Include boundary values and negative tests
for every numeric rule.
&lt;requirements&gt;[paste]&lt;/requirements&gt;</pre></div></details>
<details><summary>7. Draft SQL for data profiling</summary><div><pre>Table customers(id, name, email, postcode, created_at, country).
Write SQL (PostgreSQL) to: count nulls per column; find duplicate
customers by lower(email); list countries with non-standard
spellings; count records not updated in 3 years. Explain each query
in one sentence.</pre></div></details>
<details><summary>8. Stakeholder communication</summary><div><pre>Write a 150-word update for [audience] about [change].
Lead with what changes for them and when, then why, then where to
get help. Plain English, reading age 12, no jargon. Give two subject
line options.</pre></div></details>
<details><summary>9. Challenge a business case</summary><div><pre>Act as a sceptical finance director. Review this business case
summary. List the 10 weakest assumptions, what evidence would
strengthen each, and which 3 variables I should include in a
sensitivity analysis.
&lt;business_case&gt;[paste]&lt;/business_case&gt;</pre></div></details>`},
{title:'Verifying Output & Responsible Use', html:`
<h4>Verification checklist</h4>
<ul><li>☐ Facts, figures and names checked against the source</li><li>☐ Calculations re-done in a spreadsheet</li><li>☐ Quotes and references actually exist and say what is claimed</li><li>☐ Nothing invented that the stakeholders didn’t say</li><li>☐ Requirements are still traceable to a real source</li><li>☐ Tone and terminology fit your organisation</li><li>☐ Reviewed by a human with domain knowledge before sharing</li></ul>
<h4>Responsible use rules</h4>
${T(['Risk','Good practice'],[
['Confidential or personal data','Only use tools your organisation has approved for that class of data. Remove or mask names, customer details and commercial secrets otherwise'],
['Over-reliance','AI drafts; the BA decides. You remain accountable for every requirement you publish'],
['Bias','Check outputs for stereotypes or missing user groups (accessibility, age, language)'],
['Transparency','Follow your organisation’s policy on disclosing AI-assisted work'],
['Intellectual property','Respect licences and confidentiality of uploaded documents'],
['Stakeholder trust','Never replace real elicitation with AI-generated “requirements”. Use AI to prepare, organise and check, not to imagine what users need']])}
<div class="callout warn"><b>Golden rule</b>AI is excellent at speeding up analysis of information you have. It cannot replace talking to the people who do the work.</div>`}
  ]
});

MODULES.push({
  id:'m21', icon:'🧠', title:'AI Engineering for Business Analysts', level:'Advanced', mins:60,
  summary:'Analyse, specify and evaluate AI-powered solutions: LLM application architecture, RAG, agents, AI requirements, evaluation, guardrails, governance and cost.',
  lessons:[
{title:'The AI Solution Landscape', html:`
<p>BAs are increasingly asked to analyse AI projects. Start by knowing what kind of AI fits the problem.</p>
${T(['Type','What it does','Example use'],[
['Rules / automation','Fixed if-then logic','Invoice tolerance checks'],
['Classic machine learning','Learns patterns from labelled data to predict or classify','Churn prediction, fraud scoring, demand forecasting'],
['Generative AI (LLMs)','Understands and generates text, code and images','Drafting replies, summarising cases, extracting data from documents'],
['Retrieval-augmented generation (RAG)','LLM answers using your documents, retrieved at query time','Policy Q&amp;A for staff, customer help centre'],
['AI agents','LLM that plans and uses tools to complete multi-step tasks','Triage a ticket, look up the order, draft a refund for approval']])}
<h4>Anatomy of an LLM application</h4>
${FLOW(['User / trigger','Application logic','Prompt (system instructions + context + user input)','Model','Guardrails &amp; checks','Response / action','Logging &amp; feedback'])}
<h4>Is AI the right answer? Questions to ask</h4>
<ul><li>Is the task based on language, documents or judgement, where rules alone struggle?</li><li>Can we tolerate some errors, and is there a human check where errors are costly?</li><li>Do we have the content or data the AI needs, and the right to use it?</li><li>Can we measure “good” with a test set?</li><li>Would a simpler rule, form or process change solve it more cheaply?</li></ul>
<div class="callout tip"><b>Build vs buy</b>Options range from AI features inside existing products (CRM, ITSM, office suites), through configurable AI platforms, to custom applications built on model APIs. Assess them like any solution option: fit, cost, risk, data protection, vendor lock-in.</div>`},
{title:'Retrieval-Augmented Generation (RAG)', html:`
<p>An LLM doesn’t know your policies, products or contracts. <b>RAG</b> retrieves relevant passages from your content and gives them to the model with the question, so answers are grounded and can cite sources.</p>
<h4>How it works</h4>
${FLOW(['Collect documents','Split into chunks','Create embeddings (numeric meaning vectors)','Store in a vector index','User question → search for similar chunks','Model answers from the retrieved chunks, with citations'])}
<h4>Requirements the BA must capture</h4>
${T(['Area','Questions'],[
['Content scope','Which sources (intranet, policies, knowledge base, contracts)? Which are excluded?'],
['Ownership &amp; freshness','Who owns each source? How quickly must updates appear (e.g. within 24 hours)? Who removes outdated content?'],
['Access control','Must answers respect user permissions (HR documents visible only to HR)?'],
['Answer behaviour','Must it cite sources? What if no relevant content is found (say so, suggest a contact)?'],
['Quality','What accuracy is acceptable? Which questions form the test set?'],
['Content quality','Are documents current, consistent and well structured? Conflicting policies produce conflicting answers']])}
<div class="callout warn"><b>Garbage in, garbage out</b>Most RAG failures are content problems: outdated policies, duplicates, scanned PDFs without text, or answers spread across many documents. A content audit is often the BA’s most valuable early task.</div>`},
{title:'Agents & Tool Use', html:`
<p>An <b>agent</b> is an LLM that can decide which <b>tools</b> to call (search, database lookup, create ticket, send email) and loop until a goal is met. Tools are usually exposed through APIs; standards such as the Model Context Protocol (MCP) make connecting tools to models more consistent.</p>
${T(['Design','Description','When to use'],[
['Single prompt','One call, one answer','Summarise, classify, draft'],
['Workflow (chained steps)','Fixed sequence defined by developers, with LLM steps inside','Predictable processes, such as extract → validate → draft'],
['Agent','Model chooses steps and tools dynamically','Open-ended tasks with varied paths; needs stronger controls']])}
<h4>Example: service desk triage agent</h4>
<pre>Goal: Triage an incoming IT ticket
Tools: search_knowledge_base, get_user_devices, create_ticket,
       assign_queue, draft_reply (sending requires human approval)
Steps the agent may take:
 1. Read ticket → classify category & priority
 2. Search knowledge base for a known fix
 3. Look up user's devices
 4. Assign to the right queue; draft a reply with the fix
 5. Hand to a human agent if confidence is low or priority is P1</pre>
<h4>Controls the BA should specify</h4>
<ul><li><b>Least privilege</b>: which tools and data can the agent use? Read-only where possible</li><li><b>Human-in-the-loop</b>: which actions need approval (payments, emails to customers, deletions)?</li><li><b>Limits</b>: maximum steps, spend, time; stop conditions</li><li><b>Audit trail</b>: log every tool call, input and output</li><li><b>Escalation</b>: when and how to hand over to a human, with context</li></ul>`},
{title:'Requirements for AI Systems', html:`
<h4>AI use-case canvas</h4>
${T(['Field','Example: Customer email assistant'],[
['Problem / opportunity','Agents spend 40% of time writing replies to routine emails'],
['Users','14 service agents; customers indirectly'],
['AI task','Draft a reply and suggest a category, using the knowledge base and case history'],
['Human role','Agent reviews, edits and sends every reply (human-in-the-loop)'],
['Data needed','Knowledge base articles, case history, customer name and products'],
['Success measures','Handling time −30%; ≥ 80% of drafts sent with minor or no edits; CSAT not lower'],
['Risks','Wrong advice, tone, data leakage, over-trust by agents'],
['Fallback','If no confident draft, show relevant articles only']])}
<h4>User story for an AI feature</h4>
<div class="story">As a <b>service agent</b>, I want <b>a suggested reply drafted from the knowledge base</b>, so that <b>I can answer routine emails faster</b>.</div>
<pre>Acceptance criteria:
- Given a routine email covered by the knowledge base,
  the draft answers the question and cites the article(s) used.
- On the 200-email evaluation set, ≥ 85% of drafts are rated
  "correct and usable" by two senior agents.
- No draft includes personal data of anyone other than the customer.
- If no relevant article is found, no reply is drafted; the agent sees
  "No suggested reply – see related articles".
- Draft appears within 5 seconds for 95% of emails.</pre>
<div class="callout"><b>Key difference</b>AI acceptance criteria are often <b>statistical</b> (“≥ 85% on the evaluation set”) rather than pass/fail on one example, because outputs vary.</div>
<h4>AI-specific non-functional requirements</h4>
<p>Accuracy / groundedness targets · latency · cost per request · data residency and retention (are prompts stored or used for training?) · explainability (cite sources) · safety (refuse harmful or out-of-scope requests) · accessibility · monitoring and feedback · model and prompt version control.</p>`},
{title:'Evaluating AI: Building Evals', html:`
<p>You can’t tell whether an AI feature works by trying a few examples. You need an <b>evaluation set</b> (“evals”): representative inputs with expected outcomes, run every time the prompt, model or content changes.</p>
<h4>Steps</h4>
<ol><li>Collect 100–300 real, anonymised examples covering common, tricky and out-of-scope cases</li><li>Write the expected answer or criteria for each with subject-matter experts</li><li>Define metrics and pass thresholds</li><li>Run the system and score results (by rules, by humans, or using a model as a judge checked against humans)</li><li>Analyse failures by category; improve prompts, content or design; re-run</li><li>Keep the set as a regression suite</li></ol>
${T(['Metric','Meaning','Example target'],[
['Correctness','Answer matches expected outcome','≥ 90%'],
['Groundedness / faithfulness','Every claim is supported by the retrieved sources','≥ 95%'],
['Citation accuracy','Cited source actually contains the answer','≥ 95%'],
['Appropriate refusal','Declines out-of-scope or unsafe requests','≥ 98%'],
['Escalation accuracy','Hands over when it should','≥ 95%'],
['Tone / style','Matches brand and readability guidelines','Avg ≥ 4/5'],
['Latency / cost','Speed and cost per request','≤ 5 s; ≤ £0.02']])}
<h4>Failure analysis (example)</h4>
${T(['Failure category','Count (of 200)','Fix'],[['Outdated policy retrieved','9','Remove old versions; add effective-date metadata'],['Answer combined two policies wrongly','5','Prompt: answer per policy and state which applies'],['Missed escalation for complaints','4','Add complaint examples; explicit escalation rule'],['Too long','6','Output length limit in prompt']])}`},
{title:'Guardrails, Risk & Governance', html:`
<h4>Key AI risks</h4>
${T(['Risk','Description','Controls'],[
['Hallucination','Confident wrong answers','Grounding (RAG), citations, evals, human review for high-impact uses'],
['Prompt injection','Malicious text in emails or documents tries to override instructions (“ignore previous instructions…”)','Treat external content as data, not instructions; least-privilege tools; approval for actions; input and output filtering'],
['Data leakage','Sensitive data exposed to wrong users or third parties','Access control in retrieval, data masking, approved vendors and contracts, retention settings'],
['Bias &amp; fairness','Unequal outcomes for groups','Diverse test sets, fairness metrics, human oversight'],
['Over-reliance','Users stop checking','Training, UI cues (“AI draft – check before sending”), spot audits'],
['Model change','Vendor updates change behaviour','Pin versions where possible; re-run evals before upgrading']])}
<h4>Regulation &amp; standards to be aware of</h4>
<ul><li><b>EU AI Act</b>: risk-based tiers. Prohibited practices; <i>high-risk</i> systems (for example recruitment, credit scoring, access to essential services) need risk management, data governance, documentation, human oversight and more; <i>limited-risk</i> systems such as chatbots have transparency duties (tell people they are talking to AI)</li><li><b>UK GDPR</b>: lawful basis, DPIA for high-risk processing, rights around solely automated decisions with significant effects</li><li><b>ISO/IEC 42001</b>: AI management system standard</li><li><b>NIST AI Risk Management Framework</b>: Govern, Map, Measure, Manage</li><li>Sector rules (for example FCA Consumer Duty in UK financial services)</li></ul>
<div class="callout tip"><b>BA deliverables</b>AI use-case canvas · risk and impact assessment (with DPIA) · human oversight design · evaluation plan and results · model/system card (purpose, data, limitations, metrics) · monitoring plan.</div>`},
{title:'Cost, Operations & LLMOps', html:`
<h4>Estimating running cost</h4>
<p>Most model APIs charge per million tokens, with output tokens costing more than input. Prices vary by model and change often. The figures below are <i>illustrative only</i>.</p>
${T(['Assumption','Value'],[['Conversations per month','20,000'],['Model calls per conversation','6'],['Input tokens per call (instructions + retrieved context + history)','3,000'],['Output tokens per call','300'],['Illustrative price: input / output','£2.50 / £10.00 per million tokens']])}
<p>Input: 20,000 × 6 × 3,000 = 360M tokens × £2.50 = <b>£900</b><br>Output: 20,000 × 6 × 300 = 36M tokens × £10 = <b>£360</b><br><b>Total ≈ £1,260 per month (≈ £0.063 per conversation)</b>, before hosting, vector database, monitoring and staff costs.</p>
<h4>Cost and quality levers</h4>
<ul><li>Choose the smallest model that passes your evals; route only hard cases to larger models</li><li>Retrieve fewer, better chunks; trim conversation history</li><li>Use prompt caching for repeated long instructions where supported</li><li>Limit output length; batch non-urgent jobs</li></ul>
<h4>LLMOps: running AI in production</h4>
${T(['Practice','What it means'],[['Prompt and config versioning','Prompts are managed like code, with change control'],['Eval gates','No release unless evals pass thresholds'],['Monitoring','Quality samples, user feedback (👍/👎), latency, cost, errors, escalation rate'],['Feedback loop','Failed cases are added to the eval set and fixed'],['Incident process','How to switch off or fall back if the AI misbehaves'],['Benefits tracking','Measure the business KPIs, not just model metrics']])}
<div class="callout"><b>BA mindset</b>An AI feature is never “done”. Content changes, models change and user behaviour changes. Plan for continuous evaluation, exactly as you would plan benefits realisation.</div>`}
  ]
});

(function(){
  const order = ['m1','m2','m15','m3','m4','m5','m6','m16','m7','m19','m8','m17','m9','m18','m10','m11','m12','m13','m20','m21','m14'];
  MODULES.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
})();

QUIZ.push(
{c:'AI & Prompting',q:'A token is roughly…',o:['One sentence','About ¾ of an English word','One page','One character always'],a:1,w:'Costs and limits are measured in tokens.'},
{c:'AI & Prompting',q:'A “hallucination” is…',o:['A slow response','Confident but false output','A refusal','A training run'],a:1,w:'Always verify facts, figures and references.'},
{c:'AI & Prompting',q:'For consistent data extraction you should usually set temperature…',o:['High','Low','It doesn’t matter','To maximum'],a:1,w:'Low temperature = more focused, repeatable output.'},
{c:'AI & Prompting',q:'Giving the model 2–3 examples of the desired output is called…',o:['Zero-shot','Few-shot prompting','Fine-tuning','RAG'],a:1,w:'Examples show the format and quality you want.'},
{c:'AI & Prompting',q:'Why wrap pasted notes in tags like <notes>…</notes>?',o:['Decoration','To separate data from instructions clearly','To encrypt them','To reduce cost'],a:1,w:'Delimiters reduce confusion and help resist injected instructions.'},
{c:'AI & Prompting',q:'Which is the best way to reduce invented requirements from AI?',o:['Ask it to be creative','Tell it to use only the supplied notes and list unclear points as questions','Use a longer prompt with no source','Ask for more requirements'],a:1,w:'Grounding plus permission to say “not in the notes”.'},
{c:'AI & Prompting',q:'Who is accountable for requirements drafted with AI help?',o:['The AI vendor','The model','The BA who publishes them','Nobody'],a:2,w:'AI drafts; the human decides and is accountable.'},
{c:'AI & Prompting',q:'Splitting a large task into a sequence of prompts is called…',o:['Prompt chaining / decomposition','Temperature','Embedding','Tokenising'],a:0,w:'For example: extract facts → draft → review.'},
{c:'AI Engineering',q:'RAG stands for…',o:['Rapid Application Generation','Retrieval-Augmented Generation','Risk Assessment Grid','Requirements Analysis Guide'],a:1,w:'The model answers using retrieved passages from your content.'},
{c:'AI Engineering',q:'An embedding is…',o:['A numeric vector representing meaning, used for similarity search','A type of firewall','An image','A database table'],a:0,w:'Similar meanings have similar vectors.'},
{c:'AI Engineering',q:'The most common cause of poor RAG answers is…',o:['Too many users','Poor, outdated or conflicting source content','Dark mode','Short questions'],a:1,w:'Run a content audit early.'},
{c:'AI Engineering',q:'Prompt injection is…',o:['A faster prompt','Malicious text in inputs trying to override the system’s instructions','A cost-saving method','Fine-tuning'],a:1,w:'Treat external content as data; limit tool permissions; require approval for actions.'},
{c:'AI Engineering',q:'Acceptance criteria for AI features are often…',o:['Pass/fail on one example','Statistical, e.g. ≥ 85% correct on an evaluation set','Not needed','Written by the model'],a:1,w:'Outputs vary, so measure over a representative set.'},
{c:'AI Engineering',q:'An evaluation set (evals) should be re-run when…',o:['Never','Only at launch','The prompt, model or content changes','Once a year'],a:2,w:'Evals act as a regression suite.'},
{c:'AI Engineering',q:'Which agent action most needs human approval?',o:['Searching the knowledge base','Reading a ticket','Issuing a customer refund','Classifying a category'],a:2,w:'High-impact or irreversible actions need human-in-the-loop.'},
{c:'AI Engineering',q:'Under the EU AI Act, a customer-service chatbot typically has which duty?',o:['None','Transparency: tell users they are interacting with AI','It is prohibited','Full high-risk conformity'],a:1,w:'Limited-risk systems have transparency obligations.'},
{c:'AI Engineering',q:'20,000 conversations × 6 calls × 300 output tokens = how many output tokens?',o:['3.6M','36M','360M','6M'],a:1,w:'20,000 × 6 × 300 = 36,000,000.'},
{c:'AI Engineering',q:'“Groundedness” measures whether…',o:['The answer is short','Every claim is supported by the provided sources','The model is fast','Users liked it'],a:1,w:'Key metric for RAG systems.'},
{c:'AI Engineering',q:'ISO/IEC 42001 is a standard for…',o:['Information security','AI management systems','Quality management','Accessibility'],a:1,w:'It covers governance of AI across an organisation.'},
{c:'AI Engineering',q:'A good first cost lever for an LLM feature is…',o:['Always use the largest model','Use the smallest model that passes your evals','Remove evals','Increase output length'],a:1,w:'Route only hard cases to bigger models.'}
);

GLOSSARY.push(
['Agent (AI)','An LLM-based system that plans and calls tools to complete multi-step tasks.'],
['Context window','Maximum amount of text (tokens) a model can consider at once.'],
['Embedding','Numeric vector representing the meaning of text, used for similarity search.'],
['Evals','Evaluation sets and metrics used to test AI system quality repeatedly.'],
['EU AI Act','EU regulation classifying AI systems by risk with corresponding obligations.'],
['Few-shot prompting','Giving the model a few examples of the desired output.'],
['Fine-tuning','Further training a model on specific data to adapt its behaviour.'],
['Generative AI','AI that creates new content such as text, images or code.'],
['Groundedness','Degree to which an AI answer is supported by provided sources.'],
['Guardrails','Controls that constrain AI inputs, outputs and actions.'],
['Hallucination (AI)','Confident but incorrect or invented AI output.'],
['Human-in-the-loop','Design where a person reviews or approves AI outputs or actions.'],
['LLM','Large language model – AI trained on large text corpora to understand and generate language.'],
['LLMOps','Practices for deploying, monitoring and improving LLM applications.'],
['MCP','Model Context Protocol – an open standard for connecting AI models to tools and data.'],
['Prompt','The instructions and context given to an AI model.'],
['Prompt chaining','Breaking a task into sequential prompts where each output feeds the next.'],
['Prompt injection','Attack where malicious input text tries to override an AI system’s instructions.'],
['RAG','Retrieval-Augmented Generation – answering using retrieved passages from trusted content.'],
['System prompt','Standing instructions applied by an application to every AI conversation.'],
['Temperature','Model setting controlling randomness of output.'],
['Token','Unit of text processed by a language model (roughly ¾ of a word).'],
['Vector database','Store for embeddings that supports similarity search.']
);
GLOSSARY.sort((a,b)=>a[0].localeCompare(b[0]));

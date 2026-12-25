CASES.push({
  id:'bank', icon:'📱', color:'#BE185D', title:'Mobile Banking App',
  domain:'Financial services', level:'Intermediate',
  org:'Northbridge Building Society (fictional)',
  tagline:'Discover, design and deliver a new mobile banking app in Agile increments, within strict regulation.',
  facts:[['Your role','Product BA in a cross-functional squad'],['Customers','310,000 members; 35% use digital monthly'],['Team','Product Owner, BA, UX designer, 5 devs, 2 testers'],['Duration','Discovery 8 weeks; MVP in 6 sprints; then monthly releases'],['Regulation','FCA Consumer Duty, PSD2/SCA, UK GDPR, WCAG 2.2 AA'],['Key techniques','Personas, journey maps, story mapping, BDD, analytics']],
  phases:[
{title:'1. Context & Opportunity', html:`
<h3>Background</h3>
<p>Northbridge is a mutual with 42 branches. Its current app is a wrapper around the website: rated <b>2.8★</b>, logs users out after 3 minutes, and has no card controls. Younger members are leaving for app-only banks, and branch footfall has fallen 40% in 4 years.</p>
<h3>Evidence</h3>
${T(['Source','Insight'],[
['Call centre data','28% of 61k monthly calls are balance, transaction or card-block queries'],
['App store reviews (1,240)','Top themes: logouts, slow login, no Face ID, can’t freeze card'],
['Member survey (n = 2,900)','68% would use the app weekly “if it was good”'],
['Attrition analysis','Members under 35 close accounts at 3× the average rate'],
['Competitor benchmark','All major competitors offer biometrics, freeze card, notifications, savings pots']])}
<h3>Product vision</h3>
<div class="callout">For Northbridge members who want to manage their money on the go, <b>Northbridge App</b> is a secure mobile banking app that makes everyday banking effortless. Unlike our current app, it offers instant biometric login, real-time notifications and full card control, backed by human help when you need it.</div>
<h3>OKRs (first year)</h3>
<ul><li>Monthly active app users: 35% → 60% of members</li><li>App store rating: 2.8 → 4.5</li><li>Calls for balance, transaction and card queries: −40%</li><li>Under-35 attrition: −25%</li></ul>`},
{title:'2. Discovery Research', html:`
<h3>Research plan (8 weeks)</h3>
${T(['Method','Participants','Purpose'],[
['Member interviews (remote)','18 members across ages and needs','Goals, frustrations, money habits'],
['Contextual inquiry in branches','6 branches, 40 conversations','Why members still come in'],
['Call listening','120 recorded calls','What drives contact'],
['Analytics review','Web and app logs','Drop-off points, device mix'],
['Accessibility sessions','6 members with disabilities','Assistive technology needs'],
['Stakeholder interviews','Fraud, Compliance, Ops, IT, Marketing','Constraints and risks']])}
<h3>Personas</h3>
<div class="grid2">
<div class="card small"><b>“Busy Bilal”</b>, 34, shift nurse<br>Checks balance between shifts; hates being logged out; wants alerts before he goes overdrawn.</div>
<div class="card small"><b>“Careful Carol”</b>, 67, retired<br>Worried about scams; prefers branch; would use the app for balances if it felt safe and simple; uses large text.</div>
<div class="card small"><b>“Saver Sofia”</b>, 26, first-time-buyer saver<br>Wants savings goals and to see progress; compares rates in other apps.</div>
<div class="card small"><b>“Small-biz Sam”</b>, 45, sole trader<br>Separates business and personal; needs quick transfers and exportable statements.</div></div>
<h3>Key insight</h3>
<p>Members don’t want “more features”. They want <b>confidence and control</b>: know what they can spend, stop fraud instantly, reach a human quickly when worried.</p>`},
{title:'3. Journey Mapping', html:`
<h3>Journey: “I think my card has been stolen” (Careful Carol)</h3>
${T(['Stage','Notice','Act','Get help','Resolve'],[
['Doing','Sees an unknown £89 payment on statement','Calls the number on the back of card','Waits on hold; answers security questions','New card posted; disputes payment'],
['Thinking/feeling','😨 “Have I been scammed?”','😟 “It’s Sunday, will anyone answer?”','😡 22-minute wait','😐 7 days without card'],
['Pain points','Only sees it days later','Out-of-hours limited','Repeats details','No temporary card; refund unclear'],
['Opportunities','Real-time transaction alerts','Freeze card instantly in app','In-app chat with context, verified by biometrics','Dispute in app; track status; virtual card']])}
<h3>Opportunity prioritisation (impact vs effort)</h3>
<div class="matrix">
<div><b>High impact · Low effort</b>Biometric login · Freeze card · Push notifications</div>
<div><b>High impact · High effort</b>In-app chat · Dispute a transaction · Virtual cards</div>
<div><b>Low impact · Low effort</b>Dark mode · Custom account nicknames</div>
<div><b>Low impact · High effort</b>Spending analytics with AI categorisation (later)</div></div>`},
{title:'4. Story Map & MVP', html:`
<h3>User story map</h3>
${T(['Log in','See money','Move money','Control card','Get help'],[
['Biometric login','Balances (all accounts)','Transfer own accounts','Freeze / unfreeze','FAQs &amp; call-back'],
['PIN fallback','Transactions + pending','Pay existing payee','Report lost/stolen','Secure messages'],
['Device registration (SCA)','Push notifications','New payee + Confirmation of Payee','View PIN','—'],
['<i>— MVP (Release 1) —</i>','<i>—</i>','<i>—</i>','<i>—</i>','<i>—</i>'],
['Remember device 90 days','Search &amp; filter','Standing orders','Gambling block','In-app chat'],
['—','Statement download','Scheduled payments','Virtual card','Dispute a transaction'],
['—','Spending insights','Savings goals','Card limits','Co-browse']])}
<p>The MVP is the <b>thinnest slice across all activities</b> that delivers value and replaces the old app. Payments are in the MVP because 22% of old-app sessions were transfers.</p>
<h3>Release plan</h3>
${T(['Release','Theme','Target'],[['R1 – MVP (6 sprints)','Secure everyday banking','Replace the old app; 4.0★'],['R2 (+2 months)','Help &amp; protection','Chat, disputes, gambling block'],['R3 (+4 months)','Grow savings','Savings goals, round-ups, insights']])}`},
{title:'5. Stories, Rules & Acceptance Criteria', html:`
<div class="story"><b>US-104 Freeze my card</b><br>As a <b>member</b>, I want to freeze my debit card instantly in the app, so that nobody can use it if I misplace it.</div>
<pre>Scenario: Freeze an active card
  Given I am logged in and my card ending 4821 is Active
  When I tap "Freeze card" and confirm
  Then the card status is "Frozen" within 5 seconds
  And card payments, ATM withdrawals and online purchases are declined
  And Direct Debits and standing orders continue
  And I receive a push notification "Card 4821 frozen"

Scenario: Unfreeze requires strong authentication
  Given my card is Frozen
  When I tap "Unfreeze"
  Then I must re-authenticate with biometrics or PIN
  And the card becomes Active within 5 seconds

Scenario: Card processor unavailable
  Given the card processor API does not respond within 10 seconds
  When I tap "Freeze card"
  Then I see "We couldn't freeze your card. Call 0800 xxx (24/7)"
  And the incident is logged for operations</pre>
<h3>Business rules</h3>
<ul class="small"><li>BR-21: Available balance = cleared balance − pending debits + arranged overdraft</li><li>BR-30: New payee requires SCA + Confirmation of Payee (CoP) name check</li><li>BR-31: CoP “no match” → warn the member and require explicit confirmation; show scam warning</li><li>BR-40: Session times out after 5 minutes inactive (Compliance: risk-based)</li></ul>`},
{title:'6. Regulatory & Non-Functional', html:`
${T(['Area','Requirement','Source'],[
['Strong Customer Authentication','Two of: knowledge (PIN), possession (registered device), inherence (biometric) for login and payments','PSD2 / UK SCA-RTS'],
['Fraud &amp; scams','Confirmation of Payee; dynamic scam warnings; payment delay for high-risk new payees','PSR rules, APP fraud reimbursement'],
['Consumer Duty','Clear, jargon-free communications; test understanding with real customers; vulnerable-customer support','FCA Consumer Duty'],
['Accessibility','WCAG 2.2 AA; screen readers (TalkBack/VoiceOver); dynamic text to 200%','Equality Act; Consumer Duty'],
['Security','Certificate pinning; jailbreak/root detection; no sensitive data cached; OWASP MASVS L2','Internal policy'],
['Performance','Login ≤ 2 s; balances ≤ 1.5 s (95th percentile)','Product OKR'],
['Availability','99.9% excluding planned maintenance (max 2 h/month, 01:00–03:00)','Ops SLA'],
['Privacy','Analytics only with consent; data minimisation; DPIA','UK GDPR']])}
<div class="callout warn"><b>BA tip</b>Involve Compliance and Fraud from discovery, not at the end. Bring them into refinement for stories touching payments, and write compliance rules as testable acceptance criteria.</div>`},
{title:'7. Sprints & Delivery', html:`
${T(['Sprint','Goal','Done'],[
['1','Secure foundation','Device registration, PIN set-up, biometric login (behind feature flag)'],
['2','See my money','Accounts list, balances, transactions with pending'],
['3','Card control','Freeze/unfreeze, report lost, view PIN'],
['4','Move money (1)','Transfers between own accounts, pay existing payees'],
['5','Move money (2)','New payee + CoP + scam warnings; push notifications'],
['6','Hardening','Accessibility fixes, pen-test remediation, performance tuning']])}
<h3>BA rhythm in each sprint</h3>
<ul><li>Refinement twice a week: Three Amigos example mapping for upcoming stories</li><li>Keep a 1–2 sprint “ready” buffer</li><li>Update the rules catalogue and traceability (story → rule → regulation)</li><li>Join sprint review with member panel feedback; log insights</li></ul>
<h3>Velocity</h3>
<p>Average 34 points per sprint. MVP backlog was 198 points, so 6 sprints with a small buffer used for hardening.</p>`},
{title:'8. Beta, Launch & Testing', html:`
<h3>Testing approach</h3>
${T(['Type','Detail'],[['Automated','BDD scenarios run in CI on every build (412 scenarios)'],['Device lab','Top 20 devices covering 92% of members’ devices'],['Accessibility audit','External audit + 6 members with disabilities'],['Penetration test','CREST-certified; 2 high findings fixed before launch'],['Beta','1,500 members (staff + volunteers), 4 weeks'],['Operational readiness','Call-centre scripts, fraud monitoring, incident runbooks']])}
<h3>Launch strategy</h3>
<p>Phased rollout: 5% → 25% → 100% over 3 weeks with feature flags, watching crash rate (&lt; 0.5%), login success (&gt; 98%) and call volumes. The old app shows an upgrade prompt and is retired after 3 months.</p>`},
{title:'9. Measure & Iterate', html:`
${T(['Metric','Baseline','Target','6 months after','RAG'],[['Monthly active users (% members)','35%','60%','54%','🟠'],['App store rating','2.8','4.5','4.6','🟢'],['Calls: balance/card queries','17.1k/mo','−40%','−46%','🟢'],['Cards frozen in app (not via phone)','0','—','3,100/mo','🟢'],['Under-35 attrition','—','−25%','−18%','🟠'],['Crash-free sessions','—','99.5%','99.8%','🟢']])}
<h3>Insights → backlog</h3>
<ul><li>Funnel analysis: 31% drop-off at the new-payee step. Usability test showed the CoP warning wording was confusing. Rewrite tested with Careful Carol-type members and drop-off fell to 14%.</li><li>Most requested: savings goals → brought forward to R3</li></ul>
<div class="callout tip"><b>Lessons</b>Evidence-led discovery stopped the team building a “feature-rich” app nobody needed. Writing regulatory rules as acceptance criteria made compliance sign-off fast.</div>`}
  ],
  exercises:[
{q:'Write a user story with acceptance criteria for “push notification when a card payment is made”.', a:'As a member, I want a notification when my card is used, so that I can spot fraud immediately.<br>Given notifications are enabled, when a card payment is authorised, then within 10 seconds I receive “£{amount} at {merchant}” and tapping it opens the transaction. Given notifications are disabled, no notification is sent. Amounts are masked on the lock screen if “hide amounts” is on.'},
{q:'Which persona would you test the scam warning with, and why?', a:'“Careful Carol” (older, scam-anxious, lower digital confidence), plus members flagged as potentially vulnerable. Consumer Duty requires communications that customers understand, so test with those most at risk of harm.'},
{q:'The PO wants to add spending insights to the MVP. Release date is fixed. What do you do?', a:'Assess value against MVP goals (replacing the old app, confidence and control), effort and dependencies. Show the trade-off using the story map and velocity: what drops out if it comes in? Suggest an experiment (fake-door test) to measure demand. Agree the decision with the PO and record it.'},
{q:'Name the three SCA factor categories and give an app example of each.', a:'Knowledge: app PIN or passcode. Possession: registered device with a cryptographic key. Inherence: fingerprint or face biometric.'},
{q:'31% of users drop off at the new-payee step. How would you investigate?', a:'Look at funnel analytics by device, age and CoP result; session recordings where consented; usability testing with 5 representative members; call-centre contacts about payees; check error rates from the CoP service. Form hypotheses (confusing wording, CoP mismatches), test changes, and measure again (A/B test).'}
  ]
});

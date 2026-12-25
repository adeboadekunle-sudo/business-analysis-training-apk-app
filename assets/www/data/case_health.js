CASES.push({
  id:'health', icon:'🏥', color:'#0369A1', title:'Patient Booking & Digital Front Door',
  domain:'Healthcare (public sector)', level:'Intermediate',
  org:'Riverside Community Health Trust (fictional)',
  tagline:'Let patients book, change and cancel outpatient appointments online and cut missed appointments.',
  facts:[['Your role','Business Analyst in a multidisciplinary digital team'],['Volume','480,000 outpatient appointments a year, 22 clinics'],['Duration','Discovery 6 weeks → Alpha 8 weeks → Beta 6 months → Live'],['Budget','£1.1m over 2 years'],['Standards','Public-sector service standard, WCAG 2.2 AA, clinical safety (DCB0129/0160), information governance'],['Key techniques','User research, service blueprint, assisted digital, benefits case']],
  phases:[
{title:'1. Problem & Discovery', html:`
<h3>Background</h3>
<p>Patients receive appointment letters by post and must phone a central booking centre to change them. Phone lines open 9–5 and the average wait is 19 minutes. <b>8.9% of appointments are missed</b> (“did not attend”, DNA), costing an estimated £120 each in wasted clinical time.</p>
<h3>Discovery findings</h3>
${T(['Finding','Evidence'],[
['Patients can’t get through to rebook, so they just don’t come','Survey of 640 patients who missed appointments: 37% “couldn’t get through to change it”'],
['Letters arrive late or go to old addresses','12% of DNAs had a letter returned or sent fewer than 7 days before'],
['Clinics overbook to compensate for DNAs','Clinicians report overrunning clinics on days when everyone attends'],
['Some patients can’t or won’t go online','Older patients and those with learning disabilities or limited English rely on phone and family'],
['Booking staff spend 40% of time on simple changes','Call categorisation of 2,000 calls']])}
<div class="callout"><b>Problem statement</b>The problem of <i>appointment management only by post and phone</i> affects <i>patients, carers, clinicians and booking staff</i>, the impact of which is <i>an 8.9% DNA rate (~42,700 missed appointments, ~£5.1m wasted capacity per year) and long phone waits</i>. A successful solution would <i>let patients manage appointments easily through their preferred channel, with reminders</i>.</div>`},
{title:'2. Users & Stakeholders', html:`
${T(['Group','Needs / concerns'],[
['Patients (all ages)','See, change, cancel appointments anytime; reminders; plain English'],
['Carers / proxies','Manage appointments for someone else with permission'],
['Patients with access needs','Screen readers, easy read, interpreters, phone option kept'],
['Clinicians','Right patients in the right slots; protect urgent slots; clinical priority respected'],
['Booking centre staff (34)','Fewer simple calls; worry about job changes'],
['Clinic managers','Utilisation, DNA rates, fill cancelled slots'],
['Caldicott Guardian / IG lead','Confidentiality; identity verification'],
['Clinical Safety Officer','Hazards from wrong bookings or missed urgent appointments'],
['Patient Administration System (PAS) vendor','Integration capability, API limits']])}
<h3>Personas</h3>
<div class="grid2"><div class="card small"><b>Working parent Priya</b>, 39<br>Books for herself and her son; only free in the evening; wants to choose a time around school.</div>
<div class="card small"><b>Frank</b>, 81, lives alone<br>Hard of hearing; daughter helps; prefers letters plus a phone reminder.</div></div>
<div class="callout warn"><b>Assisted digital</b>Public services must not exclude people. Keep phone and face-to-face routes, and design the online service so staff can use it on behalf of patients.</div>`},
{title:'3. AS-IS & Service Blueprint', html:`
<h3>Service blueprint: changing an appointment (AS-IS)</h3>
${T(['Layer','Steps'],[
['Patient actions','Reads letter → calls number → waits 19 min → passes ID checks → agrees new date → waits for new letter'],
['Front-stage (visible staff)','Booking agent answers, verifies identity, searches PAS for slots, books'],
['Back-stage','Agent emails clinic if no slots; clinic secretary checks with consultant; calls patient back (avg 2 days)'],
['Support systems','Telephony, PAS (green-screen), letter print &amp; post (outsourced)'],
['Evidence','Letter (3–5 days by post)']])}
<h3>Pain points (patients and staff)</h3>
<ul><li>Only office-hours access; long waits</li><li>Cancelled slots not reused: freed capacity is lost</li><li>Agents use 3 systems; the PAS slot search is slow</li><li>No reminders: SMS only in 5 of 22 clinics</li></ul>`},
{title:'4. Alpha: Options & Prototypes', html:`
<h3>Options explored</h3>
${T(['Option','Pros','Cons'],[
['A. SMS reminders only','Quick, cheap, proven DNA reduction','Doesn’t solve rebooking'],
['B. Two-way SMS (reply to cancel)','Frees slots; simple for patients','Rebooking still by phone'],
['C. Online booking + two-way SMS + reminders <b>(recommended)</b>','Full self-service; reuse freed slots; 24/7','Integration with PAS; identity verification'],
['D. National patient app integration only','Reuses existing app','Not all patients use it; limited clinic coverage']])}
<h3>Prototypes tested (3 rounds, 24 users)</h3>
<ul><li>Round 1: login with reference number + date of birth vs national login. Users preferred a magic link via SMS for change and cancel</li><li>Round 2: “choose a new time”. Users wanted to see the next 5 available slots, not a calendar</li><li>Round 3: confirmation page. Users wanted directions, parking and “add to calendar”</li></ul>
<p>Alpha decision: proceed with Option C, starting in 3 high-DNA specialties (dermatology, physiotherapy, diabetes).</p>`},
{title:'5. Requirements & Rules', html:`
<h3>User needs → stories (extract)</h3>
<div class="story">As a <b>patient</b>, I need to <b>cancel an appointment I can’t attend</b> so that <b>someone else can use it and I don’t get discharged</b>.</div>
<div class="story">As a <b>clinic manager</b>, I need <b>cancelled slots offered to patients on the waiting list</b> so that <b>capacity isn’t wasted</b>.</div>
<div class="story">As a <b>carer</b>, I need to <b>manage appointments for my father with his consent</b> so that <b>I can arrange transport</b>.</div>
<h3>Business rules</h3>
${T(['ID','Rule'],[
['BR-01','Patients may self-rebook up to 2 times per referral; the third request goes to the booking team'],
['BR-02','Urgent (2-week-wait cancer) appointments cannot be self-rebooked beyond the target date; route to staff'],
['BR-03','Freed slots are offered first to patients on the same clinic’s waiting list by clinical priority, then by wait time'],
['BR-04','Reminders by SMS at 7 days and 2 days; letter if no mobile number'],
['BR-05','Self-service not shown for appointments flagged “interpreter required” or “transport booked” (staff handle those)']])}
<h3>Non-functional</h3>
<ul class="small"><li>WCAG 2.2 AA; content at reading age 9; tested with screen readers</li><li>Available 24/7, 99.5%; PAS integration degrades gracefully (view-only if PAS is down)</li><li>Data stays in UK; IG and DPIA approved; minimal personal data in SMS</li><li>Audit trail of every change (who, when, channel)</li></ul>`},
{title:'6. Clinical Safety & Information Governance', html:`
<h3>Hazard log (extract)</h3>
${T(['Hazard','Cause','Effect','Controls','Residual risk'],[
['Urgent patient delays own appointment','Self-rebook beyond clinical target','Delayed diagnosis','BR-02 block; staff alert; clinician review list','Low'],
['Appointment booked for wrong patient','Shared phone number in family','Missed care / privacy breach','Magic link + date of birth check; name shown before changes','Low'],
['SMS reveals sensitive info','Clinic name in SMS (e.g. sexual health)','Confidentiality breach','Generic sender and wording for sensitive specialties','Low'],
['PAS sync failure','API outage','Double-booking','Transaction confirmation; reconciliation job every 15 min; alerts','Medium → Low']])}
<p>The manufacturer (DCB0129) and the Trust (DCB0160) each complete a clinical safety case. The BA helps by mapping scenarios, rules and exception flows that feed the hazard workshops.</p>`},
{title:'7. Beta & Integration', html:`
<h3>Integration with PAS</h3>
${T(['Interface','Pattern','Notes'],[['Get appointments for a patient','REST API (FHIR Appointment)','Read on demand'],['Get available slots','REST API (FHIR Slot)','Filtered by clinic and appointment type'],['Book / cancel','REST API','Idempotent; confirmation returned'],['Appointment changes made in PAS','Events / messages','Triggers SMS update to patient'],['SMS gateway','Message API','Delivery receipts logged']])}
<h3>Private beta → public beta</h3>
<ul><li>Private beta: 3 clinics, 2,000 invited patients; feedback link on every page</li><li>Public beta: 12 clinics; booking staff trained to use the same service for phone callers</li><li>Weekly show-and-tells for clinicians and the booking team</li></ul>`},
{title:'8. Operational Change', html:`
<h3>Booking centre role redesign</h3>
<p>With simple changes moving online, booking staff focus on complex needs: interpreters, transport, vulnerable patients and waiting-list validation. No redundancies. Natural turnover covered the reduced headcount need.</p>
<h3>Readiness &amp; communication</h3>
<ul><li>Appointment letters redesigned with a QR code and a short web address</li><li>GP practices and the patient participation group briefed</li><li>Easy-read and 6 translated versions of guidance</li><li>Clinic reception scripts: “Next time you can change this online or by phone”</li></ul>`},
{title:'9. Outcomes', html:`
${T(['Measure','Baseline','Target','12 months live','RAG'],[['DNA rate','8.9%','6.5%','6.1%','🟢'],['Average phone wait','19 min','&lt; 5 min','4 min','🟢'],['Changes made online','0%','40%','52%','🟢'],['Freed slots reused','~10%','60%','64%','🟢'],['Patient satisfaction (online)','—','85%','91%','🟢'],['Accessibility issues open','—','0 critical','0 critical','🟢']])}
<p><b>Value</b>: 2.8 percentage points fewer DNAs × 480k appointments ≈ 13,400 appointments recovered ≈ <b>£1.6m</b> of capacity per year, used to cut waiting lists.</p>
<div class="callout tip"><b>Lessons</b>Testing with people who struggle (older, disabled, limited English) improved the service for everyone. Clinical safety was built in from Alpha, not bolted on.</div>`}
  ],
  exercises:[
{q:'Calculate the annual DNA count and wasted cost at baseline.', a:'480,000 × 8.9% = 42,720 DNAs. × £120 ≈ <b>£5.13m</b> per year.'},
{q:'Give two reasons a public service must keep a phone channel, and how the online service can still help.', a:'Legal duty not to discriminate (equality, accessibility) and digital exclusion (no device, skills, confidence or language). Staff can use the same online service on behalf of callers (assisted digital), which gives consistent rules and data.'},
{q:'Write a business rule plus an acceptance criterion protecting urgent cancer referrals.', a:'Rule: A patient on a 2-week-wait pathway cannot self-rebook to a date after their clinical target date. AC: Given an urgent appointment with target date 20 May, when the patient selects a slot on 22 May, then the slot is not offered, the patient sees “Please call us so we can find you an urgent appointment”, and the booking team receives an alert.'},
{q:'Identify one privacy hazard with SMS reminders and a control.', a:'Hazard: the SMS reveals a sensitive specialty (for example sexual health or mental health) to someone else who sees the phone. Control: generic sender and wording (“You have an appointment on 3 June at 10:00. Details: link”), with details only after verification.'},
{q:'What is a service blueprint, and how is it different from a journey map?', a:'A journey map shows the user’s experience (actions, emotions, pain points). A service blueprint adds the organisation’s front-stage and back-stage actions, support systems and evidence below the line of visibility. That reveals the operational causes of pain points.'}
  ]
});

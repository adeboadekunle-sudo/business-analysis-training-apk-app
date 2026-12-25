# Business Analysis Academy – Training App (Android and iOS)

Offline app for learning business analysis: a 12-module course with practical outputs, 28 topic modules,
8 end-to-end sample projects, video lectures with British English narration, skills framework, and exam
preparation aligned to BCS, IIBA, AgileBA and PMI-PBA. Android and iOS share the same content in `assets/www/`.

| Folder | What it is |
|---|---|
| `assets/www/` | The app itself: HTML, CSS, JavaScript and all course content (shared by Android and iOS) |
| `src/`, `res/`, `AndroidManifest.xml`, `build.sh` | Android app (Java WebView shell, icons, themes, build script) |
| `ios/` | iOS app: Xcode project, Swift sources, asset catalog. See [ios/README-iOS.md](ios/README-iOS.md) |
| `branding/` | Logo (SVG), 512px store icon, brand sheet |
| `.github/workflows/ios.yml` | Compiles the iOS app on a macOS runner on every push |

## Contents (v3.2)
- **Business analysis course (12 modules, following the module guide)**: BA foundations · Business needs and
  strategy · Planning BA work · Investigation and elicitation · Process and data analysis · Requirements
  engineering · Solution design · Agile business analysis · Requirements life cycle · Business case and benefits ·
  Delivery and acceptance · Solution evaluation. Each module has 6–16 units, a syllabus alignment table (BCS, IIBA,
  AgileBA, PMI) and a **practical output** (for example "Problem statement and options assessment"). Each output has
  steps, a form that saves as you type, a quality checklist and a worked example. The 12 outputs form a **portfolio**
  that can be copied or shared.
- **Topic library: 28 modules, 168 lessons.** New certification topics: BCS techniques (POPIT, MOST, Balanced
  Scorecard, the BCS process model, rich pictures, CATWOE and Business Activity Models, investigation techniques,
  requirements catalogue), DSDM / AgileBA (principles, lifecycle, roles, products, timeboxing, MoSCoW, workshops),
  the IIBA BABOK Guide in depth (30 tasks, 50 techniques, competencies, perspectives, Agile Extension, CBDA, CCA,
  CPOA), PMI business analysis (situation statement, purpose alignment, PMI techniques, planning, traceability,
  evaluation), solution design, benefits / acceptance / commercial awareness, and professional practice
  (frameworks compared, codes of conduct, evidence quality).
- **Exams**: guides for BCS Foundation, BCS International Diploma, IIBA ECBA, CCBA, CBAP and specialist certificates,
  AgileBA Foundation and Practitioner, and PMI-PBA. Each guide has format, eligibility, a syllabus map linked to the
  app, a study plan and tips. Also: timed mock exams in each style (flagging, question map, results by topic),
  258 practice questions, flashcards with spaced repetition (6 decks), BCS Diploma-style oral practice read aloud,
  exam technique, and a learning log for CPD / CDU / PDU hours (time logged automatically; shareable).
  Business Analysis Academy is independent and not endorsed by BCS, IIBA, APMG or PMI; practice questions are original.
- **Skills a BA needs**: 25 skills in 6 groups (analytical, communication and interpersonal, business and domain,
  technical and delivery, digital and AI, personal effectiveness). Each skill covers why it matters, what good looks
  like at Foundation, Practitioner and Expert level, step-by-step how to apply it, a worked example from one of the
  projects, common mistakes, practice activities and tools, with links to the modules that build it and the projects
  that apply it. Rate yourself on each skill to get a skills profile and the three skills to focus on next. Modules
  show "Skills you'll build" and projects show "Skills applied". Also available as a skills lecture series.
- **Reading tools on every lesson, course unit, project phase, skill and video lecture**: a text size bar
  (A− / slider / A+, 85–175%, remembered across the app; also in Tools → Appearance and the lecture player's "Aa"
  button) and a **My notes** box that saves as you type. Notes can quote selected text, are shared between a lesson,
  the course unit that uses it and its video lecture (which can also capture "what's being said"), and can be
  copied or shared. The **My notes** page lists all notes with search and export.
- **Video lectures**: every lesson (127) and project phase (74) plays as a narrated slide lecture (about 4.5 hours in
  total) in a British English voice. Slides build up bullet by bullet and row by row in step with the narration, with
  captions, a seek bar with slide markers, speed (slower / normal / faster), captions-only mode, a lecture list,
  an auto-generated summary slide and auto-play of the next lesson. Finishing a lecture marks the lesson complete.
  Works offline. Each module also has "Further watching" YouTube search links.
- **Read aloud (British English)**: a 🔊 Listen button on every lesson, project phase and exercise page reads the
  content in a British English (en-GB) voice at normal pace using Android's built-in text-to-speech. It highlights
  and scrolls to the section being read, has a player bar (previous / pause / next / stop), and keeps reading with the
  screen off. Pace (slower / normal / faster) and voice choice are in Tools. Tables, process flows and symbols are
  turned into natural speech ("≥" → "at least", "£750k" → "£750 thousand").
- **Reference**: 15 copyable BA templates, a 153-term glossary. Progress is saved on the device; light and dark themes.

## Design (v2.0)
Clean, professional desktop-tool style: neutral greys with a charcoal dark mode, one blue accent, flat panels with
thin borders, list rows, underline tabs, a compact toolbar and consistent line icons (no emoji). Status is shown with
coloured dots (Red / Amber / Green). Theme follows the device or can be set in Tools → Appearance; Android status and
navigation bars match the theme.

## Install (Android)
Build the APK (below), copy `Business-Analysis-Academy.apk` to an Android 8.0+ phone, open it, and allow
"Install unknown apps" when prompted. APKs are build output and are not stored in this repository.

## Build (Android)
Requires JDK 17+ and the Android SDK (platform 34, build-tools 34.0.0).

```bash
export BA_KEYSTORE_PASS='your-keystore-password'   # never commit this
./build.sh
```

The signing key (`release.keystore`) is deliberately **not** in the repository (it is git-ignored). Keep a safe
backup: Android only accepts updates signed with the same key. If no keystore exists, `build.sh` creates a new
one with the password you set. Use your own key before publishing to Google Play.

## Build (iOS)
Open `ios/BusinessAnalysisAcademy.xcodeproj` in Xcode 16+ on a Mac. Full steps: [ios/README-iOS.md](ios/README-iOS.md).

## Editing content
Content lives in `assets/www/`. Edit `assets/www/data/*.js` to add modules, cases or questions; both apps pick
up the change on their next build.

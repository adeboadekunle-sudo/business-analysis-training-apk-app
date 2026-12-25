# Business Analysis Academy – iOS app

A native iOS app (Swift, UIKit + WKWebView) that runs the same course content and web code as the Android app
(`../assets/www`). Edit the content once; both apps pick it up.

## What is native on iOS
| Feature | iOS implementation |
|---|---|
| Read aloud and video lecture narration | `AVSpeechSynthesizer` with a British English (en-GB) voice at normal pace; silent pauses; keeps playing when the phone is locked (background audio) |
| Voice choice | Lists the device's en-GB voices (for example Daniel); Enhanced or Premium voices are preferred automatically |
| Share (notes, portfolio, learning log) | iOS share sheet with an email subject |
| Copy | Native clipboard |
| YouTube "Further watching" links | Open in the YouTube app or Safari |
| Lectures | Screen stays awake while playing |
| Status bar | Follows the app's light or dark theme |
| Back | Swipe from the left edge, plus the in-app back button |
| Confirm dialogs | Native alerts (Reset progress, Submit mock) |
| Icon and launch screen | New logo; navy launch screen |
| Storage | Progress, notes and settings persist on the device (stable app origin) |

## Requirements
- A Mac with **Xcode 16 or later** (iOS 15+ devices; iPhone and iPad).
- An **Apple ID**. A free account can install on your own iPhone for testing (re-sign every 7 days).
- The **Apple Developer Program** (paid yearly) to use TestFlight or publish on the App Store.

## Run it
1. Keep the folder layout: `ios/` must sit next to `assets/` (the project bundles `../assets/www`).
2. Open `ios/BusinessAnalysisAcademy.xcodeproj` in Xcode.
3. Select the **BusinessAnalysisAcademy** target → **Signing & Capabilities** → choose your **Team**.
4. Change the **Bundle Identifier** to one you own, for example `com.yourcompany.baacademy`.
5. Choose an iPhone simulator or your connected iPhone and press **Run** (⌘R).

## Publish (TestFlight / App Store)
1. In App Store Connect, create the app with the same bundle ID. Name: Business Analysis Academy.
   Category: Education. Use `branding/app-icon-512.png` and screenshots from the simulator.
2. In Xcode choose **Any iOS Device (arm64)** → **Product › Archive** → **Distribute App** → **App Store Connect**.
3. Test with TestFlight, then submit for review.
4. App privacy: the app collects no data. Everything is stored on the device, so you can answer "Data Not Collected".
5. Background audio: tell the reviewer it is used for spoken lectures and read-aloud that continue when the screen locks.
6. Review tip: in the notes, describe the native features (speech, offline content, sharing, notes) so the app is
   clearly more than a website wrapper (App Store guideline 4.2).

## Build check without a Mac
Push the project to GitHub. `.github/workflows/ios.yml` compiles it on a free macOS runner for the iOS Simulator,
with no signing needed.

## Changing the project
- Version: update `MARKETING_VERSION` and `CURRENT_PROJECT_VERSION` in Xcode (or in `tools/gen_xcodeproj.py`).
- After adding Swift files, either add them in Xcode, or run `python3 ios/tools/gen_xcodeproj.py` (or `xcodegen` with `ios/project.yml`).

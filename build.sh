#!/bin/bash
# Builds the Business Analysis Academy APK using Android SDK build-tools (no Gradle needed)
set -e
cd "$(dirname "$0")"
SDK=${ANDROID_HOME:-/opt/android-sdk}; BT=$SDK/build-tools/34.0.0; JAR=$SDK/platforms/android-34/android.jar
rm -rf build && mkdir -p build/res build/classes build/gen
$BT/aapt2 compile --dir res -o build/res.zip
$BT/aapt2 link -o build/unsigned.apk -I $JAR --manifest AndroidManifest.xml -A assets build/res.zip --java build/gen --min-sdk-version 26 --target-sdk-version 34 --version-code 10 --version-name 3.2
javac --release 8 -classpath $JAR -d build/classes $(find src build/gen -name '*.java') -Xlint:-options
$BT/d8 --min-api 26 --lib $JAR --output build $(find build/classes -name '*.class')
(cd build && zip -q -j unsigned.apk classes.dex)
$BT/zipalign -f -p 4 build/unsigned.apk build/aligned.apk
# Signing: the keystore and its password are never committed.
# Set the password first, e.g.  export BA_KEYSTORE_PASS='your-password'
# The keystore path can be changed with BA_KEYSTORE (default: release.keystore, which is git-ignored).
KS=${BA_KEYSTORE:-release.keystore}
if [ -z "${BA_KEYSTORE_PASS:-}" ]; then
  echo "Set BA_KEYSTORE_PASS to the keystore password before building (see README)." >&2; exit 1
fi
if [ ! -f "$KS" ]; then
  echo "No keystore at $KS – creating a new one. Keep it safe: every app update must be signed with it."
  keytool -genkeypair -keystore "$KS" -alias baacademy -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass:env BA_KEYSTORE_PASS -keypass:env BA_KEYSTORE_PASS -dname "CN=Business Analysis Academy, C=GB" >/dev/null 2>&1
fi
$BT/apksigner sign --ks "$KS" --ks-pass env:BA_KEYSTORE_PASS --key-pass env:BA_KEYSTORE_PASS --out Business-Analysis-Academy.apk build/aligned.apk
$BT/apksigner verify --verbose Business-Analysis-Academy.apk | head -4
ls -lh Business-Analysis-Academy.apk

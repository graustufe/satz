#!/bin/sh
# Builds Satz.apk on Debian/Ubuntu.
# apt install aapt apksigner dalvik-exchange zipalign android-sdk-platform-23 openjdk-8-jdk-headless
# Signing: set KEYSTORE and KEYSTORE_PASS. Without them a throwaway key is created in out/.
set -e; cd "$(dirname "$0")"
J=/usr/lib/android-sdk/platforms/android-23/android.jar; B=/usr/lib/jvm/java-8-openjdk-amd64/bin
rm -rf out assets; mkdir -p out/c out/gen assets
cp ../web/app.html ../web/app.css ../web/app.js ../web/data.js ../web/en.js assets/
aapt package -f -m -J out/gen -M AndroidManifest.xml -S res -I $J
$B/javac -encoding UTF-8 -source 1.7 -target 1.7 -bootclasspath $J -d out/c out/gen/de/satz/log/R.java src/de/satz/log/*.java
dalvik-exchange --dex --output=out/classes.dex out/c
aapt package -f -M AndroidManifest.xml -S res -A assets -I $J -F out/u.apk
(cd out && aapt add u.apk classes.dex >/dev/null)
zipalign -f 4 out/u.apk out/a.apk
if [ -z "$KEYSTORE" ]; then
  KEYSTORE=out/debug.keystore; KEYSTORE_PASS=throwaway
  keytool -genkeypair -keystore $KEYSTORE -storepass $KEYSTORE_PASS -alias debug -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Debug" 2>/dev/null
fi
export KEYSTORE_PASS
apksigner sign --ks "$KEYSTORE" --ks-pass env:KEYSTORE_PASS --out ../Satz.apk out/a.apk
apksigner verify ../Satz.apk && echo "Done: Satz.apk"

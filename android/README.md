# VaniGo for Android

Native Android WebView wrapper of https://vani-go.vercel.app/learn. Website updates appear without a rebuild. Internet and an up-to-date Android System WebView are required. Hosted sign-in and OAuth flows need device testing; external links open in the system browser.

Build a test APK with `gradle assembleDebug` in this folder. Debug signing is not suitable for production distribution. A new build may require uninstalling the previous debug-signed APK if the signing key differs.

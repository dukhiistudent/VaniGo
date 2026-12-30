# VaniGo for Android

A small app that opens https://vani-go.vercel.app full screen, using the phone's own browser. Website updates show up in the app by themselves, so it only needs rebuilding if the icon, name or address changes.

`public/.well-known/assetlinks.json` holds the fingerprint of the signing key. If it doesn't match, the app still works but shows an address bar.

To build, create `android/signing.properties` (never commit it):

```
storeFile=/path/to/vanigo.keystore
storePassword=...
keyAlias=vanigo
```

Then run `gradle assembleRelease` in this folder. Raise `versionCode` in `app/build.gradle` for every new release.

# Build Notes

## Source Of Truth

Use `C:\Users\GajulaPramod\Documents\personal\ai_src\anyinfo` as the real source tree.

Use `C:\ai\anyinfo-build` only as a disposable Windows build copy created to work around long native path issues in `react-native-reanimated`.

Do not treat the short-path copy as the canonical project you push to GitHub.

## What To Commit

Commit source and configuration changes from the workspace tree, including:

- `src/**`
- `android/app/build.gradle`
- `android/build.gradle`
- `android/settings.gradle`
- `android/gradle.properties`
- `android/app/google-services.json`
- `babel.config.js`
- `metro.config.js`
- `.gitignore`
- this file

Do not commit:

- `node_modules/`
- `android/.gradle/`
- `android/app/build/`
- `android/build/`
- `android/local.properties`
- `android/keystore.properties`
- any `.jks` or `.keystore` file
- `release-artifacts/`
- the disposable `C:\ai\anyinfo-build` copy

## Git Setup

Initialize Git in the workspace source tree, not in the short-path build copy.

Recommended first-time setup:

1. Open a terminal in `C:\Users\GajulaPramod\Documents\personal\ai_src\anyinfo`.
2. Run `git init -b main`.
3. Run `git status` and confirm that ignored files such as `node_modules`, `android/keystore.properties`, `.jks`, and `release-artifacts` are not listed.
4. Run `git add .`.
5. Run `git commit -m "Prepare signed Android release source"`.
6. Add your remote with `git remote add origin <your-github-repo-url>`.
7. Push with `git push -u origin main`.

## Signing Setup

The Android release build reads signing values from `android/keystore.properties`.

Create it locally from `android/keystore.properties.example` and keep the real file out of Git.

Expected keys:

- `storeFile`
- `storePassword`
- `keyAlias`
- `keyPassword`

## Firebase Note

The current `android/app/google-services.json` was edited so the package name matches `anyinformation.app`.

For a durable production setup, replace it with a real Firebase config downloaded for the Android app id `anyinformation.app`.

Recommended replacement steps:

1. Open Firebase Console.
2. Select the existing Firebase project for this app.
3. Add a new Android app with package name `anyinformation.app`.
4. Download the new `google-services.json`.
5. Replace `android/app/google-services.json` in the workspace source tree with the downloaded file.
6. Rebuild from a short Windows path and verify the app still starts and Analytics initializes correctly.

If the new Firebase app uses different SHA-1 or SHA-256 certificate fingerprints, add the signing certificate fingerprints for your upload key in Firebase before release testing.

## Recommended Clean Build Flow

1. Clone the repository to a short path on Windows, for example `C:\ai\anyinfo`.
2. Install Node dependencies with `npm install`.
3. Create `android/local.properties` with the Android SDK path if Android Studio has not already done that.
4. Create `android/keystore.properties` from the example file.
5. Place the upload keystore `.jks` file in `android/` or update `storeFile` accordingly.
6. Build APK with `gradlew.bat assembleRelease` from `android/`.
7. Build AAB with `gradlew.bat bundleRelease` from `android/`.

## Current Release Identity

- `applicationId`: `anyinformation.app`
- `versionCode`: `4`
- `versionName`: `3.0.1`
# Gemini guide: MarketingTool phone app

Read [CLAUDE.md](CLAUDE.md) first. Its rules apply to every agent. This file only adds build facts, checked on 2 Jan 2027.

## Stack

- Expo SDK 58, React Native 0.88. Exact versions are in `package.json`.
- Appwrite: login, user profiles and database.
- Firebase: phone OTP, messaging, crashlytics, App Check, and the Genkit functions in `functions/`.
- `@shopify/react-native-skia` for native graphics.

## Android

- The SDK levels are set in `app.json` under `expo-build-properties`: `compileSdkVersion` 37, `targetSdkVersion` 36, `minSdkVersion` 24. There is no checked-in `android/` folder.
- `plugins/withAndroidxCorePin.js` forces `androidx.core` to 1.17.0. Do not remove it or pin an older version: `expo-dev-launcher` needs `WindowCompat.enableEdgeToEdge()`.
- If a native build fails because `libskia.a` is missing, run `npx install-skia`.

## What starts a build or a release

No agent starts a phone build, EAS or local, unless the owner asks for it (owner, 10 Dec 2026). These start one:

- `eas build`, `npm run ship*`, and the EAS workflows.
- Pushing a `v*.*.*` tag or publishing a GitHub release: `production-deploy.yml`, `ios-deploy-selfcontained.yml` and `android-deploy-selfcontained.yml` start store builds. A release also publishes the npm package.
- Running those workflows, or `full-project.yml`, by hand.
- A push to `Master` or a pull request starts an Xcode Cloud iOS build, unless the last commit message has `[ci skip]`.

A push to `Master` also rolls out the web export through Firebase App Hosting. `firebase-hosting-merge.yml` runs only by hand.

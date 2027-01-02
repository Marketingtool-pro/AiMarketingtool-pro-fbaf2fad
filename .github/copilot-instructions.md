# MarketingTool Copilot Instructions

Read `CLAUDE.md` in the repo root first. Its rules win if this file disagrees.

## Build, test, and lint commands

### App root
- `npm ci`
- `npm start`
- `npm run ios`
- `npm run android`
- `npm run web`
- `npm run doctor`
- `npx tsc --noEmit`: the TypeScript check
- `npm run lint`
- `npm test`: Node tests in `scripts/`
- `npm run test:bun`: unit tests in `src/`
- `npm run test:asc`: App Store submit script tests
- `.github/workflows/build-and-test.yml` runs the checks on every pull request.

### Firebase Functions package
- `cd functions && npm ci`
- `cd functions && npm run build`
- `cd functions && npm run lint`
- `cd functions && npm run serve`
- `cd functions && npm run shell`
- There is a checked-in spec at `functions/integration-tests/integration-test.spec.ts`, but there is no checked-in `test` script or runner config for it. Do not invent a single-test command unless you wire the runner first.

### Shipping / EAS
- These scripts start paid store builds: `npm run ship`, `npm run ship:ios`, `npm run ship:android`
- `.github/workflows/production-deploy.yml` also runs `eas build` and `eas submit`
- No agent starts a phone build, EAS or local, unless the owner asks for it (owner, 10 Dec 2026)

## High-level architecture

- This repository is the phone app repo (`Marketingtool-pro/AiMarketingtool-pro-fbaf2fad`, default branch `Master`). The web repo is `Marketingtool-pro/web-app-router-`, default branch `main`. For auth, AI generation, or webhook-driven behavior, a fix sometimes needs both repos checked.

- On the owner's Mac both repos sit in `~/ai-marketingtool-llc`: `AiMarketingtool-pro-fbaf2fad` (phone) and `web-app-router-` (web). Local copies are often behind GitHub: fetch, then branch from `origin/Master`.

- The mobile app is an Expo / React Native app rooted at `App.tsx` and `src/navigation/AppNavigator.tsx`. Startup is intentionally staged: the splash screen stays visible while fonts, auth bootstrap, and Firebase App Check initialize; Firebase messaging, analytics, and crashlytics are deferred until after first layout to avoid Android startup ANRs.

- Auth is hybrid. `src/services/appwrite.ts` is the main account/database client, while phone OTP verification happens through `src/services/firebaseAuth.ts`. After Firebase verifies the phone number, `src/store/authStore.ts` calls the Appwrite `phone-session` function to mint the Appwrite session used by the rest of the app.

- AI generation runs through the Appwrite function `tool-executor` only, called from `src/services/aiService.ts` with the user's Appwrite JWT. The server holds the Windmill token; the app never does. `src/store/toolsStore.ts` loads the tool catalog from `src/data/tools.js` and derives categories, free/pro and icons. Never show a tool count to users. The separate `functions/` package has Firebase Functions + Genkit flows (`toolExecutor`, `chatAi`); the app does not call them directly.

- Backend code is split across these server packages:
  - `functions/`: Firebase Functions v2 + Genkit + Firestore
  - `appwrite-functions/phone-session`: mints an Appwrite session from a verified Firebase Phone Auth UID
  - `appwrite-functions/iap-verify`: checks store purchases on the server

- Do not assume a single backend owns all state. Profiles and Appwrite sessions live in Appwrite, while some AI/chat code writes to Firestore, and the mobile client still contains Appwrite-first AI and auth wiring.

- The web side also has organization-level webhook integrations. Treat webhook endpoints and signed/tokenized URLs as secrets that belong in environment/config management, not in committed source or instruction files.

## Key conventions

- When work spans phone + web behavior, inspect both repos and carry the intended changes through to committed/merged state instead of updating only one side.

- Work on a branch from `origin/Master` and open a pull request. Never push straight to `Master`.

- The owner's local copy has uncommitted files on purpose. Never `git stash`, `git reset` or `git checkout` over them; use a worktree when you need a clean tree.

- Run a code review on meaningful changes before merge/push. For future Copilot sessions, use the review flow on current diffs as a normal closing step, not only when the user separately asks for review.

- Default completion flow for intended code changes in this workspace: make the change, review the diffs, then merge/push the finished work unless the user explicitly says to stop earlier.

- Before changing code, read `SECURITY.md` and the relevant root-level `*.md` files that affect the task. Do not jump straight into edits without first reading the repo guidance and security notes.

- Stay in the matching local workspace repo and do not jump to unrelated folders. If phone work changes shared behavior, then read the web repo too; if web work changes shared behavior, then read the phone repo too.

- Fix issues one-by-one, including very small bugs, before giving the explanation. Do not skip listed issues, do not bypass edge cases, and do not leave a partially-checked chain of fixes.

- Keep final explanations short and after the work. Do not spend turns on extra discussion when the user has asked for action.

- Treat `package.json`, lockfile, and dependency-version changes as production-sensitive. Both apps are paid/production apps, so npm dependency updates must be intentional, reviewed, and not casually widened or downgraded.

- `app.json` is the authoritative Expo plugin list. `app.config.js` only appends require-based plugins that cannot be expressed as plain JSON. Do **not** replace `config.plugins` in `app.config.js`, or you will silently drop critical Firebase / notification / App Check plugins.

- Keep `plugins/withFirebaseDeferredInit.js` and the `deferredInit()` logic in `App.tsx` aligned. The Android manifest plugin disables Firebase auto-init at startup, and `App.tsx` re-enables messaging/analytics/crashlytics after the first layout. Changing one side without the other can reintroduce cold-start hangs and ANRs.

- Do not reintroduce `expo-status-bar` or older direct system-bar color APIs. This app intentionally uses `react-native-edge-to-edge` and `<SystemBars />` because of Android 15 behavior.

- The tool catalog source of truth is `src/data/tools.js`, not a hardcoded array inside a screen. `src/store/toolsStore.ts` derives category mapping, free/pro gating, and unique icon assignment from tool slugs and badges. Preserve slug stability and the web-app-aligned category mapping when editing tool metadata.

- Appwrite function responses are not uniform in this codebase: they may arrive as an object, a JSON string, or plain text. Reuse the normalization pattern in `src/store/authStore.ts` / `src/services/aiService.ts` instead of assuming one response shape.

- The reviewer bypass values for phone auth are intentional. The app only knows the reviewer number (`EXPO_PUBLIC_REVIEWER_PHONE` in `src/store/authStore.ts`); the code is checked server-side by the phone-session function (`REVIEWER_PHONE` / `REVIEWER_OTP`) and must never be an `EXPO_PUBLIC_*` value.

- Keep secrets out of source. Firebase Genkit uses Secret Manager (`defineSecret(...)` in `functions/src/index.ts`), and the Appwrite function expects env vars instead of inline credentials.

- Prefer the current runtime code over older planning docs. The repo contains historical design/plan files under `docs/superpowers/` that describe earlier OTP and backend paths; verify the live wiring in `authStore.ts`, `firebaseAuth.ts`, `aiService.ts`, and the backend packages before changing cross-cutting flows.

- If Firebase or Google Cloud MCP tooling is available in a future session, use it first for:
  - Firebase Functions issues in `functions/src/index.ts`
  - Firestore data-path questions (`generations`, `chat_sessions`, `chat_messages`)
  - App Check / Messaging / Secret Manager investigations
  - Verifying deployed backend config before changing mobile-side fallbacks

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

# Anwesha Study OS — Vercel deployment

Upload the **contents** of this folder to the root of your GitHub repository. Do not upload this ZIP itself and do not create an extra wrapper folder.

## Included deployment layout

- `index.html` — app interface
- `api/ai/generate.js` — Vercel serverless Gemini endpoint
- `api/firebase-config.js` — serves Firebase browser configuration from Vercel environment variables
- `vercel.json` — function duration configuration
- `firestore.rules`, `firebase.json` — Firebase setup
- `manifest.webmanifest`, `service-worker.js`, `icons/` — PWA files

The old `firebase-config.js` file containing a literal API key has been removed. Do not add Firebase keys, Gemini keys, passwords, service-account JSON, or other credentials to GitHub. If the old key was already pushed to a public repository, deleting it in a new commit does not erase earlier Git history; restrict the Firebase key by HTTP referrer and API, and consider rotating it in Google Cloud/Firebase before relying on the repository as clean.

The separate `MY_STUDY_OS_AI_BACKEND` Node server folder is intentionally not included. This Vercel project uses `api/ai/generate.js` as its backend endpoint; do not deploy the standalone server as the project root.

## Required Vercel environment variables

In Vercel, open **Project → Settings → Environment Variables** and add the following for Production (and Preview if you use preview deployments):

| Variable | Value |
|---|---|
| `FIREBASE_API_KEY` | Firebase Web App API key |
| `FIREBASE_AUTH_DOMAIN` | Your Firebase project's auth domain |
| `FIREBASE_PROJECT_ID` | Your Firebase project ID |
| `FIREBASE_STORAGE_BUCKET` | Your Firebase storage bucket |
| `FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `FIREBASE_APP_ID` | Firebase Web App app ID |
| `GEMINI_API_KEY` | Gemini API key (server-side only) |

Optional: `GEMINI_MODEL` (defaults to `gemini-3.8-flash`) and `RATE_LIMIT_PER_MINUTE` (defaults to 20).

The Firebase Web API key is necessarily delivered to the browser for Firebase client SDK use; it is **not a server secret**. Keeping it in Vercel environment variables prevents it from being committed in the public GitHub source, but it is still visible to visitors at runtime. Restrict the key in Google Cloud Console by your deployed site's HTTP referrers and by the Firebase APIs your app needs. Never use a service-account key in browser code. The Gemini key must remain server-side and must never be returned by an endpoint.

After adding or changing environment variables, redeploy the Vercel project so the functions receive them.

## Before deployment

1. Add the environment variables listed above in Vercel. Do not edit a source file to paste keys.
2. In Firebase Console, enable the authentication providers the existing Study OS uses, create Firestore, and deploy `firestore.rules` if you use the cloud features.
3. If this project is already deployed, update that existing Vercel project and preserve its existing project settings. If deploying it for the first time, use a dedicated Vercel project for this Study OS.
4. Confirm the Firebase Web App config values belong to the `study-os-2028` Firebase project (or update all six values to the intended project consistently).

## Vercel settings

- Framework Preset: `Other`
- Root Directory: `./` (repository root)
- Build Command: Override ON, leave the command blank (skip build)
- Output Directory: leave default/blank so Vercel serves the repository root
- Install Command: leave default; no root package.json is needed
- Development Command: leave blank

## Test

- Open `/api/firebase-config.js` in a browser. When all six Firebase variables are configured, it should return a JavaScript assignment to `window.MY_STUDY_OS_FIREBASE_CONFIG` with the expected Firebase project values. If it assigns `null`, one or more variables are missing.
- Open `/api/ai/generate` with a GET request: it should return HTTP 405 because the endpoint accepts POST only.
- In the app, open AI Power and use Test connection, then test question generation. A successful health check alone does not prove question generation works.
- Open the deployed app in a private/incognito window. Confirm the public app opens without requiring sign-in. StudySprint must remain usable even if Firebase cloud configuration is absent.

## Install

On iPad/iPhone, open the deployed HTTPS site in Safari, tap Share, then Add to Home Screen. This creates an installable web app (PWA), not a native App Store app.

## StudySprint — integrated study tracker

The existing Study OS includes a **StudySprint Tracker** route under **Study & Retention**, plus a compact weekly snapshot on the Command Dashboard.

It adds:
- Study-session logging with date, subject, minutes, and confidence (1–5).
- Validation for required fields, impossible/future dates, and invalid minute/confidence values.
- Saved session history, newest first, in a dedicated browser localStorage key (independent of login and backend services).
- Edit and delete controls that immediately refresh analytics and alerts.
- Subject search and from/to date filtering.
- A rolling 7-day subject-time chart and weekly-hours progress bar.
- A configurable weekly study-hours target.
- Dynamic Science inactivity and weekly-target alerts, plus lowest-confidence subject feedback.

StudySprint stores its own sessions and weekly goal in browser localStorage. It requires no account, login, Firestore, or backend. On first opening, it imports any existing Study OS study-session history once, where available. Thereafter StudySprint data remains independent of the Study OS cloud/account state and persists in the same browser on refresh/reopen. Clearing browser site data will erase locally stored StudySprint records.

## Screenshots (required before submission)

Add genuine screenshots captured from the deployed app to a `screenshots/` folder and embed them here before submitting. Recommended captures:

- `screenshots/dashboard-desktop.png` — dashboard with the StudySprint summary.
- `screenshots/studysprint-mobile.png` — full StudySprint view at a narrow phone width.
- `screenshots/studysprint-history.png` — saved history showing edit/delete and filters.

Do not use mockups in place of screenshots of the working app.

## AI/tools and libraries

- OpenAI ChatGPT — code review and feature implementation assistance.
- Existing project: HTML, CSS, JavaScript (ES modules and browser APIs, including `localStorage` for StudySprint persistence).
- Node.js — JavaScript syntax and StudySprint logic checks during implementation.
- Python — project packaging and ZIP integrity checks.
- Tailwind CSS CDN — existing responsive utility styling.
- Font Awesome 6.5.1 — existing icons.
- Google Fonts (Inter and JetBrains Mono) — existing typography.
- Firebase Web SDK 11.6.1 — existing authentication and Firestore integration.
- Vercel — existing hosting, environment variables and serverless endpoints.
- Gemini API via the existing Vercel serverless function — existing optional AI features.
- GitHub — source-code repository and version control.
- No separate app builder was used.

No new external library is required for StudySprint.

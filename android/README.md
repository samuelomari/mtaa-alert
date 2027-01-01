# MtaaAlert Android setup

This app uses Capacitor to package the existing React + JavaScript frontend as an Android application. The Android Studio project is generated locally and should be committed after it has been generated and reviewed.

## Requirements
- Node.js 20 or newer and npm
- Android Studio with Android SDK and a supported JDK
- A deployed HTTPS backend API (do not ship localhost URLs)

## Generate the Android project
From the `frontend/` directory:

```bash
npm install
cp .env.example .env
# Edit .env and set VITE_API_URL to the deployed HTTPS API URL ending in /api
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

If the native `android/` directory already exists, use `npm run android:sync` after changing the web app.

## Build and test
1. In Android Studio, let Gradle sync and install any requested SDK components.
2. Run on an emulator and a physical test device.
3. Check login, API connectivity, navigation, and error states.
4. Create a signed Android App Bundle (`.aab`) only after the backend and app have been tested.

## Application ID
`ke.co.samuelomari.mtaaalert`

Choose the final unique application ID before the first Play Store release; changing it later creates a different app listing.

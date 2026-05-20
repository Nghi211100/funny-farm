# Building FunnyFarm.apk

## Prerequisites

- Node 20+, pnpm 9+
- [EAS CLI](https://docs.expo.dev/build/setup/): `npm i -g eas-cli`
- Expo account: `eas login`

## Configure EAS

1. `cd apps/mobile`
2. `eas init` — creates project ID; update `app.json` → `extra.eas.projectId`
3. Copy `.env.example` → set `EXPO_PUBLIC_API_URL` to production API

## Preview APK (internal)

```bash
cd D:/Git-Repositories/funny-farm
pnpm install
cd apps/mobile
eas build --platform android --profile preview
```

Output: APK artifact named by EAS (rename to `FunnyFarm.apk` after download).

## Production (Play Store)

```bash
eas build --platform android --profile production
```

Uses AAB format. Signing handled by EAS credentials — configure in Expo dashboard.

## Local assemble (without EAS)

Requires Android SDK:

```bash
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease
# APK: android/app/build/outputs/apk/release/app-release.apk
```

Sign with your keystore before distribution.

## Asset optimization

- Use WebP for sprites where supported
- Keep audio OGG/Vorbis under 128kbps
- Target texture atlases ≤ 2048×2048 for Skia layers

## CI note

Unsigned APK builds work on EAS free tier. Store signing secrets in EAS credentials, never in git.

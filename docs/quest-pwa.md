# Quest PWA prototype

Stillwater remains one hosted WebXR app. Meta's Bubblewrap package launches that app
through a Trusted Web Activity. The prototype has no billing, subscriptions or paid unlocks.
No store submission or new hosting configuration is part of this checkpoint.

## Web infrastructure

The app publishes `manifest.webmanifest` with relative start and scope URLs.
The manifest includes 192-pixel and 512-pixel launcher icons from `public/icon.svg`.
The 512-pixel icon also supports Android's adaptive mask.

An installed Meta PWA starts an immersive VR session after the scene initializes.
The startup follows Meta's documented Digital Goods API presence check.
The app does not request that service or enable billing.
Ordinary browser visits keep the Enter VR button and never trigger automatic entry.
A failed automatic start leaves a visible retry button and the desktop ride running.

Regenerate the PNG icons with:

```sh
nix shell nixpkgs#nodejs_24 nixpkgs#chromium nixpkgs#which -c node tools/pwa-icons.mjs
```

Run the web gates with:

```sh
npm test
VITE_BASE_PATH=/rowing/ npm run build
npm run test:pages
```

## Prepare the Android package

Use `tools/quest-shell.nix` for Node.js, Java 17 and Android SDK tools.
The Nix expression enables the Android SDK license setting for the build dependencies.
Keep the generated project, signing key and passwords outside the repository.
Use a private persistent directory, not a disposable sandbox home.

```sh
mkdir -p /synq/metatron/private/rowing-quest
chmod 700 /synq/metatron/private/rowing-quest
export QUEST_PWA_DIR=/synq/metatron/private/rowing-quest
nix-shell tools/quest-shell.nix
npm run quest:pwa -- init
```

The wrapper pins Meta Bubblewrap CLI 1.24.1 and supplies the hosted manifest URL.
During initialization:

1. Choose Meta Quest immersive mode.
2. Use `io.github.traverseda.stillwater` as the proposed package identifier.
3. Leave Horizon Billing, microphone and scene-understanding permissions disabled.
4. Keep the signing key in the private project directory.
5. Record the key alias and passwords in private storage.

Keep the package identifier and signing certificate for future updates.
Do not replace the signing key merely to repeat initialization.
The wrapper refuses to initialize over an existing project.

Review the generated Gradle project against Meta's packaging guide before the first build.
Meta currently documents target SDK 34. Replace any `jcenter()` repositories with `mavenCentral()`.
For Nix, set `android.aapt2FromMavenOverride` in the generated `gradle.properties`
to `$ANDROID_HOME/build-tools/35.0.0/aapt2`, using the expanded absolute path.
Do not let Gradle download an unpatched Linux `aapt2` binary.
Then build and sideload with:

```sh
npm run quest:pwa -- build
npm run quest:pwa -- install
```

The signed APK stays under `$QUEST_PWA_DIR/android/`.
Physical headset launch, tracking, comfort, frame timing and pause/resume need hardware checks.
Desktop unit tests and browser checks do not prove those results.

## Website verification is a later hosting step

Meta requires Digital Asset Links at the origin root:

```text
https://traverseda.github.io/.well-known/assetlinks.json
```

The file must identify the Android package and the actual signing certificate fingerprint.
A copy under `/rowing/.well-known/` does not verify the origin.
Do not publish placeholder fingerprints or change the existing root website without authorization.
An immersive PWA cannot complete its trusted launch until verification succeeds.
The current checkpoint prepares the web app and packaging path; it does not claim a verified headset installation.

The stored `OculusPlatformUtilityToken` is for platform access, not Android signing or domain verification.
Never put the token in JavaScript, the web manifest, an APK, source control or command output.
Upload access and the Meta application ID must be checked separately before an upload.

## Official references

- [Prepare a PWA](https://developers.meta.com/vr/documentation/web/pwa-overview-gs/)
- [Package and sign a PWA](https://developers.meta.com/vr/documentation/web/pwa-packaging/)
- [Installed immersive WebXR startup](https://developers.meta.com/vr/documentation/web/pwa-webxr/)

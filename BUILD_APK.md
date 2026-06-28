# 🚀 TWAAI HR — Build APK Guide

## Prerequisites

1. **Android Studio** — Download: https://developer.android.com/studio
2. **JDK 17+** — Already included with Android Studio
3. **Node.js 18+** — Already installed

---

## Option A: Android Studio (Recommended for beginners)

### Step 1 — Open project
```bash
# Open Android Studio, then:
# File → Open → navigate to: twaai-hr/android/
```

### Step 2 — Build APK
```
Build → Build Bundle(s) / APK(s) → Build APK(s)
```

### Step 3 — Find your APK
```
android/app/build/outputs/apk/debug/app-debug.apk
```

---

## Option B: Command Line (Faster)

### Step 1 — Install Android SDK
```bash
# macOS
brew install --cask android-commandlinetools
sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0"

# Set ANDROID_HOME
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Step 2 — Build debug APK
```bash
cd twaai-hr/android
chmod +x gradlew
./gradlew assembleDebug
```

### Step 3 — Find APK
```
android/app/build/outputs/apk/debug/app-debug.apk
```

---

## Option C: Release (Signed) APK

### Step 1 — Generate keystore
```bash
keytool -genkey -v -keystore twaai-release.keystore \
  -alias twaai -keyalg RSA -keysize 2048 -validity 10000
```

### Step 2 — Add to android/app/build.gradle
```groovy
android {
    signingConfigs {
        release {
            keyAlias 'twaai'
            keyPassword 'YOUR_KEY_PASSWORD'
            storeFile file('twaai-release.keystore')
            storePassword 'YOUR_STORE_PASSWORD'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

### Step 3 — Build release APK
```bash
./gradlew assembleRelease
```

---

## After Getting APK

### Install on Android device:
```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

### Or transfer APK file to phone and open it
(Enable "Install Unknown Apps" in Android settings first)

---

## Update App Content

When you update the React code:
```bash
npm run build          # Rebuild web app
npx cap sync android   # Copy to Android
# Then rebuild APK in Android Studio
```

---

## Troubleshooting

| Error | Fix |
|-------|-----|
| `ANDROID_HOME not set` | Set the env variable pointing to your Android SDK |
| `SDK not found` | Install Android SDK via Android Studio → SDK Manager |
| `Gradle sync failed` | Check internet connection, run `./gradlew --refresh-dependencies` |
| `compileSdk` version error | Open android/variables.gradle and match installed SDK version |

---

*TWAAI HR v1.0.0 — Built with React + Capacitor*
*Target: Android 7.0+ (API 24+)*

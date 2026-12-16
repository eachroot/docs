---
description: "Build and install a test APK from the public source, then check local writing before connecting to Windows."
---

# Build KinPage Mobile for Android

KinPage Mobile currently provides an Android source build. It can write offline, read subscriptions and send confirmed posts to KinPage on Windows. IPFS publishing runs on the computer.

## Prepare a test device

Use Android 7.0 or later, an emulator or a development phone, JDK 17 and Android SDK Platform 37. Set `JAVA_HOME` and `ANDROID_HOME` to the installed locations. You can open the `native-android` directory in Android Studio.

## Build with PowerShell

```powershell
git clone https://github.com/eachroot/kinpage-mobile.git
Set-Location kinpage-mobile/native-android
.\gradlew.bat :app:assembleDebug :app:testDebugUnitTest :app:lintDebug
```

Once the build and checks succeed, connect your test device or start the emulator, then run the following command.

```powershell
.\gradlew.bat :app:installDebug
```

The test package is `org.eachroot.kinpage.mobile.debug`, built at `app/build/outputs/apk/debug/app-debug.apk`. A different package has separate local storage. Preserve unpublished work before changing installations.

## Check offline writing

Create a short draft, leave the editor and reopen it without a connection. Restore connectivity and [pair with Windows](/kinlink/pair). Keep the test build on devices you control. See the [Android repository](https://github.com/eachroot/kinpage-mobile) for build changes.

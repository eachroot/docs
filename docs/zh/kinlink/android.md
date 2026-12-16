---
description: "从公开源码构建调试 APK，安装后先验证离线写稿，再连接 Windows 桌面端。"
---

# 构建 Android 版邻页

邻页移动端目前提供 Android 源码构建。手机可以离线写稿、阅读订阅，把确认发布的稿件交给 Windows 版邻页。IPFS 发布由电脑执行。

## 准备测试设备

准备 Android 7.0 或以上的模拟器或开发用手机、JDK 17 和 Android SDK Platform 37。将 `JAVA_HOME`、`ANDROID_HOME` 指向安装位置。也可以在 Android Studio 打开 `native-android` 目录。

## 使用 PowerShell 构建

```powershell
git clone https://github.com/eachroot/kinpage-mobile.git
Set-Location kinpage-mobile/native-android
.\gradlew.bat :app:assembleDebug :app:testDebugUnitTest :app:lintDebug
```

构建与检查通过后，连接测试设备或启动模拟器，再执行下面的命令。

```powershell
.\gradlew.bat :app:installDebug
```

调试版包名为 `org.eachroot.kinpage.mobile.debug`，产物位于 `app/build/outputs/apk/debug/app-debug.apk`。不同包名使用独立的本地存储。切换安装版本前，请另存未发布的内容。

## 验证离线写稿

新建一篇短稿，离开编辑器，断网后重新打开。恢复网络后再[配对 Windows 电脑](/zh/kinlink/pair)。调试版仅用于自己控制的设备。构建变化见 [Android 仓库](https://github.com/eachroot/kinpage-mobile)。

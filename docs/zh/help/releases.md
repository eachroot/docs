---
description: "对照邻页 Microsoft Store、GitHub 和 Android 渠道，判断当前安装版本适用哪些指南。"
---

# 版本与发布渠道

版本核对日期为 **2026 年 12 月 17 日**。安装前请通过下方链接确认各渠道的最新版本。仓库里的改动可能尚未包含在安装包中。

## Windows

| 分发渠道 | 已核对版本 | 使用提示 |
| --- | --- | --- |
| [Microsoft Store](https://apps.microsoft.com/detail/9NJ4SKP15ZSD) | 0.3.0（0.3.0.0 x64） | 沿用原商店条目，内置[邻语评论](/zh/kintalk/kinpage) |
| [GitHub 独立安装包](https://github.com/eachroot/kinpage/releases/latest) | 0.3.1 x64 | [独立安装包与校验步骤](/zh/kinpage/install)。安装包未签名，启用邻语的站点重新发布后支持访客留言。 |

若仍使用独立版 0.2.0，邻存填写 `https://kinpin.eachroot.com`，邻通填写 `https://kinlink.eachroot.com`。如果已安装邻页，建议继续使用原来的[更新渠道](/zh/kinpage/install)。

## Android

[邻页移动端](https://github.com/eachroot/kinpage-mobile)提供[源码构建说明](/zh/kinlink/android)。调试 APK 用于测试。共享任务需要手机端和配对的桌面端同时支持。

## 网页与服务更新

[KinTalk-kit 组件](https://github.com/eachroot/kintalk-kit)和托管服务各自发布。如果评论脚本随站点一起发布，需用内置新版脚本的邻页重新发布站点，才能更新站内的脚本。手动接入时，分别检查实际加载的脚本来源和中继。

反馈问题时，请附上安装版本、分发渠道和[发生问题的步骤](/zh/help/troubleshooting)。

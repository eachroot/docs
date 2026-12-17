---
description: "Compare the KinPage Microsoft Store, GitHub and Android channels and identify which guides apply to an installed build."
---

# Release channels and version notes

Version check on **17 December 2026**. Check the linked distribution channel before installing. A change in the source repository can precede the next distributed build.

## Windows

| Distribution | Version checked | What to look for |
| --- | --- | --- |
| [Microsoft Store](https://apps.microsoft.com/detail/9NJ4SKP15ZSD) | 0.3.0 (0.3.0.0 x64) | Existing Store listing, built-in [KinTalk](/kintalk/kinpage) |
| [GitHub standalone](https://github.com/eachroot/kinpage/releases/latest) | 0.3.1 x64 | [Verify the unsigned installer](/kinpage/install). Republish to enable guest comments on KinTalk sites. |

If you still use standalone 0.2.0, enter `https://kinpin.eachroot.com` for KinPin and `https://kinlink.eachroot.com` for KinLink. Stay on the same [update channel](/kinpage/install) when upgrading an existing installation.

## Android

[KinPage Mobile](https://github.com/eachroot/kinpage-mobile) provides [source build instructions](/kinlink/android). The debug APK is for testing. Shared task support depends on both the phone and the paired desktop.

## Web and service changes

The [KinTalk-kit component](https://github.com/eachroot/kintalk-kit) and hosted services have their own deployment schedules. A copy bundled by KinPage changes when a publisher with updated assets republishes the site. For a manual embed, check the deployed script source and relay independently.

To report an issue, include the installed version, its distribution channel and the [step that failed](/help/troubleshooting).

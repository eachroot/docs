---
description: "Choose between the Microsoft Store and GitHub builds for Windows x64 and check your data after an update."
---

# Install and update KinPage

[KinPage](https://kinpage.eachroot.org/) runs on Windows x64. The Store and standalone packages have separate release schedules. On an existing computer, use the channel that installed your copy.

## Microsoft Store

1. Open the [KinPage listing](https://apps.microsoft.com/detail/9NJ4SKP15ZSD) and select the install or update action.
2. If already installed, check the Store's library for updates. Keep the existing installation and site data in place.
3. Launch KinPage. Check the version in Windows under **Settings → Apps → Installed apps** and confirm your sites open.

Store **0.3.0** includes the KinTalk comments plugin. See [release channels](/help/releases) for the version covered by these guides.

## Standalone installer

The [GitHub release for 0.3.1](https://github.com/eachroot/kinpage/releases/tag/v0.3.1) provides `kinpage-safe-setup-0.3.1-amd64.exe` and `SHA256SUMS.txt`. Download both from that release. In the download directory run this PowerShell command.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\kinpage-safe-setup-0.3.1-amd64.exe
```

Match every digit against the line for the same filename. Stop if it differs. The GitHub installer and MSIX are unsigned. Keep Windows security settings enabled. For signed updates, use the Microsoft Store.

To upgrade an existing standalone installation, back up your library, quit KinPage and keep the existing installation directory. In 0.3.1, the application is named `KinPage.exe`.

If you still run **0.2.0**, enter `https://kinpin.eachroot.com` for hosting and `https://kinlink.eachroot.com` for phone pairing. The built-in KinTalk instructions require a newer build.

## Before and after an update

- Finish pending jobs and [back up the library and drafts](/kinpage/backup) before changing versions.
- After updating, open an existing site, check the IPNS name, open a saved draft and preview a post with an image.
- If a site seems missing, stop before creating a replacement. Verify the Windows user, installation channel and data location. Keep the original library untouched.

Next, [create your first site](/start/first-site) or [connect your phone](/kinlink/pair).

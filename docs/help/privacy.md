---
description: "Understand what leaves your devices, protect backups and pairing codes, and report sensitive problems privately."
---

# Privacy and security

## Before publishing

- **Drafts** stay on the device where you edit them until you submit or publish. Review attachments, filenames, location metadata and public site settings.
- **Published files** may be fetched, pinned and copied independently. Replacing a page or requesting search engines to skip it cannot recall all copies.
- **Comments** use public signed events. The guest option stores an identity in the browser for this site, starting with the first post. Other scripts from the same origin can access site storage. Clearing site data loses this identity and does not remove public messages. For an existing Nostr identity, use a trusted signer and review the request. Keep private keys outside articles and settings.

## Protect access

Keep [site backups](/kinpage/backup) encrypted and separate from public content. Give a publisher only the correct KinPin site token. Protect the Windows user account, the Android device and any paired computer.

KinLink forwards submission data through your selected relay over HTTPS and WSS. Choose a relay you trust. Treat the pairing QR code as a credential. If a phone is lost, revoke it on Windows and check recently accepted jobs.

## Report an issue safely

Read the [KinPage privacy document](https://github.com/eachroot/kinpage/blob/main/PRIVACY.md) and [security policy](https://github.com/eachroot/kinpage/security/policy). Use the private reporting path described there for suspected KinPage vulnerabilities. Provide the build, impact and a reproduction using sample content.

For a different component, use its repository's security policy or an established private maintainer contact. Do not publish raw logs, database files, archives or screenshots of authentication prompts.

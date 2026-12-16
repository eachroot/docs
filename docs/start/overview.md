---
description: "Choose the parts you need for a personal website, from local writing to hosting, discussion and mobile publishing."
---

# How EachRoot works

[EachRoot](https://eachroot.org/) is a family of open-source tools for personal websites. Start with a text editor on your computer and one public page. Add another service only when you have a reason to use it.

## Pick a starting point

| I want to… | Start with | What I need |
| --- | --- | --- |
| Publish a personal site | [KinPage](/start/first-site) | A Windows x64 computer |
| Keep a published site available | [KinPin](/kinpin/connect) | A published IPNS name or supported ENS name |
| Add a discussion to an existing blog | [KinTalk](/kintalk/embed) | An HTTPS article template |
| Post from my phone | [KinLink](/kinlink/pair) | KinPage on Windows and an [Android build](/kinlink/android) |

You can write and publish in KinPage without an EachRoot account. The hosted KinPin console has its own sign-in. Readers can open public pages in a browser. With the current KinTalk widget, readers can comment as guests or choose a Nostr signer.

## Follow one post

1. **Write.** A private draft lives on the device where you saved it. If you use a phone, KinLink forwards the submission to the paired computer.
2. **Publish.** KinPage builds static pages and attachments. IPFS gives that version of the site a content identifier, or **root CID**. The site's **IPNS name** can point to a new root each time you publish.
3. **Read.** A gateway retrieves the content for an ordinary browser. Someone still needs to serve the files. KinPin can keep a verified copy available when you turn off the computer.
4. **Discuss.** With KinTalk enabled, the article loads a component that fetches signed replies from a Nostr relay. Replies can arrive between site updates.

## Keep control

Keep a [private backup](/kinpage/backup) of the site identity. A reader link or a hosted copy alone cannot sign the next update. You can use a [self-hosted service](/hosting/choose) for any one of these roles independently.

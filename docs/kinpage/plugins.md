---
description: "Enable optional features, find their settings and check which changes persist after a KinPage restart."
---

# Manage built-in plugins

These steps use the plugin manager in Store 0.3.0 and standalone 0.3.1 for Windows. Check [your channel](/help/releases) first if you cannot find it.

## Turn on one feature

1. Open **Settings → More Settings → Plugins**. Find the feature and read what it does.
2. Enable it. Open its settings and finish any permissions or connection steps.
3. Check the feature where it is used. For example, [Nostr Comments](/kintalk/kinpage) needs an individual site to opt in. [Mobile Remote](/kinlink/pair) also needs a relay and an authorized device.

## Which switches matter?

| Feature | Behavior to check |
| --- | --- |
| Inspiration | Enabled by default. Open the lightbulb to save a note or start a draft. |
| Publish Tasks | Required. This is where you check progress and earlier results. |
| Mobile Remote | Disabling disconnects the relay. Revoke a lost phone separately. |
| Local API | Disabling stops the local listener. Leave it off unless a local client needs it. |
| AI assistant and tipping | Optional. Review settings and any external service before enabling them. |

## Verify a change

Save a test note, close and reopen KinPage and check that the setting persisted. If you turn off an integration, check for pending tasks first. A job already accepted by the desktop can still finish after the phone disconnects.

For comments, change the site's setting and republish to change the public page. Review the article on another device. The plugin list describes this installed build. Third-party package plans are tracked [separately](/developers/extensions).

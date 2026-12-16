---
description: "Turn on Nostr comments for one KinPage site, publish the local widget and check the public article."
---

# Enable KinTalk in KinPage

Use [KinPage for Windows from the Store](/kinpage/install) with the comments plugin. For an independently maintained HTML template, follow the [one-line embed](/kintalk/embed).

## Enable the plugin and the site

1. Open **Settings → More Settings → Plugins** and enable **Nostr Comments**.
2. Select the destination site and apply a supported built-in template such as Notebook.
3. In **Site Settings → Nostr Comments**, enable comments on the published site. Check that the relay is `wss://kintalk.eachroot.com/` or [your own relay](/hosting/kintalk).
4. If the site has an IPNS address, you can leave the comment root blank. Otherwise use a stable HTTPS root. Keep an existing root when you update the template.

## Publish and check

Save and republish. Visit the actual HTTPS article. KinPage publishes the component at `kinpage-plugins/kintalk/comments.js` with the site, so leave the CDN snippet out of custom code.

Expect one discussion area below the article. Check that reading works without a signer. With a Nostr browser signer, you can test a public [comment and reply](/kintalk/threads) on a dedicated article.

## If two forms appear

Check for a second script in custom code or the template. Some Store 0.3.0 templates may render duplicate forms even with a single integration. The [source fix](https://github.com/eachroot/kinpage/pull/180) takes effect on published pages after installing a build containing it and republishing. Record the template and installed version when reporting this symptom.

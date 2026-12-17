---
description: "Turn on Nostr comments for one KinPage site, publish the local widget and check the public article."
---

# Enable KinTalk in KinPage

Use [KinPage for Windows](/kinpage/install) with the comments plugin. Standalone 0.3.1 supports guest comments. Store 0.3.0 requires a Nostr signer. For an independently maintained HTML template, follow the [one-line embed](/kintalk/embed).

## Enable the plugin and the site

1. Open **Settings → More Settings → Plugins** and enable **Nostr Comments**.
2. Select the destination site and apply a supported built-in template such as Notebook.
3. In **Site Settings → Nostr Comments**, enable comments on the published site. Check that the relay is `wss://kintalk.eachroot.com/` or [your own relay](/hosting/kintalk).
4. If the site has an IPNS address, you can leave the comment root blank. Otherwise use a stable HTTPS root. Keep an existing root when you update the template.

## Publish and check

Save and republish. Visit the actual HTTPS article. KinPage publishes the component at `kinpage-plugins/kintalk/comments.js` with the site, so leave the CDN snippet out of custom code.

Expect one discussion area below the article. With KinTalk-kit 1.1 or later, try a [guest comment and reply](/kintalk/threads) on a dedicated test article without an extension.

Pages published by Store 0.3.0 use an older script that requires a Nostr signer. Updating the CDN does not change those pages. Republish with the updated component included in standalone 0.3.1, then check for **Post as** on the new page. Do not add a second script.

## If two forms appear

Check for a second script in custom code or the template. Some Store 0.3.0 templates may render duplicate forms even with a single integration. Standalone 0.3.1 includes the [fix](https://github.com/eachroot/kinpage/pull/180). Republish with a build containing the fix to update the public page. Record the template and installed version when reporting this symptom.

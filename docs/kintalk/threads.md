---
description: "Use a Nostr signer, keep a discussion attached to the right article and understand what a site owner can hide."
---

# Replies, moderation and topic migration

## Post and reply

Reading public comments requires no account. To write, use a browser with a NIP-07 signer. On a test article, compose a public message, review the signing prompt and approve it only if the content and identity are correct. Never paste a private key into a website.

Reload the page. Use the reply action on the original comment and verify the reply stays under that parent. Nostr public keys and signed messages can be visible to people outside your website.

## Manage the published copy

In KinPage's site comment settings, sync the discussion. Approve comments for the static archive or hide a comment, then republish. Check the result in a new browser session. Hiding a comment on a site cannot remove copies retained by independent relays or readers.

## Preserve the thread when moving

KinTalk-kit first uses the publisher's configuration, followed by `data-topic`, the canonical URL and finally the page URL. For ordinary URLs it strips query strings and fragments. Case and trailing slashes can change the topic.

1. On the original article after the widget loads, read its public identifier in the browser console.

   ```js
   document.querySelector('[data-kintalk-comments]').dataset.topic
   ```

2. For a manually embedded widget, preserve that exact value in `data-topic`. An explicit topic uses HTTPS, ends in a lowercase UUID and trailing slash and fits in 255 bytes. Use a separate value for each article.
3. Keep the same relay while checking the new page. Confirm that an earlier reply appears under the right article. Moving to a different relay requires a separate history plan.

See [KinTalk-kit’s topic rules](https://github.com/eachroot/kintalk-kit#文章标识) for generated identifiers.

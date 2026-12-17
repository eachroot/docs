---
description: "Post as a guest or use a Nostr signer. Learn how to reply, manage a discussion and keep it attached to the right article."
---

# Replies, moderation and topic migration

## Post and reply

In KinTalk-kit 1.1 and later, leave **Post as** set to **Guest**, write your comment and choose **Post comment**. No account or extension is required. To answer someone, choose **Reply** below their message and then **Post reply**.

- **Guest** creates an identity on first send. The same browser can use it on other articles on this site. Changing browsers or domains, clearing site data or closing a private session can leave you without that identity. Your published messages may remain visible.
- **Temporary guest** is offered when the page cannot save or access your guest identity. The draft stays in place. Choose the temporary option and send again. Reloading the page loses this identity.
- **Nostr signer** uses your own NIP-07 identity. Check the text and identity in the signing window before approving. Cancelling does not send as a guest. Never paste a private key into a website.

If there is no identity selector, the page may still include an older script. The site owner can [update the KinPage site](/kintalk/kinpage) or [update the embedded script](/kintalk/embed).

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

See [KinTalk-kit’s topic rules](https://github.com/eachroot/kintalk-kit#article-topics) for generated identifiers.

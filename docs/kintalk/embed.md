---
description: "Add a Nostr discussion to a static HTTPS article using KinTalk-kit and test it without changing your publishing system."
---

# Embed KinTalk on an existing website

Use this guide for a blog or static site where you edit the HTML. If KinPage already publishes the component, use its [built-in settings](/kintalk/kinpage) instead.

Readers can [post as guests](/kintalk/threads) without installing an extension. Existing pages using the hosted v1 script receive updates after the browser cache expires. If you serve a local copy, replace it with the updated build and refresh the page.

## Add one script

Insert this once in the article template, after the article body. Publish the change to a test page over HTTPS.

```html
<script src="https://cdn.eachroot.com/kintalk/v1/comments.js" defer></script>
```

Open the page in a new window. The discussion should appear at the script position. When loaded from the document head, the component looks for an article, then the main area, then the body. Compare with the [KinTalk demo](https://kintalk.eachroot.org/#guide).

## Choose where the script runs

To serve a local copy, obtain the reviewed file from [KinTalk-kit](https://github.com/eachroot/kintalk-kit), place it at `/assets/comments.js` and replace the previous tag with this one.

```html
<script src="/assets/comments.js" defer
        data-relay="wss://kintalk.eachroot.com/"
        data-theme="auto" data-lang="en"></script>
```

Omit `data-lang` to follow the page or browser. If your site has a Content Security Policy, allow the chosen script origin in `script-src` and the selected WebSocket relay in `connect-src`. Preserve existing restrictions.

## Verify two articles

Open two different articles. Each should have one discussion area and its own [topic](/kintalk/threads). Confirm the script loads successfully and the browser connects to the relay. If only a query string or a fragment distinguishes the articles, set a unique canonical URL or explicit topic per article before accepting comments.

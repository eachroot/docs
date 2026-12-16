---
description: "Check that a second provider has the whole site, then test the latest version, images and comments over a different connection."
---

# Keep a site online when your computer is off

Publishing a CID gives you an address for a version. To retrieve it, readers need an online provider with the data. A previously loaded page may come from a browser cache.

## Choose a second provider

- For an IPFS site, [connect KinPin](/kinpin/connect) or [run your own instance](/hosting/kinpin). Keep KinPage online during the first fetch.
- If you only need a conventional website, deploy the generated static files to a web host. Test that host's own HTTPS address. This alone does not provide the files to IPFS peers.

## Check before shutting down

1. Publish a small public change and a new image. Record a distinctive phrase and the **site root CID**.
2. In [KinPin Sites](https://kinpin.eachroot.com/console/sites), open the site. Wait for a verified version matching the [expected root](/kinpin/verify).
3. Copy the hosted reader URL. Open it before closing KinPage and check the article and the new image. Save a snapshot link for comparison.

## Test with the desktop offline

Quit KinPage, including its tray process. On another device using a different network, open a fresh private window. Visit the hosted URL, open the article directly and check the phrase, image and styling. Compare the snapshot if the content looks old.

If using [KinTalk](/kintalk/kinpage), check that the discussion loads. On a test article, two consenting readers can exchange a public comment and reply using the identities offered on the page. The comment relay must be online. New [phone submissions](/kinlink/send) still require the desktop to come back online.

If the snapshot works but a custom name fails, check the [domain mapping](/kinpage/domains) before publishing again.

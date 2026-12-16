---
description: "Decide which address to share, choose a built-in KinPage template and verify a domain change without losing the discussion."
---

# Domains and templates

First get a working [published site](/start/first-site). Keep its IPNS name and a known working public URL as references.

## Choose a reader address

| Address | What it opens |
| --- | --- |
| `https://ethna.me/ipns/<name>/` | The version resolved for an IPNS name |
| Snapshot URL copied from [KinPin](/kinpin/verify) | A specific edition while the snapshot is retained |
| `https://<label>.ethna.me/` | The gateway view for a supported single-label ENS name |
| Hosted URL from [KinPin](/kinpin/verify) | The most recent verified snapshot |

Replace the angle-bracketed text. Use a stable name for regular readers. To cite an edition, copy its snapshot URL. The `/ipfs/<cid>` path in a publish receipt identifies content. The public Ethna root domain does not serve that path.

## Connect a name

1. In **Site Settings**, review the site name, author, description and public links. Choose a built-in template and preview the homepage and an article.
2. For a regular domain, configure the actual web host, DNS records and HTTPS certificate with your provider. Entering the domain in KinPage updates generated links. It cannot configure that provider for you.
3. For ENS, copy the site's `ipns://` content address and verify the full name before updating the ENS content record in your own manager. Keep control of the wallet and site key.
4. Republish. Open the new HTTPS URL on a separate device. Test a nested article, an image and a link back to the homepage.

## Avoid splitting comments

Before changing paths or domains, record each article's [KinTalk topic](/kintalk/threads). Keep it stable through the change. Test one article with an existing discussion before applying a new template to the rest.

A search-engine indexing preference is public metadata. Keep private materials in local drafts.

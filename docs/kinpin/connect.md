---
description: "Register a published IPNS or ENS site, set the site token in KinPage and find the public hosted URL."
---

# Connect a site to KinPin

[KinPin](https://kinpin.eachroot.org/) follows a name, retrieves the site and checks it before serving a new version. Keep the publishing node online until the first verification finishes.

## Register the source

1. [Publish once](/start/first-site). Copy the site's IPNS name or supported ENS name. Keep the root CID for comparison.
2. Open [Activate](https://kinpin.eachroot.com/activate). Use Google, GitHub or an available wallet sign-in. Check your account's site allowance.
3. Choose a site identifier (slug) and enter the published name. A single article URL or a fixed CID cannot track future site updates.
4. In [Sites](https://kinpin.eachroot.com/console/sites), open the new site and compare its source with the name you recorded. Copy its site token privately.

## Connect the publisher

In KinPage, open **Site Settings → External Services → KinPin**. Check the service address `https://kinpin.eachroot.com`. Enter the site identifier and its matching token as requested, then save. Never send the IPNS private key to KinPin.

Publish a small update. After IPNS publication, the integration requests a sync. Other publishers can use the [sync API](/developers/api) or let KinPin check the name periodically.

## Find the right link

Copy the public address from the site details. Official hosted URLs take the form `https://<slug>--pin.ethna.me/`. A supported single-label ENS source can also opt into public gateway serving. Native IPNS sites can use the hosted URL and snapshots directly.

Keep the console URL private when sharing your site. [Check the verified version](/kinpin/verify) before closing the publishing computer.

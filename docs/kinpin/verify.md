---
description: "Compare the published IPFS path with the copy KinPin actually serves, and tell a delayed sync from a failed first fetch."
---

# Verify a root CID and read snapshots

A working website can still be one edition behind. Check the publishing result and the version KinPin serves before turning off the original node.

## Match the two versions

1. From your publisher, record the full site target, for example `/ipfs/<root-cid>`. Use the site directory, not the CID of a single image.
2. Open the site in [KinPin](https://kinpin.eachroot.com/console/sites). Compare the currently verified snapshot with that target. In the [API response](/developers/api), look at `current.path`. Include any subdirectory in the comparison.
3. If only `observed` matches, the service has seen the target. Wait until `current.path` also matches. `current.cid` identifies the root, and `current.verifiedAt` records the first verification of that snapshot.
4. Open the hosted site and check the new article and its assets. Then [test with the computer off](/start/offline).

## Read sync status

| Status | Next step |
| --- | --- |
| `pending` or `syncing` | Keep the source online. Wait for a completed check. |
| `ready` | Compare the serving path with your intended version. |
| `degraded` | An older verified version remains available. Check the last error and source availability. |
| `error` | There is no verified snapshot yet. Check the name and file availability before retrying. |

## Share a particular edition

The site's main URL follows verified updates. A snapshot link such as `https://<slug>--<snapshot-id>--pin.ethna.me/` selects one edition while it is retained. Copy the exact snapshot URL from KinPin. The snapshot ID differs from the root CID.

If a snapshot is current but a reader still sees an old homepage, try a fresh browser session and compare the configured domain with the hosted link.

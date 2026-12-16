---
description: "Decide which service to operate, what must survive a restart and how to test it before switching users."
---

# Choose what to self-host

You can keep using KinPage locally and host just one service. A personal site does not need a complete EachRoot installation.

## Match the service to the job

| Goal | Deploy | Preserve |
| --- | --- | --- |
| Keep a verified IPFS copy | [KinPin](/hosting/kinpin) | Site database, settings, secrets and Kubo data |
| Accept public replies | [KinTalk](/hosting/kintalk) | Topic rules, relay configuration and event database |
| Reach a desktop from Android | [KinLink](/hosting/kinlink) | Stable relay origin, desktop library and device authorizations |
| Publish ordinary HTML | A static web host | Generated files, assets and domain settings |

A private relay for one product cannot handle the other protocol. For a separate public IPFS gateway, review [Ethna Gateway](https://github.com/eachroot/ethna-gateway) and its operating requirements.

## Prepare the deployment

Start on an isolated host with a test site. Record the exact commit and image versions. Keep credentials and backups outside the public document root. Expose the intended HTTPS endpoint only. Check WebSocket support where required and avoid logging pairing links or authorization headers.

## Prove recovery

Restart the service. Verify the same article, snapshot or desktop connection again. Test restoring a backup into a separate environment before changing a production address. Keep the previous configuration and image until the check passes.

Use the [endpoint reference](/developers/endpoints) to update clients individually. When moving KinLink, reconcile active jobs before pairing again.

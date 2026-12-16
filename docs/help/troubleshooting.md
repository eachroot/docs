---
description: "Find the first failed step when a site is stale, an image is missing, comments disappear or a phone loses its connection."
---

# Troubleshooting

Keep the original draft and task receipt. Start with the last step you know worked.

Check [EachRoot Status](https://status.eachroot.org/) for recent problems with the relay, gateway, hosting API or websites. Open a row to see exactly what was tested. If the checks pass, continue below to check your site, account or device.

## The preview works but the public site fails

1. Verify that the reader URL starts with HTTPS and points to a public host. Check **Publish Tasks** for the correct site.
2. Open the IPFS status panel at the bottom of the left rail. Keep the node connected and check whether the site root was published and IPNS updated.
3. If you use KinPin, compare its [verified snapshot](/kinpin/verify) with the [name-based link](/kinpage/domains). If only the name is stale, check name resolution before rebuilding. If neither opens, ensure a provider has the complete site.

## The homepage is old or an image is missing

Compare [KinPin’s serving path](/kinpin/verify) with the new root. Check a snapshot and open the image directly. If the HTML is current but an asset fails, inspect its relative path and filename case, then check the attachment in KinPage.

## Comments are missing or duplicated

Open the actual article over HTTPS. Check that there is one component, an allowed script source and a working relay connection. Compare the [topic and relay](/kintalk/threads) with the previous page. For duplicate forms, see the [KinPage template note](/kintalk/kinpage).

## The phone timed out

Reopen the original desktop's task list before sending another submission. Check the relay origin, online status and device authorization. Follow [receipt recovery](/kinlink/send).

## Get help

Ask a usage question in [KinPage Discussions](https://github.com/eachroot/kinpage/discussions) or report a documentation error in [EachRoot Docs](https://github.com/eachroot/docs/issues). Include the platform, channel, version, exact step, expected behavior and observed error. Remove private text, keys and pairing details. Use [private security reporting](/help/privacy) for sensitive problems.

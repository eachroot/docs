---
description: "Connect Android to the correct Windows desktop by QR code or private pairing link and verify the relay after a restart."
---

# Pair a phone with KinLink

You need [KinPage on Windows](/kinpage/install) with a site and a [KinPage Mobile test build](/kinlink/android) on Android. Keep both devices online during pairing.

## Connect Windows

1. In **Settings → More Settings → Plugins**, enable **Mobile Remote** and open its settings. In the standalone 0.2.0 interface look under **Settings → Mobile Remote**.
2. Check the relay before enabling the connection. Use `https://kinlink.eachroot.com` or the HTTPS origin of [your own server](/hosting/kinlink). Do not append `/remote/v1`.
3. Wait until connected. Generate a new pairing QR code. Treat both the code and link as temporary credentials.

## Authorize the phone

In Android, open **Settings → Desktop connection → Pair desktop**. Scan the QR code on your own computer or paste the link privately. Review the desktop and relay, then confirm. Select this computer and check its online status and available sites.

If the expected site is missing, check the selected computer and its publishing permissions before submitting anything.

## Check a restart or a relay change

Quit and reopen KinPage. Verify the saved relay address and that the same phone reconnects without a new pairing. If you chose a private relay and see a different address, stop and check your installed version before sending a draft.

Changing the relay origin changes the connection identity. First [recover pending receipts](/kinlink/send), then generate a fresh code at the new address and pair again. To remove a lost device, revoke that phone in the Windows Mobile Remote settings.

---
description: "Submit a phone draft to a paired desktop, distinguish acceptance from publication and recover the same task after a timeout."
---

# Send a post and recover a missing receipt

Use a [paired phone](/kinlink/pair) and a desktop that supports shared publish tasks. Choose a test site and content suitable for public viewing.

## Send once

1. Write the post on Android. If the selected desktop supports images, choose a photo. Review the saved text and photo together.
2. Select **Publish**, verify the computer and destination site, then confirm once. When the desktop is offline, you can choose the option to publish when it returns.
3. Open **Publish Tasks** on the phone. Check the matching task in Windows. Once accepted, the desktop owns the job and can continue if the phone disconnects.
4. Open the resulting article link. If you enabled KinPin, [match the verified root](/kinpin/verify) before taking the desktop offline.

## Recover after a timeout

Reopen **Publish Tasks** with the original desktop selected. Leave the confirmed draft unchanged. The app can retry the same operation with its original ID and recover the same task. Starting a new submission may create a second article.

| Symptom | Action |
| --- | --- |
| Desktop offline or `503` | Reopen KinPage, reconnect the relay and return to the same task. |
| Authorization expired or `401` | Check the Windows device list and earlier task history before pairing again. |
| Desktop mismatch or `412` | Check the relay and selected library. Avoid sending to a replacement desktop. |
| Accepted but hosting failed | Open the existing job. Check the published article and KinPin separately. |

## Check for duplicates

Compare the article title, destination and time in the desktop task list. A recovered receipt should lead back to one task and one article. For integrations, see [operation IDs and task IDs](/developers/api).

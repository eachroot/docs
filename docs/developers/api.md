---
description: "Check public service endpoints, compare KinPin versions and recover an accepted KinLink publishing operation."
---

# APIs and publishing receipts

## Public checks

These requests require no credentials. Run them in a shell with curl. On Windows use `curl.exe`.

```sh
curl -fsS https://kinpin.eachroot.com/healthz
curl -i https://kinlink.eachroot.com/healthz
curl -fsS -H 'Accept: application/nostr+json' https://kintalk.eachroot.com/
```

Expect JSON with `status` set to `ok`, HTTP 204, and a NIP-11 relay information document respectively. Each check covers reachability. Full acceptance still needs a real site, a paired device or a signed test comment.

## KinPin site API

Use the matching site's Bearer credential from a trusted publisher. Keep it out of browser bundles and logs. With `https://kinpin.eachroot.com` as the origin, use the following operations.

| Request | Interpret the result |
| --- | --- |
| `POST /api/v1/sites/{slug}/sync` with an empty body | 202 queues a check. |
| `GET /api/v1/sites/{slug}` | Inspect `status` and `current.path`. Only mark this release verified after a full target match. |

Preserve the local publishing outcome separately from the remote sync. See the [KinPin API](https://github.com/eachroot/kinpin/blob/main/API.md) for authentication, quotas and snapshots.

## KinLink task identity

The phone uses `/remote/v1/desktops/{hostId}/mobile/` at the relay. First read `GET workspace` and check the desktop ID and supported features.

For `POST publish-tasks` persist the selected site, payload and operation key before sending. Use the device credential, `X-KinLink-Desktop-Id` and `Idempotency-Key`. If a response is lost, resend identical input with the original key. An accepted retry can return 200 or 202 with the original task. Query `GET publish-tasks/{taskId}` for its outcome.

Review the [mobile protocol](https://github.com/eachroot/kinpage-mobile/blob/main/docs/mobile-publish-tasks.md) before implementing a client. A local desktop API uses a different path and authorization model.

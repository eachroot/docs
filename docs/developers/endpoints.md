---
description: "Look up the public project sites, hosted APIs, WebSocket endpoints and reader URLs used across EachRoot."
---

# Domain and protocol reference

## Project sites

[Service status](https://status.eachroot.org/) shows recent public checks. The [JSON endpoint](https://status.eachroot.org/api/status.json) reports `state` and `checkedAt` (Unix milliseconds). Treat `unknown` as missing or stale evidence.

[EachRoot](https://eachroot.org/) introduces the ecosystem. [KinPage](https://kinpage.eachroot.org/), [KinPin](https://kinpin.eachroot.org/), [KinTalk](https://kintalk.eachroot.org/) and [KinLink](https://kinlink.eachroot.org/) have individual product sites. Project introductions and guides use `eachroot.org`. Use the service origins below in applications.

## Hosted services

| Endpoint | Client and role |
| --- | --- |
| `https://kinpin.eachroot.com/console` | Site owner’s browser, account and hosting |
| `https://kinpin.eachroot.com/api/v1/` | KinPin management API |
| `wss://kinpin.eachroot.com/` | IPFS node transport for transferring content |
| `https://cdn.eachroot.com/kintalk/v1/comments.js` | KinTalk-kit browser script |
| `wss://kintalk.eachroot.com/` | Nostr events and subscriptions for comments |
| `https://kinlink.eachroot.com` | Relay origin entered in Mobile Remote |
| `wss://kinlink.eachroot.com/remote/v1/connect` | Outbound Windows desktop connection |

The three WebSocket endpoints carry different protocols. A web page that only displays comments needs the KinTalk relay. It has no reason to connect to the IPFS node or the phone relay.

## Reader addresses

[Ethna Gateway](https://ethna.me/) resolves public content. Use `https://ethna.me/ipns/<name>/` for a mutable name. A content path such as `/ipfs/<cid>` identifies a specific version in a publishing receipt. The public Ethna root domain does not serve this path. A supported ENS name can use `https://<label>.ethna.me/`. For KinPin's verified copy, use the [URLs returned by the service](/kinpin/verify). `https://dns.ethna.me/dns-query` is a DNS-over-HTTPS endpoint.

See [APIs and receipts](/developers/api) for read-only checks.

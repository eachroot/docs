---
description: "Start the device relay locally and put it behind an HTTPS proxy that preserves WebSocket upgrades and publishing receipts."
---

# Run a KinLink device relay

The relay holds live connections in memory. Windows retains device permissions, accepted work and publishing results. Use a stable hostname you control.

## Build and check locally

With the Go toolchain required by [KinLink](https://github.com/eachroot/kinlink), run these commands in a shell.

```sh
git clone https://github.com/eachroot/kinlink.git
cd kinlink
go test ./...
go build -o kin-remote ./cmd/kin-remote
./kin-remote -listen 127.0.0.1:8781
```

From another terminal run `curl -i http://127.0.0.1:8781/healthz`. Expect **204** and an empty body.

## Configure HTTPS and WSS

Use the [Nginx example](https://github.com/eachroot/kinlink/blob/main/deploy/nginx/kinlink.eachroot.com.conf) as a reference. Replace the domain, certificate and upstream to match your deployment. A host process and a Docker network use different upstream addresses.

Proxy `/remote/v1/` without redirects. Preserve WebSocket upgrades, request paths, queries, authorization, `X-KinLink-Desktop-Id` and `Idempotency-Key`. Keep responses out of caches and credentials out of logs.

## Check a complete round trip

Verify the public health endpoint. Enter your HTTPS origin in Mobile Remote on Windows, restart and check the saved address. [Pair a test phone](/kinlink/pair). Submit one sample with a picture, reconnect the phone and [recover the original task](/kinlink/send).

If moving an existing relay to a new domain, reconcile pending submissions first. Changing the origin requires a new pairing.

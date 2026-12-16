---
description: "Start a local strfry relay with an explicit article policy and test read, reply and persistence before exposing it."
---

# Run a KinTalk comment relay

Use a Linux host with Git, Docker Engine and Compose v2. The relay accepts Nostr events. The [web component](/kintalk/embed) is installed on the article separately.

## Set the write policy

```sh
git clone https://github.com/eachroot/kintalk.git
cd kintalk
test -e config/topics.txt || cp config/topics.example.txt config/topics.txt
```

Edit `config/topics.txt`. For a private pilot, replace the examples with one `topic` rule for the [exact identifier](/kintalk/threads) on your test article. The line below illustrates the format.

```text
topic https://journal.example/30ee7516-4a16-4e7c-bb21-8bdf9c8cff01/
```

## Check the relay

```sh
docker compose config --quiet
docker compose up -d --build --wait
curl -fsS -H 'Accept: application/nostr+json' http://127.0.0.1:7777/
```

Check that `supported_nips` contains `11`. This verifies relay information. For discussion, also test NIP-22 `kind:1111` and uppercase `#I` subscriptions.

## Connect the article

Follow the [deployment guide](https://github.com/eachroot/kintalk/blob/main/docs/deployment.md) to proxy WebSocket upgrades through a trusted HTTPS origin. Set your `wss://` address in KinPage or `data-relay`. Test a comment and a reply on the allowed article, restart the relay and check both again.

Back up the `db` volume and topic rules. Follow the [registry reload procedure](https://github.com/eachroot/kintalk/blob/main/docs/configuration.md) after changing policy. Keep the same project name.

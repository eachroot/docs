---
description: "Bring up a fresh KinPin and Kubo deployment with Docker Compose, verify the local API and plan for data recovery."
---

# Run a private KinPin instance

These steps are for a **new instance**. For an existing deployment, first identify the Compose project and volumes using the [KinPin operations guide](https://github.com/eachroot/kinpin#server-configuration).

## Start on a local host

Install Git and Docker with Compose. In PowerShell, clone the repository and create a private copy of the example settings.

```powershell
git clone https://github.com/eachroot/kinpin.git
Set-Location kinpin
if (Test-Path .env) { throw 'Existing configuration' }
Copy-Item .env.example .env
```

Set `KINPIN_TOKEN` in the local `.env` to a fresh high-entropy secret. Keep this administrative credential out of the site configuration and Git. Read the settings before starting services.

```powershell
docker compose config --quiet
docker compose up --build -d
curl.exe -fsS --noproxy localhost http://localhost:8790/healthz
```

Expect HTTP 200 with `{"status":"ok"}`. Leave Kubo's management interface private.

## Verify real storage

Configure your own hostnames and HTTPS in the [server settings](https://github.com/eachroot/kinpin#server-configuration) before public use. Register a test IPNS source. Wait for [a matching verified path](/kinpin/verify). Check the homepage, an image and a snapshot with the original publisher offline.

## Preserve both volumes

The default project uses `kinpin_hosting-state` and `kinpin_kubo-data`. Confirm the actual mounts. Take consistent backups of both and protect the matching settings. Changing the project name can create empty volumes. If a site disappears after an upgrade, check mounts before registering it again.

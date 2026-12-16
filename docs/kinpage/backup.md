---
description: "Protect your IPNS identity and private drafts before moving a KinPage library to a new computer."
---

# Backup and migration

A published site, a site export and a full local library contain different things. Choose the copy that will let you recover the work you care about.

## Choose what to save

| Copy | Use it for | Important limit |
| --- | --- | --- |
| Public pages or a KinPin snapshot | Checking what readers saw | Cannot restore the private publishing identity |
| `.planet` site backup | Moving a supported site and its IPNS key | Excludes private drafts and their new attachments |
| Complete, closed library | Keeping local data, including draft files | Some service credentials depend on the Windows user |

::: warning Treat backups as secrets
A `.planet` backup can contain an **unencrypted IPNS private key** and credentials from imported archives. Keep encrypted offline copies. Never upload one to a public issue or a web host.
:::

## Make a consistent copy

1. Record the IPNS name, article count and last published version. Save open drafts and wait for publishing tasks to settle. Export the site using its backup action.
2. Quit KinPage completely. Locate the actual library, including any custom storage directory. Copy the whole directory to protected storage, including attachments and any `library.json.journal` alongside `library.json`.
3. Keep the snapshot and journal from the same point in time. Do not replace one file with a newer or older copy or remove the journal to bypass a startup error.

## Test a restore

Use a separate empty profile with publishing disabled. Import a copy of the exported site, check the IPNS name and preview several articles and attachments. Check private drafts against the full library separately. Reconfigure services that require fresh credentials.

Keep the source computer and original backup until checks pass. When moving, pick one computer to publish with that identity. If import reports an unsupported template or inconsistent data, retain the original files and [report the error](/help/troubleshooting) without attaching the backup.

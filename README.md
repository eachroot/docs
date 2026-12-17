<a name="eachroot-docs--森邻文档"></a>

# [![EachRoot Docs](readme-assets/header.svg)](https://docs.eachroot.org/)

**English** · [简体中文](README.zh-CN.md) · [Browse all guides](https://docs.eachroot.org/) · [How EachRoot works](https://docs.eachroot.org/start/overview.html) · [EachRoot website](https://eachroot.org/)

Build your personal site, keep it online and connect with readers on your own terms.

## What would you like to do?

| Start here | How to tell it worked |
| --- | --- |
| **[Publish your first post](https://docs.eachroot.org/start/first-site.html)** with [KinPage for Windows](https://docs.eachroot.org/kinpage/install.html) | Open the public link on a second device and check the article and its images. |
| **[Pair an Android phone](https://docs.eachroot.org/kinlink/pair.html)** with your computer | Your phone shows the desktop online and lists the sites you can send drafts to. |
| **[Keep a site online](https://docs.eachroot.org/kinpin/connect.html)** with KinPin | [Verify the root CID](https://docs.eachroot.org/kinpin/verify.html) and open a snapshot with your computer off. |
| **Add comments** [in KinPage](https://docs.eachroot.org/kintalk/kinpage.html) or [on another website](https://docs.eachroot.org/kintalk/embed.html) | Open a published article and look for a single discussion area below it. |

**Help** · [Release channels](https://docs.eachroot.org/help/releases.html) · [Service status](https://status.eachroot.org/) · [Troubleshooting](https://docs.eachroot.org/help/troubleshooting.html) · [Privacy and security](https://docs.eachroot.org/help/privacy.html)

**For operators and developers** · [Choose a service to host](https://docs.eachroot.org/hosting/choose.html) · [Domains and protocols](https://docs.eachroot.org/developers/endpoints.html) · [APIs and receipts](https://docs.eachroot.org/developers/api.html)

## Preview and verify

Use Node.js 24, npm and Google Chrome. The VitePress version is pinned in the lockfile.
The site is static and uses local search. No account, API key or search provider is needed.

```sh
npm ci
npm run dev
```

Run `npm test` to build the site, check bilingual routes, links, assets, metadata
and open the production build in headless Chrome. To inspect it manually, use
`npm run preview`. After deployment use `node scripts/browser.mjs --live`.

## Edit a guide

1. Update the Markdown in `docs/` and its counterpart with the same path under
   `docs/zh/`. For a new page, add its slug and titles to [the guide index](docs/.vitepress/guides.mjs).
2. Write task-based steps with an expected result and a recovery path. Verify
   product names, service addresses and version-specific behavior against the
   relevant [EachRoot repository](https://github.com/eachroot) and distribution channel.
3. Use sample data. Remove credentials, private drafts and pairing codes. Do
   not add external-link badges or third-party scripts.
4. Open a pull request. Pull requests build and test both languages.
   GitHub Pages publishes only the tested artifact from `main` to `docs.eachroot.org`.
   To roll back, revert the relevant change through another checked pull request.

The wordmark and product illustrations follow EachRoot's visual identity.
Source files live in [docs/public/](docs/public/). The custom theme lives in [the theme directory](docs/.vitepress/theme/).

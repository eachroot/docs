# EachRoot Docs · 森邻文档

[English](https://docs.eachroot.org/) · [简体中文](https://docs.eachroot.org/zh/) · [EachRoot](https://eachroot.org/)

User guides for KinPage, KinPin, KinTalk and KinLink. The site also includes
self-hosting instructions, developer references, privacy guidance and troubleshooting.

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
   `docs/zh/`. For a new page, add its slug and titles to `docs/.vitepress/guides.mjs`.
2. Write task-based steps with an expected result and a recovery path. Verify
   product names, service addresses and version-specific behavior against the
   relevant [EachRoot repository](https://github.com/eachroot) and distribution channel.
3. Use sample data. Remove credentials, private drafts and pairing codes. Do
   not add external-link badges or third-party scripts.
4. Open a pull request. Pull requests build and test both languages.
   GitHub Pages publishes only the tested artifact from `main` to `docs.eachroot.org`.
   To roll back, revert the relevant change through another checked pull request.

The wordmark and product illustrations follow EachRoot's visual identity.
Source files live in `docs/public/`. The custom theme lives in `docs/.vitepress/theme/`.

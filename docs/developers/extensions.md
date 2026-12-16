---
description: "Choose between a site template, an embedded component and a desktop integration, then test the result in an isolated site."
---

# Develop plugins and themes

## Change the public site

For layout changes, start with **Site Settings → Templates** in KinPage. Use a separate test site. A directory imported as a template needs `template.json`, `templates/` and `assets/` at its root. Review scripts and external requests before importing.

Check the homepage, a long article, relative asset links, a missing cover image and a narrow viewport. Publish a test copy and open a nested URL directly. Keep the original template available until the new output works.

For a reusable discussion widget, see [KinTalk-kit](/kintalk/embed). Load it once per article and preserve the topic across theme changes.

## Extend the desktop

The [application plugin design](https://github.com/eachroot/kinpage/blob/main/windows/docs/application-plugin-system.md) describes native UI, settings, lifecycles and host-managed resources. Check the [registered plugins](https://github.com/eachroot/kinpage/blob/main/windows/internal/nativeui/plugins.go) for the build you target. A design for third-party installation does not guarantee a public package loader in an installed release.

For a publishing target, review the [publishing extension design](https://github.com/eachroot/kinpage/blob/main/windows/docs/plugin-system.md). Keep per-target results. A remote failure should be recoverable without duplicating a successful article.

## Contribute a change

Use a test profile. Exercise enable, disable, restart, cancellation, unavailable networks and preserved settings. Record the version, steps and outcome in the [appropriate repository](https://github.com/eachroot). Remove credentials and private data from examples.

# [![森邻文档 EachRoot Docs](readme-assets/header.svg)](https://docs.eachroot.org/zh/)

[English](README.md) · **简体中文** · [全部指南](https://docs.eachroot.org/zh/) · [认识森邻](https://docs.eachroot.org/zh/start/overview.html) · [森邻官网](https://eachroot.org/zh/)

从发布第一篇文章开始，搭建自己的站点，让读者随时访问、留言和回复。

## 你想先做什么？

| 从这里开始 | 怎样算成功 |
| --- | --- |
| 用 [Windows 版邻页](https://docs.eachroot.org/zh/kinpage/install.html) **[发布第一篇文章](https://docs.eachroot.org/zh/start/first-site.html)** | 换一台设备打开公开网址，确认文章和配图都能显示。 |
| **[配对 Android 手机和电脑](https://docs.eachroot.org/zh/kinlink/pair.html)** | 手机上能看到电脑在线，也能选到要交稿的站点。 |
| **[用邻存托管站点](https://docs.eachroot.org/zh/kinpin/connect.html)** | [核对根 CID](https://docs.eachroot.org/zh/kinpin/verify.html) 后，关闭发布用的电脑，试着从另一台设备打开快照。 |
| 给[邻页站点](https://docs.eachroot.org/zh/kintalk/kinpage.html)或[其他网站](https://docs.eachroot.org/zh/kintalk/embed.html)**加评论** | 打开已发布的文章，正文下方应当只有一个讨论区。 |

**使用帮助** · [版本与发布渠道](https://docs.eachroot.org/zh/help/releases.html) · [服务状态](https://status.eachroot.org/zh/) · [常见问题排查](https://docs.eachroot.org/zh/help/troubleshooting.html) · [隐私与安全](https://docs.eachroot.org/zh/help/privacy.html)

**自建与开发** · [选择自建服务](https://docs.eachroot.org/zh/hosting/choose.html) · [域名与协议](https://docs.eachroot.org/zh/developers/endpoints.html) · [接口与回执](https://docs.eachroot.org/zh/developers/api.html)

## 在本地预览与验证

准备 Node.js 24、npm 和 Google Chrome。锁文件指定了 VitePress 版本。文档站生成静态页面，搜索在本地完成，无需账号、API 密钥或第三方搜索服务。

```sh
npm ci
npm run dev
```

运行 `npm test` 构建站点，检查双语路由、链接、资源与页面元数据，并在无头 Chrome 中测试构建结果。手动预览用 `npm run preview`，部署后用 `node scripts/browser.mjs --live` 验证线上站点。

## 修改指南

1. 修改 `docs/` 下的英文页面时，请同步修改 `docs/zh/` 下对应的中文页面。新增页面还需在[指南索引](docs/.vitepress/guides.mjs)登记路径和双语标题。
2. 每篇指南围绕一个任务，写清操作、预期结果和失败后如何恢复。对照[各项目仓库](https://github.com/eachroot)和实际发布渠道核对产品名称、服务地址和版本差异。
3. 示例只用演示数据，移除凭据、私人草稿和配对码。请勿加入外链徽章或第三方脚本。
4. 提交拉取请求，双语页面会一起构建和测试。GitHub Pages 只将 `main` 上通过测试的产物发布到 `docs.eachroot.org`。回滚时通过新的拉取请求撤销对应改动并重新验证。

字标和插画沿用森邻的视觉设计。原始文件在 [docs/public/](docs/public/)，页面样式见[自定义主题](docs/.vitepress/theme/)。

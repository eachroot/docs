---
description: "选择 Windows x64 商店版或 GitHub 独立安装包，核对版本和升级后的站点数据。"
---

# 安装与升级邻页

[KinPage（邻页）](https://kinpage.eachroot.org/zh/) 适用于 Windows x64。商店版和独立安装包分别发布。如果电脑上已安装邻页，建议通过原来的渠道更新。

## Microsoft Store 商店版

1. 打开[邻页商店条目](https://apps.microsoft.com/detail/9NJ4SKP15ZSD)，选择安装或更新。
2. 如果已经安装，可在商店的库中检查更新。保留现有应用和站点数据。
3. 启动邻页。在 Windows「设置 → 应用 → 已安装的应用」中查看版本，再确认站点能正常打开。

商店版 **0.3.0** 包含邻语评论插件。各篇指南适用的版本见[版本与发布渠道](/zh/help/releases)。

## 独立安装包

打开 [GitHub 0.3.1 发布页](https://github.com/eachroot/kinpage/releases/tag/v0.3.1)，从同一次发布下载 `kinpage-safe-setup-0.3.1-amd64.exe` 和 `SHA256SUMS.txt`。在下载目录用 PowerShell 运行以下命令。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\kinpage-safe-setup-0.3.1-amd64.exe
```

在校验文件中找到安装包文件名对应的那一行，逐位比对校验值。如果不一致，请停止安装。GitHub 上的 EXE 和 MSIX 均未签名，请保留 Windows 安全设置。需要签名更新时，请使用 Microsoft Store。

升级已有独立版时，先备份资料库并退出邻页，保留原安装目录。0.3.1 的主程序名为 `KinPage.exe`。

仍使用 **0.2.0** 时，托管地址手动填写 `https://kinpin.eachroot.com`，手机配对地址填写 `https://kinlink.eachroot.com`。要使用内置的邻语评论功能，请先升级邻页。

## 升级前后检查

- 等发布任务全部结束后，再[备份资料库和草稿](/zh/kinpage/backup)。
- 更新后打开旧站点，核对 IPNS 名称，打开一篇已保存的草稿，再预览一篇带图文章。
- 如果站点没有出现，先保留原资料库，核对 Windows 用户、安装渠道和数据目录，暂缓新建同名站点。

接下来可以[创建第一个站点](/zh/start/first-site)或[连接手机](/zh/kinlink/pair)。

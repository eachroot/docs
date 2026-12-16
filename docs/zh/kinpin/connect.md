---
description: "登记已发布的 IPNS 或 ENS 站点，在邻页中配置站点令牌，找到给读者使用的托管网址。"
---

# 将站点接入邻存

[KinPin（邻存）](https://kinpin.eachroot.org/zh/) 会跟踪站点名称、抓取文件，在核验通过后提供新版。首次核验结束前，请保持发布节点在线。

## 登记来源

1. [先发布一次](/zh/start/first-site)，复制站点的 IPNS 名称或支持的 ENS 名称。另存根 CID 用于核对。
2. 打开[开通页](https://kinpin.eachroot.com/activate)，选择 Google、GitHub 或页面提供的钱包方式登录。查看账号可登记的站点名额。
3. 选定站点标识（slug），填写已发布的名称。单篇文章网址或某个固定 CID 无法跟踪站点以后的更新。
4. 在[站点列表](https://kinpin.eachroot.com/console/sites)打开新站点，比对登记来源和刚才记录的名称。私下复制该站点的令牌。

## 连接发布端

在邻页中打开「站点设置 → 外部服务 → KinPin」，核对服务地址 `https://kinpin.eachroot.com`。按界面提示填写站点标识和对应令牌，保存设置。切勿把 IPNS 私钥发给邻存。

发布一处小改动。IPNS 发布成功后，集成会请求同步。使用其他发布工具时，可以调用[同步接口](/zh/developers/api)，也可以等待邻存定期检查名称。

## 找到读者网址

从站点详情复制公开链接。官方托管地址形如 `https://<站点标识>--pin.ethna.me/`。符合条件的单级 ENS 来源还可以选择通过公共网关提供已核验版本。原生 IPNS 站点可直接使用托管网址和快照。

分享时请使用读者网址，自己保管工作台入口。关闭发布电脑前，[核对已验证版本](/zh/kinpin/verify)。

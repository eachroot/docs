---
description: "查询森邻产品网站、服务接口、WebSocket 连接和读者访问地址的用途。"
---

# 域名与协议速查

## 项目网站

[服务状态页](https://status.eachroot.org/zh/)展示最近的公开检查结果。[JSON 接口](https://status.eachroot.org/api/status.json)提供当前状态 `state` 和检查时间 `checkedAt`（Unix 毫秒时间戳）。`unknown` 表示缺少有效采样或数据已过期。

[EachRoot 森邻](https://eachroot.org/zh/)介绍整个生态。[KinPage](https://kinpage.eachroot.org/zh/)、[KinPin](https://kinpin.eachroot.org/zh/)、[KinTalk](https://kintalk.eachroot.org/zh/)、[KinLink](https://kinlink.eachroot.org/zh/) 各有独立产品站。项目介绍和文档使用 `eachroot.org`。在应用中配置服务时，请按下表选择。

## 官方服务

| 地址 | 客户端与用途 |
| --- | --- |
| `https://kinpin.eachroot.com/console` | 站主通过浏览器管理账号与托管 |
| `https://kinpin.eachroot.com/api/v1/` | 邻存管理 API |
| `wss://kinpin.eachroot.com/` | IPFS 节点传输内容的直连入口 |
| `https://cdn.eachroot.com/kintalk/v1/comments.js` | KinTalk-kit 浏览器组件脚本 |
| `wss://kintalk.eachroot.com/` | Nostr 评论事件与订阅 |
| `https://kinlink.eachroot.com` | 在「手机远程」中填写的设备中继源地址 |
| `wss://kinlink.eachroot.com/remote/v1/connect` | Windows 桌面端主动建立的连接 |

三个 WebSocket 地址分别传输不同协议的数据。只展示评论的网页使用邻语中继即可，无需连接 IPFS 节点或手机中继。

## 供读者访问的网址

[Ethna 网关](https://ethna.me/)为读者提供公开内容的访问入口。通过 `https://ethna.me/ipns/<名称>/` 可以按名称访问持续更新的站点。发布回执中的 `/ipfs/<CID>` 标识某个版本，Ethna 根域没有开放这条访问路径。支持的 ENS 名称可以使用 `https://<名称>.ethna.me/`。要访问邻存已核验的副本，使用[服务返回的网址](/zh/kinpin/verify)。`https://dns.ethna.me/dns-query` 是 DNS over HTTPS 端点。

只读检查步骤见[接口与回执](/zh/developers/api)。

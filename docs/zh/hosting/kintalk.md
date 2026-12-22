---
description: "为指定文章配置写入规则，启动本地 strfry 中继，对外开放前先测试能否读取和回复评论，并确认重启后评论仍在。"
---

# 自建 KinTalk 评论中继

准备带 Git、Docker Engine 和 Compose v2 的 Linux 主机。中继接收 Nostr 事件，文章页需要另外接入[网页组件](/zh/kintalk/embed)。

## 设置写入规则

```sh
git clone https://github.com/eachroot/kintalk.git
cd kintalk
test -e config/topics.txt || cp config/topics.example.txt config/topics.txt
```

编辑 `config/topics.txt`。小范围试用时，将示例替换为一条 `topic` 规则，准确填写测试文章的[讨论标识](/zh/kintalk/threads)。格式参考下例。

```text
topic https://journal.example/30ee7516-4a16-4e7c-bb21-8bdf9c8cff01/
```

## 检查中继

```sh
docker compose config --quiet
docker compose up -d --build --wait
curl -fsS -H 'Accept: application/nostr+json' http://127.0.0.1:7777/
```

检查 `supported_nips` 是否包含 `11`。这一步确认能读到中继信息。讨论功能还需要测试 NIP-22 的 `kind:1111` 和大写 `#I` 订阅。

## 在文章页接入中继

按[部署指南](https://github.com/eachroot/kintalk/blob/main/docs/deployment.md)配置可信 HTTPS 入口和 WebSocket 升级。在邻页或 `data-relay` 中填写自己的 `wss://` 地址。在已允许的文章下测试留言和回复，重启中继后再查看两条消息。

备份 `db` 数据卷和讨论规则。修改策略后按[规则重载流程](https://github.com/eachroot/kintalk/blob/main/docs/configuration.md)操作，保留原项目名。

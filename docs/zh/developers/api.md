---
description: "用只读请求检查官方服务，核对邻存托管的站点版本，找回电脑已受理的发布任务。"
---

# 接口与发布回执

## 公共只读检查

以下请求无需凭据。在安装了 curl 的终端执行，Windows 下使用 `curl.exe`。

```sh
curl -fsS https://kinpin.eachroot.com/healthz
curl -i https://kinlink.eachroot.com/healthz
curl -fsS -H 'Accept: application/nostr+json' https://kintalk.eachroot.com/
```

预期依次返回 `status` 为 `ok` 的 JSON、HTTP 204 和 NIP-11 中继信息文档。这些结果说明入口可达。要确认各项功能是否正常，还需根据服务类型，用实际站点、已配对的设备或带签名的测试评论进行验证。

## 邻存站点 API

可信发布端使用对应站点的 Bearer 凭据。不要把它写进浏览器脚本或日志。以 `https://kinpin.eachroot.com` 为源地址，调用下面的接口。

| 请求 | 如何判断结果 |
| --- | --- |
| `POST /api/v1/sites/{slug}/sync`，请求体留空 | 202 表示检查已排队。 |
| `GET /api/v1/sites/{slug}` | 查看 `status` 与 `current.path`。只有当 `current.path` 与目标路径完全一致时，才能将本次核验标记为成功。 |

本地发布结果与远端同步结果分开记录。认证、配额和快照字段见[邻存 API](https://github.com/eachroot/kinpin/blob/main/API.md)。

## 邻通发布任务的标识与回执

手机经中继访问 `/remote/v1/desktops/{hostId}/mobile/`。先调用 `GET workspace`，核对桌面端标识，确认它支持哪些功能。

发起 `POST publish-tasks` 前，持久化目标站点、请求内容和操作键。请求携带设备凭据、`X-KinLink-Desktop-Id` 和 `Idempotency-Key`。回执丢失后，用原键重发相同内容。如果电脑已受理该操作，接口可返回 200 或 202，并附上原任务的信息。用 `GET publish-tasks/{taskId}` 查询最终结果。

编写客户端前请查看[移动任务协议](https://github.com/eachroot/kinpage-mobile/blob/main/docs/mobile-publish-tasks.md)。桌面本地接口使用单独的路径与认证方式。

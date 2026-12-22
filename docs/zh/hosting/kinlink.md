---
description: "本地启动设备中继，配置 HTTPS 反向代理，确保请求能升级到 WebSocket，发布回执能正常返回。"
---

# 自建 KinLink 设备中继

中继在内存中维护在线连接。设备权限、已受理的稿件和发布结果保存在 Windows 桌面端。选择一个由自己管理、可以长期使用的主机名。

## 本地构建与检查

按 [KinLink 仓库](https://github.com/eachroot/kinlink)的要求准备 Go 工具链，在终端执行以下命令。

```sh
git clone https://github.com/eachroot/kinlink.git
cd kinlink
go test ./...
go build -o kin-remote ./cmd/kin-remote
./kin-remote -listen 127.0.0.1:8781
```

另开终端执行 `curl -i http://127.0.0.1:8781/healthz`。预期返回 **204**，响应体为空。

## 配置 HTTPS 和 WSS

参考 [Nginx 示例](https://github.com/eachroot/kinlink/blob/main/deploy/nginx/kinlink.eachroot.com.conf)，将域名、证书和上游地址替换为实际配置。宿主机进程和 Docker 私有网络使用的上游地址不同。

原样转发 `/remote/v1/`，避免跨域跳转。保留 WebSocket 升级、请求路径、查询参数、授权头、`X-KinLink-Desktop-Id` 和 `Idempotency-Key`。避免缓存响应或在日志中记录凭据。

## 从手机交稿到收到回执，完整测试一次

从公网访问中继的健康检查接口。在 Windows「手机远程」中输入自己的 HTTPS 源地址，重启邻页后核对保存的地址是否正确。[配对测试手机](/zh/kinlink/pair)，交一篇带图的测试稿，断线再连接，确认[找回的是原任务](/zh/kinlink/send)。

已有服务迁移域名前，先核对待交稿件。变更源地址后需要重新配对。

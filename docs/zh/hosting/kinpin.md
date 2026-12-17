---
description: "使用 Docker Compose 新建邻存与 Kubo 实例，验证本地接口，准备数据恢复。"
---

# 自建 KinPin

以下步骤仅用于**新实例**。已有部署请先按[邻存运维说明](https://github.com/eachroot/kinpin/blob/main/README.zh-CN.md#服务器配置)核对 Compose 项目名和数据卷。

## 在本机启动

安装 Git 和带 Compose 的 Docker。在 PowerShell 中克隆仓库，创建一份私有配置文件。

```powershell
git clone https://github.com/eachroot/kinpin.git
Set-Location kinpin
if (Test-Path .env) { throw 'Existing configuration' }
Copy-Item .env.example .env
```

将本地 `.env` 中的 `KINPIN_TOKEN` 设置为新生成的高强度随机值。管理凭据应单独保管，不能写入站点配置或提交到 Git。启动前先核对各项配置。

```powershell
docker compose config --quiet
docker compose up --build -d
curl.exe -fsS --noproxy localhost http://localhost:8790/healthz
```

预期 HTTP 200，返回 `{"status":"ok"}`。保持 Kubo 管理接口仅内部可用。

## 验证实际存储

对外使用前，按[服务器配置](https://github.com/eachroot/kinpin/blob/main/README.zh-CN.md#服务器配置)设置自己的域名与 HTTPS。登记一个测试 IPNS 来源，等[核验路径与目标一致](/zh/kinpin/verify)。让原发布端离线，打开首页、图片和一个快照。

## 同时保护两个数据卷

默认项目使用 `kinpin_hosting-state` 与 `kinpin_kubo-data`。检查实际挂载，制作两者的一致备份，单独保管配套设置。改动项目名可能创建空卷。升级后看不到站点时，先核对挂载，再决定是否重新登记。

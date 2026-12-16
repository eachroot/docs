---
description: "选择站点模板、嵌入式组件或桌面集成，在隔离站点里验证改动。"
---

# 插件与主题开发

## 改变公开站点

修改排版时，先在独立测试站点打开邻页「站点设置 → 模板」。手动导入模板需要在根目录包含 `template.json`、`templates/` 和 `assets/`。导入前检查脚本和外部请求。

检查首页、长文章、相对资源路径、缺少封面图和窄屏页面。发布一份测试副本，直接打开深层链接。新模板通过验证前保留原模板。

需要可复用的讨论组件时，参考 [KinTalk-kit](/zh/kintalk/embed)。每篇文章只加载一次，更换主题时保留原讨论标识。

## 扩展桌面端

[应用级插件设计](https://github.com/eachroot/kinpage/blob/main/windows/docs/application-plugin-system.md)介绍原生界面、设置、生命周期和宿主管理的运行资源。对照目标版本[已注册的插件](https://github.com/eachroot/kinpage/blob/main/windows/internal/nativeui/plugins.go)核实功能。第三方安装方案仍有设计中的部分，不能据此假定安装版已经开放通用加载接口。

开发新的发布目标时，阅读[发布扩展设计](https://github.com/eachroot/kinpage/blob/main/windows/docs/plugin-system.md)。各个目标分别记录结果，让远端失败能够单独恢复，避免重复发表已成功的文章。

## 提交改动

使用测试资料库。覆盖启用、停用、重启、取消、断网和设置保留。在[对应仓库](https://github.com/eachroot)记录版本、操作和结果。示例中移除凭据与私人数据。

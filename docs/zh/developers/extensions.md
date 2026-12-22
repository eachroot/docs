---
description: "选择站点模板、嵌入式组件或桌面集成，在隔离站点里验证改动。"
---

# 插件与主题开发

## 修改网站模板与评论组件

修改排版时，先在独立测试站点打开邻页「站点设置 → 模板」。手动导入的模板必须在根目录下包含 `template.json`、`templates/` 和 `assets/`。导入前检查脚本和外部请求。

查看首页和长文章的排版，确认使用相对路径的资源都能正常加载。再检查文章没有封面图时的显示效果和窄屏上的布局。发布一份测试副本，直接打开深层链接。新模板通过验证前保留原模板。

需要可复用的讨论组件时，参考 [KinTalk-kit](/zh/kintalk/embed)。每篇文章只加载一次，更换主题时保留原讨论标识。

## 扩展桌面端

[应用级插件设计](https://github.com/eachroot/kinpage/blob/main/windows/docs/application-plugin-system.md)介绍原生界面、设置、生命周期和宿主管理的运行资源。对照目标版本[已注册的插件](https://github.com/eachroot/kinpage/blob/main/windows/internal/nativeui/plugins.go)核实功能。第三方插件的安装方式仍有部分细节在设计中。请以实际安装的版本为准，不能仅凭设计文档就认定它已开放通用插件加载接口。

开发新的发布目标时，阅读[发布扩展设计](https://github.com/eachroot/kinpage/blob/main/windows/docs/plugin-system.md)。为每个发布目标单独记录结果。某个远端发布失败时，只重试该目标，避免在其他目标上重复发布。

## 提交改动

请使用测试资料库，依次验证插件启用、停用、重启、取消操作和断网时的表现，并检查设置能否保留。在[对应仓库](https://github.com/eachroot)记录版本、操作和结果。示例中移除凭据与私人数据。

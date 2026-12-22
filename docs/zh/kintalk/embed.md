---
description: "用 KinTalk-kit 为通过 HTTPS 访问的静态文章页添加 Nostr 评论区，保留原来的内容发布方式。"
---

# 在普通网站接入邻语评论

适合可以自行修改 HTML 的博客或静态网站。如果邻页已经随站发布组件，请使用[内置设置](/zh/kintalk/kinpage)。

读者无需安装扩展，即可[以访客身份发言](/zh/kintalk/threads)。已经使用官方 v1 脚本的网页会在缓存到期后加载新版。自行托管脚本的站点需替换本地副本，再刷新页面。

## 插入一行脚本

在文章模板的正文后插入下面这行代码，每篇文章只加载一次。先发布到一个 HTTPS 测试页。

```html
<script src="https://cdn.eachroot.com/kintalk/v1/comments.js" defer></script>
```

用新窗口打开文章，讨论区应出现在脚本所在的位置。如果从网页头部加载，组件会依次寻找 article、main、body 并将评论区插入第一个匹配元素的末尾。可对照[邻语在线演示](https://kintalk.eachroot.org/zh/#guide)。

## 选择脚本来源

如果希望由自己的网站提供脚本，从 [KinTalk-kit](https://github.com/eachroot/kintalk-kit) 获取已核对的组件文件，放到 `/assets/comments.js`，再用下面的代码替换上面的脚本标签。

```html
<script src="/assets/comments.js" defer
        data-relay="wss://kintalk.eachroot.com/"
        data-theme="auto" data-lang="zh-CN"></script>
```

省略 `data-lang` 可以跟随页面或浏览器语言。若网站配置了内容安全策略，在 `script-src` 中允许所用的脚本来源，在 `connect-src` 中允许所选 WebSocket 中继，保留其他已有约束。

## 用两篇文章检查

分别打开两篇文章，每页应只有一个讨论区，而且[讨论标识](/zh/kintalk/threads)各不相同。检查脚本是否加载成功、浏览器是否已连上中继。如果文章仅靠查询参数或片段区分，在开放评论前先为每篇文章指定独立的规范网址或显式标识。

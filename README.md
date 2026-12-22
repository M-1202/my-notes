# 沐末的笔记

[打开笔记网站](https://m-1202.github.io/my-notes/)

## AI

- [Codex 使用技巧](docs/AI/Codex使用技巧.md)
- [提示词](docs/AI/提示词.md)

## 写作与发布

在 `docs/AI/` 新增 Markdown 文件，在文件开头写入标题和唯一的固定链接，例如

```yaml
---
title: 我的新笔记
permalink: /ai/new-note/
---
```

首页在 `docs/README.md`。使用 Node.js 24，运行 `npm ci` 安装依赖，`npm run docs:dev` 本地预览，`npm run docs:build` 构建网站。

推送到 main 后，GitHub Actions 自动发布。仓库与网站均公开，请勿提交私密信息。

---
layout: ../../layouts/BlogPostLayout.astro
title: "搭建个人网站的简单记录"
date: "2026-05-18"
description: "记录一下我是怎么用 Astro 把这个站搭起来的。"
---

## 起因

某天晚上突发奇想，觉得应该搞个自己的网站。跟 Reasonix 说了一声，它推荐了 Astro —— 说这个最适合不会写代码的人用，写 Markdown 就能发文章。

那就试试。

## 怎么搭的？

其实就这几步：

### 1. 初始化项目

Reasonix 帮我建好了整个目录结构和配置文件，一条命令都不用我手动敲。

### 2. 写内容

博客文章用 Markdown 写：

```markdown
---
title: "文章标题"
date: "2026-05-18"
description: "一句话摘要"
---

正文内容在这里写...
```

只要在 `src/pages/blog/` 下新建一个 `.md` 文件，网站就会自动多一篇文章。

### 3. 本地预览

```bash
npm run dev
```

浏览器打开 `http://localhost:4321` 就能看到效果。

### 4. 发布到线上

用 [Netlify](https://netlify.com) 或者 [Vercel](https://vercel.com) 免费部署 —— 把代码推上 GitHub，它们自动帮你上线。

## 感受

比自己想象中简单。最难的其实是"开始"这一步，一旦架子搭好了，每天加一点内容就行。

你也想搞一个的话，随时可以试试 👍

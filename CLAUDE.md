# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（默认 http://localhost:4321） |
| `npm run build` | 构建生产版本到 `dist/` |
| `npm run preview` | 本地预览生产构建 |

## 架构概览

这是一个 **Astro 5.6** 个人网站，使用 React 19 组件作为交互"孤岛"（islands）。

### 页面路由（基于文件）

- `src/pages/index.astro` — 首页，包含 LandingScreen、ScrollFloat 文字动画、SplashCursor 流体光标、EmailReveal、博客卡片预览、项目展示、推荐链接
- `src/pages/about.astro` — 关于页（静态内容）
- `src/pages/blog/index.astro` — 博客列表，通过 `import.meta.glob("./*.md")` 自动发现文章
- `src/pages/blog/*.md` — 博客文章，使用 frontmatter（`title`、`date`、`description`），通过 `layout: ../../layouts/BlogPostLayout.astro` 指定布局

### 布局系统

- `src/layouts/Layout.astro` — 主布局，包含 `<html>` 骨架、静态导航栏（首页/博客/关于）、Google Fonts（DM Sans + DM Serif Display + Noto Sans/Serif SC）、`<slot />` 和页脚。接收 `title` 和 `description` props。内联两个脚本：滚动位置恢复（避免 bfcache 闪屏）和 `data-back` 全局返回按钮处理。
- `src/layouts/BlogPostLayout.astro` — 博客文章布局，包装 Layout，添加返回链接（`data-back`）和 frontmatter 日期显示，`<slot />` 渲染 Markdown 正文。

### React 组件（`src/components/`）

所有组件均通过 `client:load` 指令加载（依赖浏览器 API）：

| 组件 | 用途 | 关键依赖 |
|------|------|----------|
| `LandingScreen.jsx` | 全屏入场遮罩，"Enter" 按钮点击后淡出（状态存 sessionStorage） | FloatingLines |
| `SplashCursor.jsx` | WebGL 流体模拟光标拖尾效果（嵌入首页 hero 区域） | 原生 WebGL2/WebGL shader |
| `ScrollFloat.jsx` | 逐字滚动渐入动画 | GSAP ScrollTrigger |
| `SmoothScroll.jsx` | Lenis 平滑滚动 + GSAP ScrollTrigger 联动 + bfcache 滚动位置保存/恢复 | Lenis, GSAP |
| `CurvedLoop.jsx` | SVG 曲线路径上的文字跑马灯，支持拖拽滚动 | 纯 SVG + requestAnimationFrame |
| `FloatingLines.jsx` | Three.js 全屏动态波浪线背景（LandingScreen 中使用） | Three.js WebGLRenderer + ShaderMaterial |
| `BorderGlow.jsx` | 鼠标跟随渐变发光边框卡片 | 纯 CSS + requestAnimationFrame |
| `CardNav.jsx` | 可展开的汉堡菜单导航（**未在 Layout 中使用**，为可选组件） | GSAP timeline |
| `EmailReveal.jsx` | 点击 "Email" 文字切换显示邮箱地址 | React useState |

### 样式

- `src/styles/global.css` — 全局样式。深色主题（实际是暖色浅色主题 `--bg: #faf8f5`）。CSS 自定义属性定义在 `:root` 中。包含：导航栏、页脚、文章排版（`.prose`）、项目卡片（`.project-grid`/`.project-card`）、推荐链接网格（`.link-grid`/`.link-block`）、噪声纹理 + 径向渐变背景、联系列表、响应式（640px 断点）。
- 每个 React 组件有对应的 `.css` 文件，通过 `import './Component.css'` 引入。

### Markdown 配置

`astro.config.mjs` 中配置了 `shikiConfig: { theme: "github-light" }`，用于代码块语法高亮。`devToolbar` 已禁用。

## 关键模式

- **博客文章**：在 `src/pages/blog/` 下新增 `.md` 文件，设置 `layout: ../../layouts/BlogPostLayout.astro` 和 frontmatter（title, date, description），导航和列表会自动更新。
- **Astro 全局样式**：`Layout.astro` 中通过 `<link rel="stylesheet" href="/src/styles/global.css" />` 加载 —— 这是 Astro 的写法，不是 `/public/` 路径。
- **React 组件开发**：所有组件依赖浏览器环境（WebGL、GSAP、SVG/Lenis 测量），不要在 Astro 前端模块中试图服务端渲染。
- **滚动位置恢复**：Layout.astro 的 `<head>` 内联脚本在页面渲染前从 sessionStorage 恢复位置并隐藏页面，SmoothScroll.jsx 在 Lenis 就绪后滚动到目标位置并显示页面（双 RAF），配合 `data-back` 链接的 `history.back()` 策略实现 bfcache 友好的无闪屏导航。
- **入场遮罩**：LandingScreen 仅在 `sessionStorage` 无 `ls-done` 时显示，同一会话内刷新不会重复出现。

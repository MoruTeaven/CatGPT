# CatGPT

一个纯前端的恶搞聊天页面：**不管你发送什么，都只会回复喵喵叫。**

- 无后端、无网络请求，所有逻辑都在浏览器本地运行
- 多语言（i18n）：简体中文 / 繁體中文 / English / 日本語 / 한국어，随系统语言自动切换，也可手动轮换并记住选择
- 一码三端：网页、uTools 插件、ZTools 插件，用 [@moruteaven/matchabuild](https://github.com/MoruTeaven/Matcha-Build) 统一编排构建

## 在线体验

[在线体验](https://app.catgpt.moruteaven.com/)

## 部署到 Vercel

本项目用 Vercel 托管网页版。由于源码分属多个 workspace 包，云端构建链路较脆弱，推荐**本地构建后再部署静态产物**：

```bash
pnpm deploy:vercel
```

`dist/web/vercel.json` 已声明为纯静态站点（无需云端构建）。首次部署后用 `vercel domains add app.catgpt.moruteaven.com` 绑定域名。

## 开发

需要 Node.js ≥ 20.10 与 pnpm 11。

网页版可以独立构建，`site/` 只用公共 npm 依赖，不需要本地的 matchabuild：

```bash
pnpm --dir site install
pnpm --dir site build   # 产物在 dist/web/
```

GitHub Pages 的部署流程用的就是这条独立构建路径。三端插件的完整构建仍需要 matchabuild（见下）。

```bash
pnpm install
pnpm dev        # 启动 web 开发服务器（默认端口 5187）
```

## 构建

```bash
pnpm build          # 一次构建三端
pnpm build:web      # 只构建网页
pnpm build:utools   # 只构建 uTools 插件
pnpm build:ztools   # 只构建 ZTools 插件
```

产物在 `dist/`：

| 端 | 产物目录 | 用法 |
| --- | --- | --- |
| 网页 | `dist/web/` | 整个目录丢到任意静态服务器 / CDN |
| uTools | `dist/uTools/` | 整个目录打包为 uTools 插件 |
| ZTools | `dist/ZTools/` | 整个目录打包为 ZTools 插件 |

校验产物：

```bash
pnpm verify       # 产物契约门禁
pnpm selfcheck    # 发布前自检
```

## 项目结构

```
core/                  跨端共享源码（业务逻辑 / i18n / 平台契约 / 语义 UI）
  src/domain/meow.ts     喵叫生成器
  src/i18n/             多语言文案与语种探测
  src/platform/         平台适配器契约
  src/ui/               跨端页面（只用语义组件）
packages/ui-dom/       UI 契约的 DOM 实现，三端共用
clients/web|utools|ztools/  各端入口、平台适配器与插件清单
build.config.ts        构建唯一配置
```

## 许可

MIT

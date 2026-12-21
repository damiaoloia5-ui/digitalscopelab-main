# DigitalScopeLab

> **See clearly. Build precisely.**
> 数字视界实验室品牌门户与产品入口 —— 让技术看得更清楚，让工具用得更精确。

[![Vue](https://img.shields.io/badge/Vue-3.5-42b883)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff)](https://vite.dev/)
[![Vite SSG](https://img.shields.io/badge/Vite_SSG-28-646cff)](https://github.com/antfu/vite-ssg)
[![License](https://img.shields.io/badge/License-Private%20Source-red)](#项目状态)

## 项目简介

**DigitalScopeLab** 是 DigitalScopeLab 生态的主站与统一品牌入口，围绕 **Brand · Discover · Connect** 三条主线，集中呈现实验室的品牌理念、产品矩阵、技术能力与服务入口。

站点采用 **Vue 3 + TypeScript + Vite + vite-ssg** 构建，是一个完全静态生成的国际化门户：中英双语（`zh-CN` / `en-US`）通过 URL 前缀路由切换，全站页面在构建期预渲染为 HTML，兼顾首屏性能、SEO 可索引性与长期可维护性。

站点以「产品矩阵 + 服务网关」组织信息架构：访客不仅能了解每个子产品（在线绘图、博客、情报平台、开源中心、开发者工具箱等）的定位，也能一键跳转到对应的在线服务、文档与代码仓库，是进入整个 DigitalScopeLab 数字世界的总入口。

## 核心特性

- **现代化技术栈**：Vue 3.5 组合式 API、TypeScript 5.9 严格模式（strict）、Vite 8 极速构建。
- **全站静态生成（SSG）**：基于 vite-ssg 在构建期预渲染全部 11 个页面，输出纯静态产物，可直接部署到任意 CDN / 静态服务器。
- **国际化与本地化**：完整的中文 / 英文双语内容，URL 前缀路由（根路径中文，`/en/` 英文），不引入 `vue-i18n`，采用类型化字典保证语言键值编译期校验。
- **自托管字体，零第三方依赖**：内置可变字体 Inter Variable 与 JetBrains Mono，不依赖外部字体 CDN。
- **SEO 友好**：自动生成 sitemap、页面级 meta 与社交分享信息。
- **极简依赖哲学**：不引入 Tailwind、UnoCSS、Pinia、GSAP 或重型 UI 组件库，样式与状态管理保持轻量、可控、可读。
- **严格质量保障**：ESLint 10（flat config）+ Prettier + vue-tsc 类型检查 + Vitest 单元测试，并提供内容一致性校验 `verify:parity`。
- **工程化脚本**：品牌资产批量生成（`assets:brand`）、站点地图生成、内容双语一致性校验等开箱即用。

## 站点结构

| 区域 | 说明 |
|---|---|
| Brand（品牌） | 品牌理念、实验室定位与视觉识别 |
| Discover（发现） | 产品矩阵、技术能力与服务导航 |
| Connect（连接） | 联系入口、开源生态与社区链接 |

## 技术栈

| 领域 | 选型 |
|---|---|
| 框架 | Vue 3.5（Composition API） |
| 语言 | TypeScript 5.9（strict） |
| 构建 | Vite 8 |
| 渲染 | vite-ssg 28（构建期静态生成） |
| 路由 | Vue Router 4 |
| 头部 / SEO | @unhead/vue 2 + 自研 sitemap 生成脚本 |
| 工具库 | @vueuse/core、lucide-vue-next |
| 字体 | Inter Variable、JetBrains Mono（自托管） |
| 规范 | ESLint 10 flat config、Prettier |
| 测试 | Vitest、@vue/test-utils、happy-dom |
| 包管理 | npm |

## 目录结构

```text
.
├── docs/
│   └── DEPLOYMENT.md          # 部署文档
├── public/                    # 静态资源
├── scripts/
│   ├── generate-brand-assets.mjs
│   └── generate-sitemap.mjs
├── src/
│   ├── assets/                # 字体与图片资源
│   ├── components/            # 页面组件
│   ├── locales/               # 类型化双语字典
│   ├── pages/                 # 路由页面
│   ├── router/                # 路由与双语前缀
│   ├── scripts/               # 内容一致性校验
│   └── styles/                # 全局样式与设计令牌
├── .env.example
├── package.json
└── vite.config.ts
```

## 快速开始

> 环境要求：Node.js ≥ 20。

```bash
# 安装依赖
npm install

# 本地开发
npm run dev

# 类型检查
npm run typecheck

# 单元测试
npm run test

# 内容双语一致性校验
npm run verify:parity

# 生成品牌资产
npm run assets:brand

# 生产构建（含类型检查、SSG 预渲染与 sitemap 生成）
npm run build

# 本地预览构建产物
npm run preview
```

### 常用脚本一览

| 脚本 | 作用 |
|---|---|
| `npm run dev` | 启动 Vite 开发服务器 |
| `npm run build` | 类型检查 + SSG 构建 + 生成 sitemap |
| `npm run preview` | 预览生产构建 |
| `npm run lint` / `lint:fix` | ESLint 检查 / 自动修复 |
| `npm run format` | Prettier 格式化 |
| `npm run typecheck` | vue-tsc 全量类型检查 |
| `npm run test` / `test:watch` | 运行 / 监听 Vitest 测试 |
| `npm run assets:brand` | 批量生成品牌资产 |
| `npm run verify:parity` | 校验中英文内容一致性 |

## 部署

站点构建产物为纯静态文件，可直接托管在 CDN、对象存储或 Nginx 上。详细步骤与 Nginx 配置见 [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)。

在线访问：<https://digitalscopelab.com>

## DigitalScopeLab 生态

DigitalScopeLab 是一套面向开发者与技术内容创作者的统一技术品牌，各仓库分工协作：

| 仓库 | 角色 | 说明 |
|---|---|---|
| [digitalscopelab-main](https://github.com/damiaoloia5-ui/digitalscopelab-main) | 品牌官网 | 品牌门户与产品入口（本仓库） |
| [digitalscopelab-admin](https://github.com/damiaoloia5-ui/digitalscopelab-admin) | 管理后台 | 生态统一管理控制台 |
| [digitalscopelab-api](https://github.com/damiaoloia5-ui/digitalscopelab-api) | 统一后端 | 认证、内容、平台能力的统一 API |
| [digitalscopelab-diagram](https://github.com/damiaoloia5-ui/digitalscopelab-diagram) | 在线绘图 | 软件工程图表平台 |
| [digitalscopelab-blog](https://github.com/damiaoloia5-ui/digitalscopelab-blog) | 博客系统 | 技术内容发布与阅读平台 |
| [digitalscopelab-intelligence](https://github.com/damiaoloia5-ui/digitalscopelab-intelligence) | 情报平台 | 全球技术前沿情报与趋势分析 |
| [digitalscopelab-open](https://github.com/damiaoloia5-ui/digitalscopelab-open) | 开源中心 | 开源项目展示与多版本发布下载 |
| [digitalscopelab-tools](https://github.com/damiaoloia5-ui/digitalscopelab-tools) | 开发者工具箱 | 浏览器本地运行的隐私优先工具集 |
| [digitalscopelab-yanxi](https://github.com/damiaoloia5-ui/digitalscopelab-yanxi) | 研析 | 考研真题智能训练平台 |
| [ambient-translate](https://github.com/damiaoloia5-ui/ambient-translate) | 语境翻译 | 跨平台实时语言理解与展示层 |
| [InkRealm](https://github.com/damiaoloia5-ui/InkRealm) | 墨境 | 中文长篇小说创作工作台 |

## 设计原则

1. **内容与技术并重**：品牌表达服务于真实产品能力，不堆砌无意义的装饰。
2. **静态优先**：能在构建期确定的，绝不放到运行时。
3. **类型即文档**：双语字典与路由配置均类型化，修改即校验。
4. **依赖克制**：每个新增依赖都必须有充分理由，避免框架膨胀。
5. **可验证的工程**：任何改动都必须通过类型检查、Lint、测试与一致性校验。

## 项目状态

- 当前版本：`v0.13.0`
- 维护状态：持续迭代中
- 许可证：私有源码 / 仅源码可见，未提供开源许可证文件；如需引用内容请注意版权。

## 贡献与反馈

本项目为 DigitalScopeLab 自有项目的公开源码仓库。欢迎通过 Issue 提交问题、建议或改进意见；涉及代码修改请先开 Issue 讨论方案。

---

© DigitalScopeLab. All rights reserved.

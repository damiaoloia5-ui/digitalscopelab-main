# DigitalScopeLab

> 生态当前状态与本轮验收边界：[工作区当前状态](../../docs/ECOSYSTEM_CURRENT_STATE.md)（2026-10-08）；历史记录不代表今天的生产状态。

> Independent Software Lab & Digital Workspace — 个人软件实验室统一品牌门户

**See clearly. Build precisely.**

主域名 `digitalscopelab.com` 承担 **Brand · Discover · Connect**；各子域名（blog / diagram / nav / tools / …）独立运行 **Actual Services**（独立代码、独立部署、独立故障隔离；总站不 import 子项目代码）。

## 项目状态

| 项 | 值 |
| --- | --- |
| 当前版本 | v0.1.1-rc.1（Bilingual Release Fix，待人工确认后打 v0.1.1） |
| 开发阶段 | v0.1 全量 + **v0.1.1 完整中英双语**（路由式 / 与 /en 双树 SSG） |
| 规划基线 | [PRODUCT_PLAN.md](./PRODUCT_PLAN.md) · [UI_UX_PLAN.md](./UI_UX_PLAN.md) · [ARCHITECTURE.md](./ARCHITECTURE.md) · [ROADMAP.md](./ROADMAP.md) · [RISKS.md](./RISKS.md)（均已 Approved） |
| 部署手册 | [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)（含 Nginx 样例与回滚流程） |

## 语言体系（v0.1.1）

中文站 `/ /products /tools /updates /about`；英文站 `/en /en/products /en/tools /en/updates /en/about`。
语言由 URL 前缀派生，SSG 全量预渲染两棵树；Header 提供 `中 / EN` 切换器（移动端在抽屉内）。
文案集中于 `src/locales/{zh-CN,en-US}.ts`（typed dictionary，未引入 vue-i18n）；配置数据用户文案为 `LocalizedText`。

## 技术栈（Phase 1 实测锁定版本）

```text
Vue 3.5 (<script setup>) · TypeScript 5.9 strict · Vite 8 · vite-ssg 28（SSG 预渲染，双语 11 页）
Vue Router 4（/ 与 /en 双路由树） · @unhead/vue 2（vite-ssg 内置接管 head） · @vueuse/core · lucide-vue-next
双语层：src/locales typed dictionary（zh-CN / en-US，无 vue-i18n）
自托管可变字体：Inter Variable + JetBrains Mono（@fontsource-variable/*，OFL）
工程链：ESLint 10 (flat) + eslint-plugin-vue + typescript-eslint · Prettier · vue-tsc
测试：Vitest 5 + @vue/test-utils + happy-dom（单一 DOM runtime）
```

不使用（V0.1 决策，见 ARCHITECTURE §1.2）：Tailwind / UnoCSS / SCSS / Pinia / GSAP / Motion / 大型 UI 组件库。

## 目录结构

```text
src/
├── assets/          # 源资产（logo、场景 SVG——Phase 5+ 填充）
├── components/      # common / layout / home / products / tools / updates（Phase 2+ 填充）
├── composables/     # useTheme 等（Phase 2+）
├── config/          # ★ 配置驱动数据源：site.ts（品牌）；services/tools/updates Phase 4 加入
├── router/          # 路由表（Phase 1 仅 `/`；Phase 3 扩全量路由）
├── services/        # ★ 数据源边界层 provider（Phase 4；config → API 迁移缝，Promise 签名）
├── styles/          # main.css（Phase 1 临时脚手架样式；Phase 2 换 tokens/themes/base）
├── types/           # 领域类型（Phase 4）
├── utils/           # 工具函数
├── views/           # HomeView（Phase 1 工程验证页）
├── App.vue
├── head.ts          # 站点级 useHead 默认值（title/description；OG/canonical Phase 8）
└── main.ts          # ViteSSG 入口
```

## Quick Start（与 package.json scripts 一致）

```bash
npm install

npm run dev          # 开发服务器
npm run build        # 类型检查（vue-tsc）+ vite-ssg 生产构建 + sitemap 生成
npm run preview      # 预览 dist/ 产物
npm run assets:brand # 重新栅格化品牌资产（favicon/og.png，需 sharp，产物入库）
npm run lint         # ESLint 检查
npm run lint:fix     # ESLint 自动修复
npm run format       # Prettier 格式化
npm run typecheck    # vue-tsc 类型检查（strict）
npm run test         # Vitest 单次运行
npm run test:watch   # Vitest 监听模式
```

## Git Discipline

- 提交遵循 Conventional Commits（feat / fix / chore / docs / refactor / perf）。
- **严禁自动 `git push`**（含 `git push --tags`、`--force`）——一切推送由仓库所有者手动执行。
- Lockfile（package-lock.json）必须提交；`.env*` 永不入库（见 `.env.example`，仅允许公开变量）。

# DigitalScopeLab — Development Roadmap

> 版本：v0.1 · 日期：2026-09-05 · 状态：Approved / In Development（Phase 0 Review Fix 已并入）
> 配套文档：[PRODUCT_PLAN.md](./PRODUCT_PLAN.md) · [UI_UX_PLAN.md](./UI_UX_PLAN.md) · [ARCHITECTURE.md](./ARCHITECTURE.md) · [RISKS.md](./RISKS.md)

---

## 0. 版本规划

| 版本 | 主题 | 里程碑内容 |
| --- | --- | --- |
| **v0.1** | 品牌门户 | 设计系统、布局路由、配置驱动首页 + 4 个子页、三主题、SEO、响应式、部署上线 |
| **v0.1.1** | Bilingual Release Fix | 路由式中英双语（/ 与 /en 双树 SSG）、typed locale 层、配置数据 LocalizedText 化、hreflang/双 lang/双语 sitemap、中/EN 切换器、本地化测试（70 个） |
| v0.2 | 内容与生态 | Projects 页 + GitHub 集成、Blog 聚合、Updates 增强（RSS）、Status UI 增强、引入 Pinia |
| v0.3 | 动态能力 | Status API + 二级域名健康探测 + 实时状态、Version API、更新聚合服务化 |
| v1.0 | 平台化 | DigitalScopeLab Platform：数据 API 化评估、账户体系（account.*）、管理后台（admin.*）评估、i18n / PWA / Search |

**Git 纪律（全程强制）**：允许 status/diff/log/branch/add/commit/tag；**严禁一切形式的自动 `git push`**。每个 Phase 结束必须依次通过：

```bash
npm run lint && npm run typecheck && npm run build && npm test
```

错误必须当场解决，不允许"与本次无关所以忽略"（除非证明无关并记录）。

---

## Phase 0 — 规划（✅ 本次完成）

| 项 | 内容 |
| --- | --- |
| 目标 | 完成产品/UX/架构/路线/风险五份规划文档，建立 Git 仓库 |
| 新增文件 | `PRODUCT_PLAN.md` `UI_UX_PLAN.md` `ARCHITECTURE.md` `ROADMAP.md` `RISKS.md` `README.md` |
| 测试方法 | 文档评审（人工） |
| 验收标准 | 规划覆盖需求全部 40 节；决策有理由；用户确认后进入 Phase 1 |
| Commit | `docs: add product, ux, architecture, roadmap and risk planning` |

> **2026-09-05 Phase 0 Review Fix 已并入**：`url` 改为可选并确立 URL/CTA 硬约束；移除虚假 Notify me / Watch CTA；Provider 全量 API 统一 `Promise` 签名；CSP 修正为 script-src 哈希（禁 unsafe-inline）；移除 wireframe 中非法的 `planned` 状态展示（Status 不入 V0.1 矩阵）；Nginx 发布模型修正（常规发布零 Nginx 操作）；测试栈定型（Vitest + @vue/test-utils + happy-dom，单一 DOM runtime）；确立语言策略（English-first Brand + Chinese-support Content）。

---

## Phase 1 — 工程脚手架

| 项 | 内容 |
| --- | --- |
| 目标 | 建立可构建、可检查、可测试的空项目骨架 |
| 修改内容 | 初始化 Vite + Vue3 + TS strict（含 `noUncheckedIndexedAccess` / `verbatimModuleSyntax`）；接入 vite-ssg、Vue Router、@vueuse/core、lucide、@unhead/vue（按 vite-ssg 推荐方案验证兼容性并锁定版本）；配置 ESLint(flat)/Prettier/vue-tsc/Vitest + @vue/test-utils + happy-dom；建立目录骨架；`main.ts` SSG 入口 + 工程验证页 |
| 新增文件 | `package.json` `vite.config.ts` `tsconfig.json` `eslint.config.js` `.prettierrc` `.gitignore` `.env.example` `index.html` `src/main.ts` `src/App.vue` `src/router/index.ts`（仅 `/`）`src/views/HomeView.vue`（占位）等 |
| 测试方法 | `lint / typecheck / test / build` 全绿；`dist/index.html` 为真实预渲染 HTML（含品牌内容与 title/description，非 SPA 空壳）；`npm run dev` 与 `npm run preview` 冒烟通过 |
| 验收标准 | strict 无 any 报错；dist 产出含预渲染 index.html；无多余依赖（对照 ARCHITECTURE §1 清单） |
| Commit | `chore: scaffold vite vue3 typescript project with tooling` |

---

## Phase 2 — 设计系统与主题

| 项 | 内容 |
| --- | --- |
| 目标 | 落地 UI_UX_PLAN §3 全部 Design Tokens 与三态主题；产出通用基元组件 |
| 修改内容 | `tokens.css / themes.css / base.css / utilities.css` 四件套；接入两个可变字体；`index.html` FOUC 内联脚本；`useTheme()`；组件：BaseButton（4 变体×3 尺寸）、BaseLink（外链安全）、StatusBadge（5 态）、TagPill、SectionHeader、MonoLabel、ThemeToggle |
| 新增文件 | `src/styles/*` `src/composables/useTheme.ts` `src/components/common/*` `src/utils/external-link.ts` |
| 测试方法 | Vitest：useTheme 状态机（light/dark/system 循环、持久化、system 跟随）；StatusBadge 状态→文案/颜色映射；临时在 HomeView 挂组件样例页人工核对双主题 |
| 验收标准 | 三主题切换无 FOUC、有持久化；token 与 UI_UX_PLAN 数值一致；reduced-motion 下无动画 |
| Commit | `feat: add design system tokens, theming and common components` |

---

## Phase 3 — 布局与路由

| 项 | 内容 |
| --- | --- |
| 目标 | 全站骨架可导航：Header/Footer/移动抽屉 + 5 路由 + 404 |
| 修改内容 | AppHeader（sticky + 滚动态 + 桌面导航）、MobileDrawer（焦点圈闭/Esc/锁滚动）、AppFooter（sitemap/生态子域/状态入口）、AppContainer；路由表补齐（懒加载非首屏视图）；NotFoundView；skip-to-content |
| 新增文件 | `src/components/layout/*` `src/views/{Products,Tools,Updates,About,NotFound}View.vue`（占位标题）`src/config/site.ts`（导航与页脚数据） |
| 测试方法 | Vitest/组件测试：抽屉开关行为；人工：全路由键盘走查、SSG 产物逐页存在 |
| 验收标准 | 5+1 路由 SSG 均产出 html；移动断点抽屉正常；焦点管理符合 UI_UX §5.5 |
| Commit | `feat: build app layout, mobile navigation and ssg routing` |

---

## Phase 4 — 配置驱动数据层

| 项 | 内容 |
| --- | --- |
| 目标 | 建立"加配置即上站"的数据底座 |
| 修改内容 | `src/types/index.ts` 全量领域类型；`config/services.ts`（6 条初始数据，见 PRODUCT_PLAN §6.3）、`config/tools.ts`、`config/updates.ts`；`services/provider.ts` + `services/status.ts`（静态实现）；`utils/collection.ts`（分组/排序/featured 提取） |
| 新增文件 | 如上 |
| 测试方法 | **Vitest 重点**：id 唯一性、status/category 枚举合法、url 若存在必须为 https 且属白名单域（无 url 条目不得渲染外链 CTA）、featured 数量 1–3、updates 按 date 倒序、provider 以 Promise 签名返回不可变快照 |
| 验收标准 | 测试覆盖配置不变式；故意写错配置能被测试捕获（红→绿验证一次） |
| Commit | `feat: add configuration-driven data layer with typed schemas` |

---

## Phase 5 — 首页

| 项 | 内容 |
| --- | --- |
| 目标 | 完成品牌门面：Hero + Spotlight + 矩阵 + 工具条 + 动态 + About 带 |
| 修改内容 | HeroSection（Reticle SVG + 细网格 + 状态汇总条）、ProductSpotlight（Diagram 旗舰面板 + SVG 场景视觉）、ProductMatrix（三级权重卡片）、ToolStrip、LabStrip、UpdatesPreview、AboutBand；`useScrollReveal()` |
| 新增文件 | `src/components/home/*` `src/composables/useScrollReveal.ts` `src/assets/` 场景 SVG |
| 测试方法 | 人工双主题 + 三断点走查；Lighthouse 移动端初测记录基线 |
| 验收标准 | 无等大卡片阵列；数据全部来自 provider（组件无硬编码业务数据）；reduced-motion 直出 |
| Commit | `feat: build homepage with hero, product spotlight and matrix` |

---

## Phase 6 — 产品页与工具页

| 项 | 内容 |
| --- | --- |
| 目标 | /products 完整矩阵（分类/状态分组）+ /tools 工具矩阵框架 |
| 修改内容 | ProductsView：按 category 分组 + 状态汇总头 + 各条目 highlights 展开；ToolsView：分组导航 + coming soon 网格；ProductCard 三级复用 |
| 新增文件 | `src/components/products/*` `src/components/tools/*` |
| 测试方法 | 配置增删一条 service 后页面自动反映（人工验证配置驱动承诺）；路由懒加载 chunk 检查 |
| 验收标准 | 加一条配置零组件改动；空分组不渲染；外链安全属性齐全 |
| Commit | `feat: add products and tools pages with config-driven matrix` |

---

## Phase 7 — Updates 与 About

| 项 | 内容 |
| --- | --- |
| 目标 | 内容型页面成型 |
| 修改内容 | UpdatesView：时间线（类型徽标 + 关联产品 + 外链）；AboutView：实验室叙事、原则（独立/配置驱动/为扩展而建）、技术栈、微型生态全景图、联系方式 |
| 新增文件 | `src/components/updates/*` |
| 测试方法 | 时间线排序测试（复用 Phase 4 工具）；人工内容走查 |
| 验收标准 | 首页 UpdatesPreview 与本页数据一致（同源）；About 含生态图与联系区 |
| Commit | `feat: add updates timeline and about page` |

---

## Phase 8 — SEO 与品牌资产

| 项 | 内容 |
| --- | --- |
| 目标 | 品牌可被搜索、可被分享 |
| 修改内容 | `head.ts` 全站默认 + 各路由 meta（title/description/canonical/OG/Twitter）；JSON-LD（Organization/WebSite/SoftwareApplication）；favicon 套件 + manifest + robots.txt；sitemap 构建；OG 图设计产出（1200×630） |
| 新增文件 | `src/head.ts` `public/robots.txt` `public/manifest.webmanifest` `public/og.png` favicon 套件 `scripts/sitemap.mjs`（或 vite-ssg-sitemap） |
| 测试方法 | 构建产物检查：每页 html 含完整 meta/JSON-LD；用分享调试器语义验证（本地读源码）；schema 校验 |
| 验收标准 | Lighthouse SEO ≥ 95；og/canonical/结构化数据逐页存在且以 `VITE_SITE_URL` 为基 |
| Commit | `feat: add seo metadata, structured data and brand assets` |

---

## Phase 9 — 响应式与可访问性审计

| 项 | 内容 |
| --- | --- |
| 目标 | 对照 UI_UX_PLAN §7/§9 全量过一遍 |
| 修改内容 | 640/768/1024/1280/1536 五断点逐页修正（触控目标、字号 clamp、抽屉、状态条滚动）；对比度抽查全 token；键盘全站走查；aria 补全；`prefers-reduced-motion` 复验 |
| 测试方法 | 键盘-only 完整走查；axe DevTools 扫描；Windows 高对比度模式抽查 |
| 验收标准 | Lighthouse Accessibility ≥ 95；无键盘陷阱；焦点可见全站成立 |
| Commit | `fix: responsive and accessibility audit pass` |

---

## Phase 10 — 性能、部署与发布审计（RC）

| 项 | 内容 |
| --- | --- |
| 目标 | 达到可发布状态并具备部署手册 |
| 修改内容 | bundle 分析与削减（懒加载核对、图标按需、字体子集）；`content-visibility` 优化长页；`docs/DEPLOYMENT.md`（发布/回滚/证书/排查；**常规发布零 Nginx 操作，仅配置变更才 `nginx -t` + graceful reload**）+ Nginx 样例（安全头/缓存/CSP）；**Final Audit 清单**（UI/双主题/响应式/路由/SEO/a11y/性能/build/lint/TS/死代码/依赖审计/安全/Nginx 兼容）逐项勾检 |
| 新增文件 | `docs/DEPLOYMENT.md` `docs/nginx/digitalscopelab.conf.sample` |
| 测试方法 | 全验收命令；rollup-plugin-visualizer 产物审计对照性能预算 |
| 验收标准 | Final Audit 全通过；首屏 JS（gz）≤150KB；部署演练（本地 preview 模拟 Nginx 行为）成功 |
| Commit | `perf: optimize bundle and add deployment runbook` |
| Tag | `v0.1.0-rc.1`（审计通过后打 `v0.1.0`；**push 由用户手动执行**） |

---

## 阶段依赖与并行关系

```text
P1 脚手架 → P2 设计系统 → P3 布局路由 → P4 数据层 → P5 首页 → P6 产品/工具 → P7 内容页
                                              → P8 SEO 资产（可与 P6/P7 并行准备）
P5…P8 全部 → P9 响应式/a11y 审计 → P10 性能/部署/RC
```

每 Phase 完成后按《Phase X 完成汇报》模板（需求 §三十七）汇报，经确认再进入下一 Phase；一次只推进一个 Phase。

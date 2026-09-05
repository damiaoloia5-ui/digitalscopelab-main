# DigitalScopeLab — Architecture

> 版本：v0.1 · 日期：2026-09-05 · 状态：Approved / In Development（Phase 0 Review Fix 已并入）
> 配套文档：[PRODUCT_PLAN.md](./PRODUCT_PLAN.md) · [UI_UX_PLAN.md](./UI_UX_PLAN.md) · [ROADMAP.md](./ROADMAP.md) · [RISKS.md](./RISKS.md)

---

## 1. 技术栈总览与决策

### 1.1 采用

| 技术 | 版本基线 | 决策 |
| --- | --- | --- |
| Vue 3（`<script setup>`） | ^3.5 | ✅ 用户建议成立：组合式 API 适合本规模；生态成熟 |
| TypeScript | ~5.x strict | ✅ 配置驱动架构的类型安全是核心质量保障 |
| Vite | 兼容 vite-ssg 的最新版 | ✅ 构建极快、产物即纯静态 |
| **vite-ssg** | 最新稳定 | ✅ **关键补充**：构建期预渲染全部路由为静态 HTML |
| Vue Router 4 | ^4.5 | ✅ history 模式 + SSG 路由表 |
| Pinia | — | ⏸ **V0.1 不引入**，v0.2/v0.3 引入（见 §6） |
| CSS（原生现代架构） | Cascade Layers + Nesting | ✅ 自建设计系统，**不用** Tailwind/UnoCSS（见 §2） |
| @vueuse/core | latest | ✅ 树摇后按需仅 KB 级：主题/媒体查询/IO 观察 |
| lucide-vue-next | latest | ✅ 图标按需 tree-shaking |
| @vitejs/plugin-vue | latest | ✅ Vite 官方 Vue SFC 编译插件（构建必需） |
| @unhead/vue | Phase 1 实测锁定 | ✅ vite-ssg 配套 head 管理：title/meta/OG/JSON-LD 单一出口 |
| @fontsource-variable/inter + jetbrains-mono | latest | ✅ 自托管可变字体，OFL 许可 |
| Vitest + @vue/test-utils + happy-dom | Phase 1 实测锁定 | ✅ 组件测试仅选一个 DOM runtime（happy-dom：较 jsdom 更轻更快）；仅测配置/逻辑/关键交互，不测纯展示 |
| ESLint(flat) + Prettier + vue-tsc | latest | ✅ 工程质量底线 |

### 1.2 否决项与理由

| 候选 | 结论 | 理由 |
| --- | --- | --- |
| Tailwind CSS | ❌ | 本站核心是**语义化 Design Tokens + 双主题 CSS 变量**，原生 CSS + `@layer` 表达更直接；避免 utility 类在模板里堆积导致的设计漂移与"模板感"；也免去一个构建配置面 |
| UnoCSS | ❌ | 同上；站点非高频改样式的应用型产品，原子 CSS 收益低 |
| SCSS | ❌ | 现代原生 CSS（嵌套/层叠/自定义属性）已覆盖需求，少一个预处理依赖 |
| Pinia（V0.1） | ⏸ 推迟 | V0.1 全部状态 = 主题偏好 + 移动菜单开关，composable 即可；v0.2（Updates 聚合）/v0.3（Status 轮询）出现真实异步共享态再引入，迁移成本极低 |
| GSAP / Motion | ❌ V0.1 | 白名单动画全部可由 CSS + IO 实现；为 400ms reveal 引入动画库违反性能预算 |
| Nuxt | ❌ | 全栈框架过重；本站无 SSR 运行时需求，vite-ssg 构建期预渲染已满足 SEO，产物仍是纯静态文件 |
| 组件库（Element/Naive 等） | ❌ | 组件总量 < 15 个，自建才能形成自有设计系统 |

### 1.3 SSG 决策深潜（为什么不是纯 SPA）

品牌门户的 SEO 是 V0.1 硬需求（品牌词搜索、OG 分享卡片、结构化数据）。纯 SPA 首次返回空壳 HTML，meta 依赖水合，分享爬虫与首屏指标受损。`vite-ssg` 在 **build 期**把 5 个路由渲染成真实 HTML（含完整 meta/JSON-LD），部署产物仍是 Nginx 直接吐出的静态文件——开发体验与 SPA 完全一致，运行时水合后具备全部交互能力（为 v0.3 动态状态数据留好口子）。

**回退方案**（若 vite-ssg 与新版 Vite 兼容性出现阻塞）：锁旧一档 Vite 版本；或退回 SPA + `vite-plugin-prerender`（无头浏览器预渲染）；或最坏情况 SPA + `useHead`（接受 SEO 降级）。已列入风险跟踪。

---

## 2. 目录结构

```text
digitalscopelab/
├── public/                  # 静态直出：favicon 套件 / robots.txt / og.png / manifest
├── docs/
│   ├── DEPLOYMENT.md        # Phase 10 产出：部署与回滚手册
│   └── nginx/digitalscopelab.conf.sample
├── src/
│   ├── assets/              # logo.svg、hero 场景 SVG 等源资产
│   ├── styles/
│   │   ├── tokens.css       # Design Tokens（色/字/距/圆角/阴影/动效）
│   │   ├── themes.css       # [data-theme] 变量映射 + color-scheme
│   │   ├── base.css         # reset、元素默认、focus、skip-link
│   │   └── utilities.css    # 极少量布局工具类（container 等）
│   ├── config/              # ★ 配置驱动架构的数据源（唯一事实来源）
│   │   ├── site.ts           # 品牌、导航结构、社交、页脚
│   │   ├── services.ts       # ServiceItem[]（product/tool/service/project 四类）
│   │   ├── tools.ts          # 工具矩阵（分类 + coming soon 规划位）
│   │   └── updates.ts        # 更新动态时间线条目
│   ├── locales/             # ★ 双语层（v0.1.1）
│   │   ├── zh-CN.ts          # 中文字典（schema 定义方）
│   │   ├── en-US.ts          # 英文字典（satisfies zh-CN schema）
│   │   └── index.ts          # resolveLocale / alternatePath / useI18n / Intl 格式化
│   ├── types/
│   │   └── index.ts          # 全局领域类型（§5）
│   ├── services/            # ★ 数据源边界层（config → 未来 API 的迁移缝）
│   │   ├── provider.ts       # getServices()/getTools()/getUpdates() 等统一出口
│   │   └── status.ts         # 状态派生：静态配置 → ServiceStatusInfo（v0.3 换 HTTP）
│   ├── composables/
│   │   ├── useTheme.ts
│   │   ├── useScrollReveal.ts
│   │   └── useServiceStatus.ts   # v0.3 升级为轮询，接口不变
│   ├── components/
│   │   ├── common/           # BaseButton, BaseLink, StatusBadge, TagPill,
│   │   │                     # SectionHeader, ThemeToggle, MonoLabel
│   │   ├── layout/           # AppHeader, AppFooter, MobileDrawer, AppContainer
│   │   ├── home/             # HeroSection, ProductSpotlight, ProductMatrix,
│   │   │                     # ToolStrip, LabStrip, UpdatesPreview, AboutBand
│   │   ├── products/         # ProductCard（3 级权重）, ServiceGrid, StatusSummary
│   │   ├── tools/            # ToolCard, ToolCategoryNav
│   │   └── updates/          # UpdateTimeline, UpdateItem
│   ├── router/
│   │   └── index.ts          # 路由表 + 懒加载视图 + SSG 钩子
│   ├── utils/                # external-link.ts, format.ts, collection.ts(group/sort)
│   ├── views/                # HomeView, ProductsView, ToolsView, UpdatesView,
│   │                         # AboutView, NotFoundView
│   ├── App.vue
│   ├── main.ts               # ViteSSG 入口
│   └── head.ts               # useHead 公共默认值（SEO 单一出口）
├── .env.example              # 仅 VITE_SITE_URL 等公开变量，永无 secret
├── package.json
├── tsconfig.json / eslint.config.js / .prettierrc
└── PRODUCT_PLAN.md 等 5 份规划文档
```

组件职责约束：单组件 ≤ 250 行；视图组件只做编排，不写业务数据；所有数据经 `config → services → composable/component props` 单向流动。

---

## 3. 配置驱动架构（Configuration Driven）

### 3.1 数据流

```text
src/config/*.ts  ──(类型约束)──►  src/services/provider.ts  ──►  组件/composable
      ▲                                      │
      │  V0.1 async 导出（本地 config）        │  接口签名固定
      │                                      ▼
   人工维护                        v0.3+ 可替换为 HTTP(Status API)
                                             │
                                             ▼
                                    config → API → database 迁移路径
// services/provider.ts —— 自 V0.1 起统一 Promise 签名（异步迁移契约）
export async function getServices(): Promise<readonly ServiceItem[]>
export async function getTools(): Promise<readonly ToolItem[]>
export async function getUpdates(): Promise<readonly UpdateEntry[]>
// V0.1 实现直接返回本地配置快照；v0.3+ 内部替换为 fetch + 内存缓存，签名与调用方不变
```

新增服务的完整动作：`services.ts` 增加一个对象字面量 → 全站（首页矩阵/产品页/工具页/状态汇总/sitemap 外链）自动更新。

### 3.2 迁移缝（Build for Extension）

`provider.ts` 的全部数据访问 API **自 V0.1 起即为 `Promise` 签名**——V0.1 返回本地配置快照，v0.3+ 内部替换为 `fetch` + 内存缓存时签名不变，"组件零修改"才真实成立（若 V0.1 用同步签名、v0.3 改异步，所有调用方都要改）。状态数据专门隔离在 `services/status.ts` + `useServiceStatus()`，是第一个 API 化的候选点。

---

## 4. 样式架构

```text
层级（@layer）：tokens → themes → base → components → utilities
主题：html[data-theme="light"|"dark"]，语义 token 不含色相词
FOUC：index.html 内联脚本（≤20 行，其哈希计入 CSP 的 script-src 指令）先于绘制设置 data-theme
```

Tailwind/UnoCSS 的否决理由见 §1.2。约束：组件内允许 scoped style，但**新颜色/字号/间距必须引用 token**，禁止字面量（ESLint 自定义规则或 review 约定，Phase 9 抽查）。

---

## 5. 领域类型（TypeScript）

```ts
// src/types/index.ts
export type ThemeMode = 'light' | 'dark' | 'system'
export type ServiceStatus = 'online' | 'beta' | 'development' | 'maintenance' | 'offline'
export type ServiceCategory = 'product' | 'tool' | 'service' | 'project'
export type UpdateType = 'release' | 'milestone' | 'post' | 'announcement'

export interface ServiceLinks {
  app?: string
  docs?: string
  repo?: string
  changelog?: string
}

export interface ServiceItem {
  id: string                      // kebab-case，全站唯一
  name: string
  shortName?: string
  tagline: string                 // 卡片一句话
  description: string             // 详情长描述
  url?: string                  // 主入口；未上线服务省略（禁止填虚假地址）
  category: ServiceCategory
  status: ServiceStatus
  version?: string                // 'v0.9.0'
  tags?: string[]
  icon?: string                   // lucide 图标名
  links?: ServiceLinks
  featured?: boolean
  highlights?: string[]
  since?: string                  // 'YYYY-MM'
  order?: number
}

export interface ToolItem {
  id: string
  name: string
  group: ToolGroupId              // 'sql' | 'json' | 'encoding' | ...
  status: ServiceStatus
  url?: string                    // 未上线则空
  tagline: string
}

export interface UpdateEntry {
  id: string
  date: string                    // 'YYYY-MM-DD'
  type: UpdateType
  title: string
  summary: string
  serviceId?: string              // 关联 ServiceItem.id
  version?: string
  url?: string                    // 外链（博客文章/发布页）
}

export interface ServiceStatusInfo {   // v0.3 Status API 的目标形状
  serviceId: string
  status: ServiceStatus
  since?: string
  detail?: string
}
```

---

## 6. 路由与状态

### 6.1 路由表（v0.1.1 双语双树）

| 路径（zh / en） | 视图 | 懒加载 | 说明 |
| --- | --- | --- | --- |
| `/` · `/en` | HomeView | 否（首屏关键） | 双语首页 |
| `/products` · `/en/products` | ProductsView | ✅ | 产品矩阵 |
| `/tools` · `/en/tools` | ToolsView | ✅ | 工具矩阵 |
| `/updates` · `/en/updates` | UpdatesView | ✅ | 时间线 |
| `/about` · `/en/about` | AboutView | ✅ | 关于 |
| `/404` + catch-all | NotFoundView | ✅ | SSG 产出 404.html；catch-all 按路径前缀渲染对应语言 |

**i18n 决策（v0.1.1）**：不引入 vue-i18n，采用 **typed locale dictionary**（`locales/{zh-CN,en-US}.ts`，`en-US satisfies typeof zh-CN` 保证结构一致）。理由：无运行时消息编译器（省 ~25KB+）、类型安全直达 `t.nav.products`、语言由 URL 派生无需运行时切换全局态；vue-i18n 的收益（复数/插值/按需加载）在本站规模下不存在。`useI18n()` 组合式函数提供 `t / lp / lt / formatDate / formatNumber`；语言切换器写入 localStorage 仅作偏好，URL 永远优先。

滚动行为：切换路由回到顶部（`behavior: 'instant'`，尊重 reduced-motion）。

### 6.2 状态管理

- V0.1：`useTheme()`（localStorage + prefers-color-scheme + data-theme 同步）、`useScrollReveal()`、移动抽屉开合（AppHeader 内局部 ref）。
- v0.2+：引入 Pinia：`updatesStore`（博客聚合）、`githubStore`。
- v0.3+：`statusStore`（轮询 useServiceStatus）。

---

## 7. 构建与工程化

```jsonc
// package.json scripts
{
  "dev": "vite",
  "build": "vue-tsc --noEmit && vite-ssg build", // 类型检查前置：类型失败则构建失败
  "preview": "vite preview",
  "lint": "eslint .",
  "lint:fix": "eslint . --fix",
  "format": "prettier --write .",
  "typecheck": "vue-tsc -b",
  "test": "vitest run",
  "test:watch": "vitest"
}
```

- TS：`strict: true` + `noUncheckedIndexedAccess` + `verbatimModuleSyntax`。
- ESLint flat config：`eslint-plugin-vue`（flat/recommended）+ `typescript-eslint` strict + Prettier 兼容。
- 每阶段验收命令：`npm run lint && npm run typecheck && npm run build && npm test`，全绿才允许 commit（ROADMAP 中逐 Phase 执行）。
- 性能预算：首屏 JS（gz）≤ 150KB；总路由 JS ≤ 220KB（gz）；不引入任何运行时动画库与 UI 框架。

---

## 8. SEO 实现清单

```text
渲染      vite-ssg 全路由预渲染（双语 11 页：5 zh + 5 en + 404）
meta      每语言路由独立 title/description/canonical/OG/Twitter，统一在 views + head.ts
双语 SEO  hreflang（zh-CN / en / x-default）+ 动态 html lang（zh-CN / en）
          + og:locale 双向 alternate；sitemap 含两语言全部正式 URL（10 个）
结构化    Organization + WebSite（全站）；SoftwareApplication（/products 各条目，按页面语言）
图标      public/：favicon.svg + 32/16 png + apple-touch-icon 180 + manifest
分享      og.png（1200×630，品牌资产之一）
抓取      robots.txt（允许全站 + sitemap 指向）；sitemap.xml（构建产出，vite-ssg-sitemap 或 scripts 生成）
验证      发布后 Search Console 提交；canonical 以 VITE_SITE_URL 为基
```

---

## 9. 安全清单

```text
密钥      仓库与前端产物永不含 secret/token；.env.example 只列公开变量；.env 进 .gitignore
外链      统一走 utils/external-link.ts：rel="noopener noreferrer"
暴露面    api.* 等内部服务不进入公开配置；前端不出现任何内部端点
响应头    Nginx 层：HSTS（证书稳定后）、X-Content-Type-Options: nosniff、
          Referrer-Policy: strict-origin-when-cross-origin、X-Frame-Options: DENY、
          Permissions-Policy（最小集）、Content-Security-Policy
CSP       （Phase 10 定稿；脚本哈希基于最终 FOUC 内联代码生成；正式方案禁用 unsafe-inline）
          default-src 'self'；
          script-src 'self' 'sha256-<fouc-script-hash>'   ← FOUC 内联脚本的哈希属于 script-src
          style-src 'self'；
          img-src 'self' data:；font-src 'self'
          connect-src 'self'（v0.3 再加 Status API 域）
          frame-ancestors 'none'；base-uri 'self'
依赖      锁版本（package-lock），如入 npm audit 流程
```

---

## 10. 部署架构（Ubuntu + Nginx）

### 10.1 隔离原则

- 每域名独立 server block、独立 root，互不共享配置片段（除证书通用 snippet）。
- **常规静态版本发布零 Nginx 操作**：上传新 release → 切换 `current` symlink 即时生效，天然不触碰其他 vhost。
- 仅当 **Nginx 配置本身变更**（server block / 安全头 / CSP / 缓存规则 / TLS / 证书 / 域名 / include）时，才执行 `nginx -t && systemctl reload nginx`。reload 是对**整棵配置树**的优雅重载（graceful）——不存在"只 reload 某个 vhost"，只是不影响存量连接。
- 发布采用版本目录 + symlink 原子切换，回滚 = 切回旧 symlink。

### 10.2 目录与发布流

```text
服务器：/var/www/digitalscopelab/
        ├── releases/v0.1.0/…（每次构建一个目录）
        └── current -> releases/v0.1.0        （nginx root 指向 current）

本地：npm run build
      rsync -avz --delete dist/ server:/var/www/digitalscopelab/releases/v0.1.0/
      验证：抽查 release 目录关键文件（index.html / assets 完整性）
      切换：ssh server 'ln -sfn …/releases/v0.1.0 …/current'   # 原子切换，即时生效
      Smoke Test：curl 校验首页关键内容
      （Nginx 配置未变化 → 不执行任何 reload；回滚 = 切回旧 release 的 symlink）
```

### 10.3 Nginx server block 样例（完整版 Phase 10 随 DEPLOYMENT.md 交付）

```nginx
server {
    listen 443 ssl http2;
    server_name digitalscopelab.com;
    root /var/www/digitalscopelab/current;
    index index.html;

    # 安全响应头（snippet 复用，见 docs/nginx/）
    include /etc/nginx/snippets/digitalscopelab-security.conf;
    gzip on;

    # 带内容哈希的静态资源：一年不可变缓存
    location /assets/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
        try_files $uri =404;
    }

    location = /index.html { add_header Cache-Control "no-cache"; }

    # SSG：真实 .html 存在；未知路径落 404.html
    location / { try_files $uri $uri/ =404; }
    error_page 404 /404.html;
}

server {  # www → apex 301；80 → 443 301（另见样例文件）
    server_name www.digitalscopelab.com;
    return 301 https://digitalscopelab.com$request_uri;
}
```

> 现网参数（证书路径、http2/1.1 语法、gzip 清单、TLS 版本）以实际服务器现状为准，Phase 10 落地时按服务器实况调整，不覆盖既有 vhost。

---

## 11. 未来演进接缝总表

| 未来能力 | V0.1 已预留的接缝 | 迁移动作 |
| --- | --- | --- |
| Status API（v0.3） | `services/status.ts` + `useServiceStatus()` 接口 | 实现替换为 fetch + 轮询，组件不动 |
| 数据库/后台（v1.0+） | `services/provider.ts` 单出口 | provider 换 HTTP，config 目录退役 |
| Blog 聚合（v0.2） | UpdatesPreview 数据槽位 + UpdateEntry.type='post' | 拉取 RSS/API 映射为 UpdateEntry |
| GitHub 集成（v0.2） | ServiceItem.links.repo + LabStrip 组件 | 增 githubStore + /projects 页 |
| i18n（v1.x 深化） | ✅ 已在 v0.1.1 以路由式双语落地（typed dictionary，无 vue-i18n） | 未来如需第三语言/复数插值再评估 vue-i18n |
| PWA（v1.x） | manifest 先行、静态资源不可变缓存策略 | 加 service worker 注册 |
| Admin/Account（v1.0+） | 独立子域规划（admin.* / account.*），主站仅持入口位 | 新建独立项目，遵守同一关系契约 |

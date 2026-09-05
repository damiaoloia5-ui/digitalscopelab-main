# DigitalScopeLab — Product Plan

> 版本：v0.1 · 日期：2026-09-05 · 状态：Approved / In Development（Phase 0 Review Fix 已并入）
> 配套文档：[UI_UX_PLAN.md](./UI_UX_PLAN.md) · [ARCHITECTURE.md](./ARCHITECTURE.md) · [ROADMAP.md](./ROADMAP.md) · [RISKS.md](./RISKS.md)

---

## 1. 产品愿景

**DigitalScopeLab** 是一个独立软件实验室（Independent Software Lab）的统一品牌门户与互联网总入口。

主域名承担三件事：

```text
Brand     建立并持续强化 DigitalScopeLab 的品牌认知
Discover  让访问者发现实验室的全部产品、工具与服务
Connect   提供博客、文档、状态、GitHub 与未来的统一账户入口
```

子域名各自承担：

```text
Actual Services  真正的服务运行与交付
```

一句话定位：

> DigitalScopeLab 是一个正在持续开发多个软件产品和开发者工具的独立软件实验室，
> 主站是它的品牌门户、产品矩阵与服务总入口——不是导航站。

---

## 2. 目标用户

| 用户 | 他们要什么 | 主站如何满足 |
| --- | --- | --- |
| 普通访问者 / 潜在合作方 | 30 秒内判断"这是谁、他在做什么、专不专业" | 品牌化 Hero、精选产品 Spotlight、清晰的实验室叙事 |
| 开发者同行 | 找到好用的工具，了解技术实践 | 产品/工具矩阵、状态标识、版本信息、博客与文档入口 |
| 站长本人（你自己） | 一个统一、可扩展、低维护的个人总入口 | 配置驱动架构：加一个服务 = 加一条配置 |
| 搜索引擎 | 可抓取、可索引、结构化的品牌信息 | SSG 预渲染 + 完整 SEO 元数据 + 结构化数据 |

---

## 3. 核心使用场景

1. **品牌发现**：别人搜索 "DigitalScopeLab" 或点击你的 GitHub 主页链接，落地到一个专业、现代、有产品感的门户。
2. **产品发现**：访问者从首页进入 DigitalScope Diagram、DevPrompt 或任一工具。
3. **状态确认**："这个服务现在能用吗？"——首页与产品卡片上的状态标识（V0.1 配置驱动，V0.3 接入实时探测）。
4. **持续关注**：通过 Updates / Changelog / 博客了解实验室最新动态（未来 RSS）。
5. **日常自用**：你本人把主站当作自己生态的控制面（Control Panel），而非书签集合。

---

## 4. 产品定位与边界

### 4.1 总站 ≠ 导航站（强制区分）

| 维度 | 传统导航站 / Navigation | DigitalScopeLab 主站 |
| --- | --- | --- |
| 本质 | 网址收藏夹 | 品牌官网 + 产品矩阵 + 实验室门户 |
| 信息组织 | 按个人使用频率堆链接 | 按产品成熟度与品牌层级组织 |
| 视觉 | 工具化、无品牌 | 设计系统驱动、有品牌识别度 |
| 数据 | 手工维护的链接列表 | 类型化配置 → 自动渲染（未来可换 API） |
| 演进方向 | 停留在导航 | config → API → database → platform |

既有的 `nav.digitalscopelab.com`（个人常用网站导航）**保持独立运行**，在主站中仅作为一个 Service 条目出现。二者概念上永久隔离。

### 4.2 总站与子产品的关系契约

- 子项目保持：独立代码、独立部署、独立二级域名、独立升级、独立故障隔离。
- 主站对子产品的认知**只来自配置**（未来来自 API），不 import 子项目代码。
- 主站的发布、故障、更新**不允许影响**任何子域名服务（Nginx server block 隔离 + 独立发布通道）。
- 新服务接入主站的唯一动作：**在配置中新增一条记录**，页面自动生成。

### 4.3 非目标（V0.1 明确不做）

- ❌ 任何后端服务、数据库、鉴权、账户体系
- ❌ 管理后台（admin.*）
- ❌ 实时服务监控后端（仅静态状态标识）
- ❌ 站内搜索、评论、统计（Analytics）
- ❌ i18n 多语言、PWA（仅预留结构接缝，不实现）
- ❌ 把博客/导航/绘图等功能搬进主站

> 原则：当前不用 ≠ 当前全部开发。预留能力以"架构接缝"形式存在，不写死也不提前实现。

### 4.4 语言体系（v0.1.1 起：完整中英双语）

采用**路由式双语架构**（非混排、非 `?lang=`）：

```text
中文站（默认）       英文站
/                   /en
/products           /en/products
/tools              /en/tools
/updates            /en/updates
/about              /en/about
```

规则：

- 每个语言树内**整站统一**：导航、CTA、状态、页面标题、介绍、About、Updates、Tools、Products、Footer 全部使用当前语言，禁止随机混排。
- **品牌名与行业标准术语保持原文**（两语言一致）：DigitalScopeLab、DigitalScope Diagram、DevPrompt、ER Diagram、Chen Notation、UML、SQL、JSON、GitHub。
- 语言由 URL 前缀派生（`resolveLocale(path)`，SSG 安全）；语言选择持久化到 localStorage 仅作偏好记录，**URL 优先级永远高于缓存，不做强制重定向**。
- 状态文案映射：Operational↔正常运行、Beta↔测试版、In Development↔开发中、Maintenance↔维护中、Offline↔已离线；日期与数字按 locale 用 `Intl` 格式化。
- Header 提供 `中 / EN` 切换器（Desktop 位于 GitHub/Theme 控件附近，Mobile 集成进 Drawer）。
- SEO：每语言独立 title/description/canonical/OG/Twitter/JSON-LD + hreflang（zh-CN / en / x-default）+ 动态 `html lang`（zh-CN / en）。
- 语言切换器中的「中」字为语言自称（endonym），按 i18n 惯例不翻译，属有意设计。

---

## 5. 信息架构（IA）

### 5.1 路由（双语双树 + 404，v0.1.1）

```text
/            首页（中文）          /en            首页（英文）
/products    产品（中文）          /en/products    产品（英文）
/tools       工具（中文）          /en/tools       工具（英文）
/updates     更新动态（中文）       /en/updates     更新动态（英文）
/about       关于（中文）          /en/about       关于（英文）
/404 + catch-all                  404（按路径前缀渲染对应语言）
```

### 5.2 对需求清单中页面的取舍及理由

| 候选页面 | 决策 | 理由 |
| --- | --- | --- |
| `/products` | ✅ 保留 | 核心聚合页，首页只做概览 |
| `/projects` | ⏭ 并入 v0.2 | 与 Products 存在概念重叠；V0.1 无足够真实项目数据，避免空页面。v0.2 引入 GitHub 集成后再上，避免手维护 |
| `/tools` | ✅ 保留 | 工具矩阵是未来重点，提前建立结构（配置 + 页面骨架 + coming soon 状态） |
| `/about` | ✅ 保留，合并 contact | 独立联系页信息密度过低；联系方式并入 About 与 Footer |
| `/updates` | ✅ 保留，合并 changelog | updates 与 changelog 本质同源（配置驱动的时间线），一页两用；未来数据量大再拆 |
| `/contact` | ❌ 并入 About | 见上 |
| `/services` | ❌ 不设独立页 | "服务"概念由 /products 内的分组 + 首页 Services 区块承载；status.* 是未来独立子域，不是主站路由 |
| `/status` | ❌ 指向子域 | 规划中的 status.digitalscopelab.com 承担；主站仅显示静态状态标识 + 外链 |
| `/changelog` | ⏭ 并入 /updates | 见上 |
| `/ecosystem` `/lab` | ⏭ 未来 | v0.2+ 视需要 |

### 5.3 顶部导航（V0.1）

```text
桌面端：  Logo | Products  Tools  Updates  About        [GitHub] [Theme]
移动端：  Logo                               [Theme] [☰]
          抽屉：Products / Tools / Updates / About / GitHub / Status(外链)
```

Blog 为外部子域，不出现在主导航（放在 Footer 生态区与首页内容区），保持主导航 4 项的克制。

---

## 6. 产品矩阵模型（Configuration Driven）

### 6.1 分类体系

所有条目统一为一个 `ServiceItem` 模型，通过 `category` 区分四类：

```text
product   产品     — 有独立子域名、版本生命周期、面向用户的软件（Diagram、DevPrompt）
tool      工具     — tools.* 下的在线工具矩阵（未来大量扩展）
service   服务     — 生态支撑服务（Blog、Navigation、Docs；内部 API 永不公开）
project   项目     — 实验/开源/孵化中项目（v0.2 启用）
```

### 6.2 类型定义（V0.1 采用，详见 ARCHITECTURE.md §5）

```ts
type ServiceStatus = 'online' | 'beta' | 'development' | 'maintenance' | 'offline'
type ServiceCategory = 'product' | 'tool' | 'service' | 'project'

interface ServiceItem {
  id: string
  name: string
  shortName?: string
  tagline: string            // 卡片一句话
  description: string        // 详情页多行描述
  url?: string              // 主入口（外链子域名）；未上线服务省略，禁止填虚假地址
  category: ServiceCategory
  status: ServiceStatus
  version?: string
  tags?: string[]
  icon?: string              // lucide 图标名
  links?: { docs?: string; repo?: string }
  featured?: boolean         // 首页 Spotlight / 加大卡片
  highlights?: string[]      // 产品页能力要点
  since?: string             // 'YYYY-MM'
  order?: number             // 同级排序权重
}
```

**URL 与 CTA 规则（硬约束）**：

```text
存在 url    → 卡片可渲染 Open App / Visit / Preview 等真实可用的外链 CTA
不存在 url  → 仅展示状态信息（In Development / Coming Soon），不渲染任何可点击入口
任何情况下  → 禁止为了满足类型而填入尚不存在、不可访问的地址
```

> 原则：**UI 不承诺系统当前不存在的能力**。V0.1 无订阅/通知/账户系统，因此不出现 Notify me / Watch 类 CTA；`development` 但存在真实可访问测试地址的服务，方可使用 `Preview` / `Open Beta` CTA。

### 6.3 V0.1 初始数据（基于现况）

| id | 名称 | 分类 | 状态 | 版本 | url | featured |
| --- | --- | --- | --- | --- | --- | --- |
| diagram | DigitalScope Diagram | product | beta | 0.9.0 | ✅ diagram.* | ✅（旗舰 Spotlight） |
| devprompt | DevPrompt | product | development | — | ✅ dev.* | ✅ |
| tools | Tools Platform | tool | development | — | —（未上线） | — |
| blog | Blog | service | online | — | ✅ blog.* | — |
| nav | Navigation | service | online | — | ✅ nav.* | — |
| docs | Docs | service | development | — | —（未上线） | — |

> 安全约束：`api.digitalscopelab.com` 等内部/敏感服务**永不进入公开配置**。
> Status Platform（status.*）在真正成为可访问服务之前**不进入产品矩阵**，仅在 Footer / 未来规划中以纯文本 "planned" 呈现——不为它扩展 `planned` 状态枚举。

### 6.4 状态体系（5 态，V0.1 静态 → V0.3 实时）

| 状态 | 展示名 | 语义 |
| --- | --- | --- |
| online | Operational | 稳定运行 |
| beta | Beta | 公测可用 |
| development | In Development | 开发中 / coming soon |
| maintenance | Maintenance | 维护中 |
| offline | Offline / Archived | 下线或归档 |

状态展示组件统一（首页状态条、卡片角标、产品页、未来 status 页共用 `StatusBadge`），为 V0.3 Status API 预留数据接口：`ServiceStatusInfo { status, since?, detail? }`。

---

## 7. 首页信息层级（最终方案）

在用户给定优先级（Brand → 核心产品 → 开发者工具 → Projects → Blog/Updates → About）基础上，重新评估后的落地结构：

```text
Header（sticky）
1  Hero                 品牌陈述 + 双 CTA + 轻量仪器感背景 + 生态状态一览条
2  Featured Spotlight   DigitalScope Diagram 旗舰面板（大尺寸，非均质）
3  Product Matrix       DevPrompt / Tools / Blog / Nav / Docs 卡片（尺寸随权重变化）
4  Tools Strip          工具矩阵预告横条 → /tools（未来工具分类一屏可见）
5  Lab / Projects       简条（V0.1 少量真实条目，避免占版面）
6  Latest Updates       最近 3 条动态时间线 + Blog 入口
7  About Band           实验室原则 + 微型生态全景图
Footer                 站点地图 / 生态子域 / Status Platform（planned，纯文本）/ 主题切换
```

关键判断：

- **非均质布局**：首页严禁 20 个等大卡片。1 个 Spotlight + 2 个次级 + 4 个紧凑 = 权重递减的视觉节奏。
- **Projects 降级为简条**：V0.1 真实项目数据不足，完整页面放 v0.2（配合 GitHub 集成）。
- **About 收尾成 Band**：About 是"信任背书"而非核心转化路径，用一条高质量横带收束整页叙事。

---

## 8. 未来扩展路线（对齐版本规划）

| 能力 | 引入版本 | 接缝（V0.1 已预留） |
| --- | --- | --- |
| Projects 页 + GitHub 仓库/贡献展示 | v0.2 | `category: 'project'` 类型已定义 |
| Blog 最新文章聚合（RSS/API 拉取） | v0.2 | 首页 Updates 区块组件化，数据槽位分离 |
| Service Status UI 增强（探测展示） | v0.2–0.3 | StatusBadge 组件 + `ServiceStatusInfo` 接口 |
| Status API / 健康探测 / Version API | v0.3 | `src/services/` 数据源边界层，可整体替换为 HTTP |
| 统一账户 / Auth / Admin | v1.0+ | account.* / admin.* 独立子域规划，主站仅持入口 |
| i18n / PWA / Search / RSS | v1.x | 文案集中于组件 + 配置；路由结构无语言前缀冲突 |

---

## 9. 成功标准（V0.1 验收视角）

- 访问者 30 秒内能说出"这是一个做开发者工具的独立软件实验室"。
- 新增一个服务只需改配置文件，不改任何组件代码。
- Light/Dark/System 三主题可用且无闪白（FOUC）。
- Lighthouse：Performance / Accessibility / Best Practices / SEO ≥ 90（桌面端）。
- 首屏 JS（gz）≤ 150KB 目标预算。
- 部署过程对既有子域名服务零影响（独立 server block + 独立发布通道）。

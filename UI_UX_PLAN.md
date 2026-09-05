# DigitalScopeLab — UI/UX Plan

> 版本：v0.1 · 日期：2026-09-05 · 状态：Approved / In Development（Phase 0 Review Fix 已并入）
> 配套文档：[PRODUCT_PLAN.md](./PRODUCT_PLAN.md) · [ARCHITECTURE.md](./ARCHITECTURE.md) · [ROADMAP.md](./ROADMAP.md) · [RISKS.md](./RISKS.md)

---

## 1. 设计方向

### 1.1 概念：「Precision Instrument · 精密仪器」

DigitalScope 的字面意象是"数字示波镜/观测仪"。整个视觉系统围绕一个隐喻构建：

> **把软件实验室做成一台精密观测仪器**——刻度、网格、单色荧光读数、聚焦环。

由此派生的视觉语法（贯穿全站，形成自有识别度）：

- **细网格（Fine Grid）**：工程图纸/示波器刻度网格，作为背景肌理，极低对比度。
- **十字环（Reticle）**：scope 取景十字环作为 Logo Mark 与 Hero 视觉锚点。
- **信号线（Trace Line）**：一条贯穿区块的细信号轨迹线，用于分隔与引导视线。
- **等宽读数（Mono Readout）**：状态、版本号、坐标类信息一律 JetBrains Mono 大写 + 字距，像仪器读数。
- **聚焦琥珀（Focus Amber）**：唯一强调色，如仪器面板上的焦点指示。

### 1.2 视觉关键词

```text
现代 modern      高级 premium    开发者 developer
科技 technical   干净 clean      克制 restrained
产品化 productized  仪器感 instrument
```

### 1.3 反模式清单（硬约束，验收时逐条检查）

```text
✗ 廉价渐变（尤其紫蓝渐变背景/按钮）
✗ 满屏霓虹、过度赛博朋克
✗ 夸张粒子动画、3D 飘浮物
✗ 大面积玻璃拟态（backdrop-blur 滥用）
✗ 五颜六色（除语义状态色外，全站仅一个 accent）
✗ 首页 20 个等大卡片的"导航站既视感"
✗ 为炫技堆叠动画库
✗ 难以阅读的装饰字体
```

> 参考对象（Vercel / Linear / Raycast / Stripe / GitHub）：只学习方法论——克制的用色、清晰的层级、极致的排版细节；**不复制任何具体视觉**。

---

## 2. 品牌基础

### 2.1 Slogan 提案（三选一）

| 方案 | 文案 | 评价 |
| --- | --- | --- |
| A（用户原始） | `Build. Explore. Create.` | 节奏好，但语义泛，任何公司都可用，无识别度 |
| B | `Precision software, engineered in the open.` | 成熟稳重，但偏长，且 "in the open" 暗示全面开源，与现况不符 |
| **C（选定）** | **`See clearly. Build precisely.`** | 双句对仗；"See" 呼应 Scope（观测/透镜），"precisely" 呼应精密仪器定位；四词 + 两个副词，克制且专属 |

**最终 Hero 文案结构：**

```text
eyebrow（mono）  INDEPENDENT SOFTWARE LAB
H1               See clearly. Build precisely.
sub              DigitalScopeLab 是一间独立软件实验室，
                 打造制图平台、开发者工具与在线实用工具——从构想到生产。
CTA primary      Explore Products →     (/products)
CTA secondary    What's New             (/updates)
```

### 2.2 Logo 体系

- **Logo Mark**：SVG 绘制——外圆环（聚焦环）+ 内部四刻度十字线 + 右上 45° 一段加粗弧（信号轨迹），单色可继承 currentColor，暗亮主题自动适配。
- **Wordmark**：`DigitalScopeLab`，Inter SemiBold，其中 `Scope` 可用 accent 色微强调（可选方案，实现时以实际效果定）。
- **Lockup**：Header 左侧 Mark + Wordmark 横排；Footer 同构缩小。
- **派生资产**：favicon（简化 Mark）、apple-touch-icon、OG Image（1200×630，网格背景 + Lockup + Slogan + 产品矩阵条）。

### 2.3 品牌色：Focus Amber

选择理由：开发者站点被蓝/紫/青 saturate，琥珀色具备仪器面板的"焦点指示"气质，暖色在冷灰底上天然醒目，且明暗两主题下均可做出达标对比度——**独特但克制**。

### 2.4 语言规范（v0.1.1 起：路由式完整双语）

```text
架构   /（中文树）与 /en（英文树）两套正式路由，SSG 全量预渲染
切换   Header 内克制的中 / EN 切换器（Desktop 位于 GitHub 与 Theme 附近；
       Mobile 集成进 Drawer）；「中」为语言自称（endonym），不翻译
派生   语言 = URL 前缀的纯函数（resolveLocale），SSG 安全、无全局状态
持久化 localStorage 仅记录偏好，URL 优先级永远更高，不做强制重定向
文案   所有 UI 文案集中在 src/locales/{zh-CN,en-US}.ts（typed dictionary）
数据   配置层用户文案为 LocalizedText { zhCN, enUS }，品牌名/术语保持原文
格式化 日期/数字按 locale 经 Intl 格式化；状态映射见 PRODUCT_PLAN §4.4
```

硬规则：任一语言树内禁止混排；英文树普通文案零中文残留（语言切换器除外）；中文树导航/CTA/状态不得保留英文普通词。规范依据见 PRODUCT_PLAN §4.4。

---

## 3. Design Tokens

全部以 CSS Custom Properties 实现，按语义命名（不按色相命名），主题切换即换变量值。详见 ARCHITECTURE.md §4。

### 3.1 Color — 中性体系（Graphite 石墨阶）

| Token | Light | Dark | 用途 |
| --- | --- | --- | --- |
| `--bg` | `#FCFCFA` | `#0C0D0F` | 页面底色（light 微暖纸感） |
| `--bg-elevated` | `#FFFFFF` | `#131417` | 卡片/浮层 |
| `--bg-subtle` | `#F4F4F1` | `#17181C` | 次级底、代码块、条带 |
| `--border` | `#E5E5E0` | `#26272C` | 默认描边 |
| `--border-strong` | `#CFCFC8` | `#3A3B42` | 强调描边/hover |
| `--text-primary` | `#191A1C` | `#F2F3F5` | 主文本 |
| `--text-secondary` | `#55565A` | `#A6A7AD` | 次文本 |
| `--text-tertiary` | `#75767A` | `#7E8087` | 辅助/标注（Phase 9 对比度审计上调，正文底上 ≥ 4.5:1） |

### 3.2 Color — Accent（Focus Amber）

| Token | Light | Dark | 用途 |
| --- | --- | --- | --- |
| `--accent` | `#B7791F` | `#F2B84B` | 文本级强调、链接、focus ring |
| `--accent-strong` | `#8C5A12` | `#FFC96B` | hover/按压 |
| `--accent-fill` | `#E8A33D` | `#E8A33D` | 填充级（按钮底，配深色文字 `#1C1508`） |
| `--accent-subtle` | `rgba(232,163,61,.12)` | `rgba(242,184,75,.14)` | 强调底色、高亮条 |

> 对比度要求：正文级 accent 文本对底 ≥ 4.5:1；大字号/图形 ≥ 3:1。Light 主题刻意选深琥珀 `#B7791F` 而非亮黄即为此。

### 3.3 Color — 语义状态（仅用于状态徽标，不作装饰）

| 状态 | Light / Dark | 语义 |
| --- | --- | --- |
| online | `#0E9F6E` / `#34D399` | Operational |
| beta | `#0369A1` / `#38BDF8` | Beta |
| development | `#6D28D9` / `#A78BFA` | In Development（点带呼吸动画） |
| maintenance | `#C2410C` / `#FB923C` | Maintenance |
| offline | `#9F1239` / `#FB7185` | Offline / Archived |

### 3.4 Typography

- **字族**：
  - Display / Body：**Inter Variable**（自托管，`@fontsource-variable/inter`，OFL 许可）
  - Data / Label / Code：**JetBrains Mono Variable**（自托管，OFL 许可）
  - CJK 回退：`PingFang SC, Microsoft YaHei, Noto Sans CJK SC`（不打包 CJK 字体）
- **字阶**（1.25 比例，桌面值；移动端 display 用 clamp 流式缩减）：

| Token | Size / Line | 用途 |
| --- | --- | --- |
| `display-xl` | 56 / 1.05，-0.02em | Hero H1 |
| `display-l` | 40 / 1.1 | 旗舰 Spotlight 标题 |
| `heading-1` | 30 / 1.2 | 页面主标题 |
| `heading-2` | 22 / 1.3 | 区块标题 |
| `heading-3` | 18 / 1.4 | 卡片标题 |
| `body-l` | 17 / 1.7 | 导语 |
| `body` | 15 / 1.7 | 正文 |
| `body-s` | 13 / 1.6 | 卡片描述 |
| `label-mono` | 12 / 1.4，0.08em，UPPERCASE | eyebrow / 版本 / 状态读数 |

### 3.5 Spacing / Radius / Elevation / Z-Index

```text
Spacing（4px 基）：2 4 8 12 16 24 32 48 64 96 128
区块纵向节奏：桌面 96–112px，移动 56–64px
容器：max-width 1200px，左右 padding 24（移动）/ 40（桌面）
内容阅读宽度：≤ 68ch

Radius：sm 6（标签/输入） · md 10（按钮/小卡） · lg 14（大卡片/面板） · full（徽标/胶囊）
  → 不使用超长大圆角的"App 风"，保持仪器般的几何感

Elevation（Light）：0 1px 2px rgba(25,26,28,.05) 起，三级递进，克制
Elevation（Dark）：以 1px border + 顶部 1px 内高光 替代投影（更"面板感"）
Z-Index：base 0 / sticky 100 / drawer 400 / overlay 500 / focus-ring above all
```

### 3.6 Motion Tokens

```text
--dur-fast  150ms   hover /按压 / 焦点
--dur-base  250ms   展开 / 收起 / 主题切换过渡
--dur-slow  400ms   滚动显现 / Hero 入场
--ease      cubic-bezier(0.2, 0, 0, 1)
```

动画白名单（之外不加）：入场 reveal（translateY 12px + fade，一次性）、hover 微位移（≤ 2px）、状态点呼吸（development 态）、Hero 背景 60s 级极慢速旋转/漂移。全部仅用 transform / opacity。

---

## 4. Theme 系统

```text
模式：Light · Dark · System（三态切换，循环或下拉）
实现：html[data-theme="light"|"dark"] + color-scheme
持久化：localStorage("dsl-theme")
系统跟随：matchMedia('(prefers-color-scheme: dark)')
```

**FOUC 防护（关键）**：`index.html` `<head>` 内联阻塞小脚本（≤ 20 行；其内容哈希计入 CSP 的 **script-src** 指令，Phase 10 定稿）在任何绘制前读取 localStorage / 系统偏好并设置 `data-theme`。SSG 产物默认输出 `data-theme="light"`（避免暗色用户闪白：脚本先行，无感知）。

主题切换控件：Header 右侧三态按钮（Sun / Monitor / Moon 图标），带 `aria-label` 与当前态提示。

---

## 5. 组件规范

### 5.1 Buttons

| 变体 | 视觉 | 用途 |
| --- | --- | --- |
| Primary | accent-fill 底 + 深色文字，radius md | 主 CTA（Explore Products） |
| Secondary | 透明底 + border-strong 描边 | 次 CTA（What's New） |
| Ghost | 无底无边，hover 出 bg-subtle | 导航/工具栏 |
| Link | accent 文字 + 箭头图标位移动效 | 卡片内"Open App →" |

尺寸：sm 32 / md 40 / lg 44（触控目标 ≥ 44×44）。Focus：2px accent ring + 2px offset，永可见。

### 5.2 StatusBadge（全站统一状态组件）

胶囊形：左 6px 状态点 + mono 大写标签。五种状态见 §3.3；`development` 点带 2s 呼吸。使用位置：首页状态条、产品卡片角标、/products 列表、未来 status 页——**任何地方的状态展示必须复用此组件，禁止各写各的**。

### 5.3 Cards（三级权重，非均质）

| 级别 | 布局 | 内容 |
| --- | --- | --- |
| Spotlight（featured 旗舰） | 12 列中占 7–8 列，含视觉区（Diagram 界面示意/SVG 场景） | 名称 + tagline + highlights 前三条 + tags + 版本 + StatusBadge + Primary CTA |
| Feature（次级 featured） | 4–5 列 | 名称 + tagline + tags + 状态 + Link CTA |
| Compact（常规条目） | 紧凑行/小卡，4 列网格 | 图标 + 名称 + 一行描述 + 状态点（hover 才出全徽标） |

卡片交互：整卡可点（外链产品）或进入锚点；`development` 且无 `url` 的卡片降透明度、**仅展示状态文本（In Development / Coming Soon），不渲染任何 CTA**——V0.1 无订阅/通知/账户能力，UI 不承诺系统当前不存在的能力；`development` 但有**真实可访问**测试地址的卡片，CTA 方可为 `Preview` / `Open Beta`。所有外链 `rel="noopener noreferrer"` + `target="_blank"`。

### 5.4 SectionHeader（区块头模式，全站统一）

```text
[ mono eyebrow：PRODUCTS & SERVICES ]
[ heading-2 标题 ──────────── 细信号线延伸 ]
[ 可选说明文字 / 右侧 "View all →" ]
```

### 5.5 导航行为

- **Header**：sticky；初始透明融入内容，滚动 > 8px 后加 `bg + border-bottom + 轻微 blur`（仅此处允许 backdrop-blur，克制使用）；高度 64px。
- **移动端**：汉堡 → 右侧抽屉（全高、overlay 遮罩）；打开时 `body` 锁滚动、焦点圈进抽屉、Esc 关闭、关闭后焦点返回汉堡按钮。

---

## 6. 首页结构（Wireframe）

```text
┌──────────────────────────────────────────────────────────────┐
│ ⌖ DigitalScopeLab   Products Tools Updates About    ◐  [GH]  │ ← sticky header
├──────────────────────────────────────────────────────────────┤
│                        ·  细网格 + Reticle 环  ·               │
│         INDEPENDENT SOFTWARE LAB          (mono eyebrow)      │
│         See clearly.                                         │
│         Build precisely.                (display-xl)         │
│         独立软件实验室，打造制图平台、开发者工具与在线工具……      │
│         [ Explore Products → ]  [ What's New ]                │
│                                                              │
│   ● 6 services · 2 operational · 1 beta · 3 in development        │
├──────────────────────────────────────────────────────────────┤
│ FEATURED ────────────────────────────────────────────────────│
│ ┌────────────────────────┐  DigitalScope Diagram             │
│ │                        │  Professional online diagramming  │
│ │   Diagram 视觉场景      │  ✓ ER & Chen ER ✓ Flowchart       │
│ │   (SVG 场景示意)        │  ✓ UML ✓ Database Schema          │
│ │                        │  [Beta · v0.9.0]  [Open App →]    │
│ └────────────────────────┘                                   │
├──────────────────────────────────────────────────────────────┤
│ PRODUCT MATRIX                                               │
│ ┌───────────────┐ ┌───────────────┐                          │
│ │ DevPrompt  ⬤dev│ │ Tools       ⬤dev│   ← Feature 级        │
│ └───────────────┘ └───────────────┘                          │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐                          │
│ │ Blog  ●on│ │ Nav   ●on│ │ Docs  ⬤dev│     ← Compact          │
│ └─────────┘ └─────────┘ └─────────┘                          │
├──────────────────────────────────────────────────────────────┤
│ TOOLS ── SQL · JSON · Encoding · Network · AI …  [All tools →]│
├──────────────────────────────────────────────────────────────┤
│ LAB / PROJECTS ── 简条（少量真实条目 + GitHub →）              │
├──────────────────────────────────────────────────────────────┤
│ LATEST UPDATES      [Blog ↗]                                 │
│  2026-09-02  release    Diagram v0.9.0 …                     │
│  2026-08-21  milestone  Chen ER 编辑器重构完成 …               │
│  2026-08-09  post       博客最新文章 …                         │
├──────────────────────────────────────────────────────────────┤
│ ABOUT BAND ── 独立 · 配置驱动 · 为扩展而建 + 微型生态图         │
├──────────────────────────────────────────────────────────────┤
│ FOOTER: sitemap / 生态子域 / Status Platform · planned（纯文本）/ 主题 │
└──────────────────────────────────────────────────────────────┘
```

---

## 7. 响应式策略（Mobile-First）

| 断点 | 值 | 布局要点 |
| --- | --- | --- |
| `sm` | 640 | 单列基线；Hero H1 clamp 收缩至 34px |
| `md` | 768 | 平板：Spotlight 上下堆叠（视觉区在上）；Compact 卡 2 列 |
| `lg` | 1024 | 笔记本：完整桌面布局启动，Compact 4 列 |
| `xl` | 1280 | 容器达 1200 上限，间距放大 |
| `2xl` | 1536 | 居中留白，不无限拉伸 |

移动端专项设计（非 PC 缩小）：

- 导航抽屉化（§5.5）；Hero 背景简化（去 Reticle 环旋转，保静态网格，降 GPU 负担）。
- 状态条在移动端折叠为单行滚动（scroll-snap）。
- 所有可点目标 ≥ 44×44；卡片 CTA 在触屏上整卡可点，避免"小链接精准戳"。
- 触屏无 hover：卡片描述默认全显（不做 hover 展开）。

---

## 8. Motion 细则

- 入场 reveal：IntersectionObserver 触发一次，`translateY(12px)→0 + opacity`，400ms，同级条目 60ms 阶梯。
- Hero 背景：Reticle 环 90s 匀速极慢旋转 + 网格静态；滚出视口即暂停（`content-visibility` / IO 控制）。
- **`prefers-reduced-motion: reduce`**：关闭所有非必要动画（旋转、呼吸、reveal 直出），仅保留瞬时状态切换。

---

## 9. 可访问性（Accessibility）

```text
语义结构   单一 h1（每页）、landmark（header/nav/main/footer）、列表用 ul/nav
键盘       全功能键盘可达；抽屉/菜单焦点圈闭（focus trap）；Esc 关闭；skip-to-content 链接
ARIA       主题按钮 aria-label + aria-pressed；抽屉 aria-expanded/controls；
           状态徽标用文字（非仅颜色）；装饰性 SVG aria-hidden
对比度     正文 ≥ 4.5:1，大字与图形 ≥ 3:1（tokens 已按此校准，验收抽查）
动效       prefers-reduced-motion 全局尊重
表单/焦点   :focus-visible 全局样式，永不被移除
```

---

## 10. 交付物清单（UI/UX 维度）

- `src/styles/tokens.css` — 全部 Design Tokens（§3）
- `src/styles/themes.css` — Light/Dark 变量映射 + `color-scheme`
- Logo Mark / Wordmark SVG 源文件 + favicon 套件 + OG Image
- `StatusBadge` / `BaseButton` / `TagPill` / `SectionHeader` / `ProductCard×3级` 等组件
- 本文档作为 Phase 9（响应式与可访问性审计）的验收依据

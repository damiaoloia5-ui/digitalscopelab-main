import type { EcosystemEntry } from '@/types'
import { productUrls } from '@/config/product-urls'

/**
 * Ecosystem Overview 数据（Phase 6.2.1 Content Foundation）。
 *
 * 首页 S2「五产品一图流」与 S3「Featured Products」的单一数据源。
 * 纪律（ecosystem.spec.ts 强制）：
 * - 五条目固定覆盖 main/blog/diagram/intelligence/tools；
 * - url 未上线一律 null（禁止假链接；域名为 DOMAIN_PLAN 登记值）；
 * - status 诚实反映研发成熟度（live=可访问门户自身 / beta=功能完整迭代中 /
 *   alpha=MVP 达成 / planned=规划中）；
 * - Featured 三产品（diagram/blog/intelligence）必带 story，story 全部字段
 *   可被各仓既有事实支撑。
 */
export const ecosystem: readonly EcosystemEntry[] = Object.freeze([
  {
    id: 'main',
    name: 'DigitalScopeLab',
    shortName: 'Main',
    tagline: {
      zhCN: '生态品牌总站：发现与连接全部产品。',
      enUS: 'The brand portal: discover and enter every product.',
    },
    description: {
      zhCN: 'DigitalScopeLab 的入口门户——产品矩阵、建设动态与生态导航均在此汇聚。总站不引用子项目代码，对子产品的认知只来自配置契约。',
      enUS: 'The entry point of DigitalScopeLab — the product matrix, build updates, and ecosystem navigation live here. The portal never imports product code; its knowledge of products comes solely from config contracts.',
    },
    status: 'live',
    // MAIN-SELF-CTA-01（Plan C）：总站自引用外链已移除——首页生态区不再对
    // digitalscopelab.com 自身渲染"进入"外链（用户已在此站）。入口统计如实计数。
    // 上线前人工查验 #2：改为站内导航——生态区主站卡片给「查看产品矩阵」
    // 站内锚点（非外链，不参与入口计数），不再显示「建设中」占位。
    url: null,
    internalPath: '/products',
    category: 'portal',
    since: '2025-06',
    icon: 'globe',
  },
  {
    id: 'blog',
    name: 'DigitalScope Blog',
    shortName: 'Blog',
    tagline: {
      zhCN: '独立技术出版：写作的长期归属地。',
      enUS: 'Independent tech publishing: long-term ownership of your writing.',
    },
    description: {
      zhCN: '个人技术出版平台——Markdown 一等公民、双源内容仓库、为十年后的读者排版。',
      enUS: 'A personal technical publishing platform — Markdown-first, dual-source content, typeset for readers ten years from now.',
    },
    status: 'live',
    url: productUrls.blog,
    category: 'publication',
    since: '2025-08',
    icon: 'pen-line',
    story: {
      problem: {
        zhCN: '深度技术写作需要不被平台绑架的长期归属，以及配得上内容的排版品质。',
        enUS: 'Deep technical writing needs long-term ownership that no platform can take away — and typography worthy of the content.',
      },
      solution: {
        zhCN: '自建出版平台：Markdown 一等公民 + Git/MySQL 双源内容仓库，发布链密码学签名。',
        enUS: 'A self-built publishing platform: Markdown-first with a dual-source Git/MySQL content repository and a cryptographically signed publish pipeline.',
      },
      capabilities: [
        {
          zhCN: 'Shiki 双主题代码块：行号、区间高亮、一键复制',
          enUS: 'Shiki dual-theme code blocks: line numbers, range highlights, one-click copy',
        },
        {
          zhCN: 'Mermaid 图表与 KaTeX 数学公式原生渲染',
          enUS: 'Native Mermaid diagrams and KaTeX math rendering',
        },
        {
          zhCN: '系列化连载、修订历史与草稿→发布状态机',
          enUS: 'Serialized series, revision history, and a draft→publish state machine',
        },
        {
          zhCN: '双语站点框架：内容级独立、诚实空态、不机器假翻译',
          enUS: 'Bilingual framework: locale-honest content and empty states, never machine-faked translations',
        },
      ],
      techNotes: [
        { zhCN: 'Next.js 16 纯静态生成（SSG）', enUS: 'Next.js 16 fully static (SSG)' },
        {
          zhCN: '发布链 HMAC-SHA256 签名 + 时间戳防重放',
          enUS: 'HMAC-SHA256 signed publish pipeline with replay protection',
        },
        {
          zhCN: 'Authoring v1.1 · 已有 9 篇真实长文',
          enUS: 'Authoring v1.1 · 9 real long-form posts published',
        },
      ],
    },
  },
  {
    id: 'diagram',
    name: 'DigitalScope Diagram',
    shortName: 'Diagram',
    tagline: {
      zhCN: '软件工程制图：从描述直接生成专业图表。',
      enUS: 'Software engineering diagrams: generate professional charts from descriptions.',
    },
    description: {
      zhCN: '在线专业制图平台——SQL、Java 与脚本描述确定性生成 ER / UML / 流程等十种图，手绘精修与自动布局兼备。',
      enUS: 'An online diagramming platform — deterministic generation of ER, UML, flowcharts and more from SQL, Java, and script descriptions, with freehand refinement and auto-layout.',
    },
    status: 'live',
    url: productUrls.diagram,
    category: 'product',
    since: '2025-06',
    icon: 'workflow',
    story: {
      problem: {
        zhCN: '结构与行为的图表靠手工摆位，耗时且难以保持一致；通用白板工具不懂软件工程语义。',
        enUS: 'Structural and behavioral diagrams are placed by hand — slow and inconsistent; generic whiteboard tools do not understand software engineering semantics.',
      },
      solution: {
        zhCN: '确定性解析引擎：输入 SQL / Java / 领域脚本，一键生成语义正确的图，再以避障布局与手绘编辑器精修。',
        enUS: 'A deterministic parsing engine: feed in SQL, Java, or domain scripts to generate semantically correct diagrams, then refine with obstacle-aware layout and a hand-editing canvas.',
      },
      capabilities: [
        {
          zhCN: '10 种图：ER（鸦脚 + 陈氏双表示法）、UML 类/时序/用例/活动、DFD、架构、流程、功能结构',
          enUS: "10 diagram types: ER (crow's foot + Chen notation), UML class/sequence/use-case/activity, DFD, architecture, flowchart, functional structure",
        },
        {
          zhCN: '确定性生成而非 AI 黑盒——同样输入永远同样输出',
          enUS: 'Deterministic generation, not an AI black box — same input, same output, every time',
        },
        {
          zhCN: '避障正交路由 + ELK 自动布局，含零重叠几何断言测试',
          enUS: 'Obstacle-aware orthogonal routing + ELK auto-layout, backed by zero-overlap geometric tests',
        },
        {
          zhCN: '本地草稿优先（IndexedDB），登录后可选云端保存；导出 SVG / PNG / JSON',
          enUS: 'Local-first drafts (IndexedDB) with optional cloud sync; export to SVG / PNG / JSON',
        },
      ],
      techNotes: [
        { zhCN: 'v0.12.1 · 自 2025-06 持续演进', enUS: 'v0.12.1 · evolving since 2025-06' },
        {
          zhCN: '221 项领域测试（解析/布局/导出全链）',
          enUS: '221 domain tests across parsing, layout, and export',
        },
        {
          zhCN: '三级校验（错误/警告/信息）内建于编辑器',
          enUS: 'Three-level validation (error/warning/info) built into the editor',
        },
      ],
    },
  },
  {
    id: 'intelligence',
    name: 'DigitalScope Intelligence',
    shortName: 'Intelligence',
    tagline: {
      zhCN: '全球科技情报：把噪声流加工为可决策的信号。',
      enUS: 'Global tech intelligence: turning noise streams into decision-ready signals.',
    },
    description: {
      zhCN: 'AI 驱动的科技情报平台——多源采集、四步富化、人工洞察层与每日简报，不是新闻搬运。',
      enUS: 'An AI-driven intelligence platform — multi-source ingestion, four-stage enrichment, a human insight layer, and daily briefs. Not another news aggregator.',
    },
    status: 'live',
    url: productUrls.intelligence,
    category: 'intelligence',
    since: '2026-08',
    icon: 'radar',
    story: {
      problem: {
        zhCN: '全球科技信息是噪声流：重要信号被时间线淹没，来源可信度参差不齐。',
        enUS: 'Global tech information is a noise stream: important signals drown in timelines, and source credibility varies wildly.',
      },
      solution: {
        zhCN: '多源采集 + AI 四步富化（分类/实体/摘要/影响分析）+ 人工洞察层，输出可决策的信号与每日 Brief。',
        enUS: 'Multi-source ingestion plus four-stage AI enrichment (classify / entities / summary / impact) and a human insight layer, producing decision-ready signals and daily briefs.',
      },
      capabilities: [
        {
          zhCN: '每日 Brief 与信号流：重要度分级，而非时间线堆砌',
          enUS: 'Daily briefs and a signal feed: ranked by importance, not chronology',
        },
        {
          zhCN: 'Company / Technology Radar：实体级趋势追踪',
          enUS: 'Company / Technology Radar: entity-level trend tracking',
        },
        {
          zhCN: '知识图谱：公司、技术与信号之间的关联网络',
          enUS: 'Knowledge graph: the relation network between companies, technologies, and signals',
        },
        {
          zhCN: '来源分级透明标注 + AI/人工内容强制分层',
          enUS: 'Transparent source-tier labeling with enforced AI/human content separation',
        },
      ],
      techNotes: [
        {
          zhCN: 'M0–M6 里程碑完成 · MVP+ 已达成',
          enUS: 'Milestones M0–M6 complete · MVP+ achieved',
        },
        {
          zhCN: 'AI 成本与审计基建就绪（Token 预算/调用审计）',
          enUS: 'AI cost and audit infrastructure in place (token budgets, call auditing)',
        },
        {
          zhCN: '核心管线已完成 · 暂未公开上线',
          enUS: 'Core pipeline complete · not yet publicly launched',
        },
      ],
    },
  },
  {
    id: 'tools',
    name: 'DigitalScope Tools',
    shortName: 'Tools',
    tagline: {
      zhCN: '开发者实用工具集：八件工具，浏览器本地运行。',
      enUS: 'Practical developer tools: eight utilities, running locally in your browser.',
    },
    description: {
      zhCN: '面向开发者的在线实用工具：JSON、JWT、Base64、UUID、正则、Markdown、时间戳与 Cron——全部在浏览器本地执行，输入不上传，开箱即用。',
      enUS: 'Online utilities for developers: JSON, JWT, Base64, UUID, Regex, Markdown, Timestamp, and Cron — all executed locally in your browser. Your input never leaves the page.',
    },
    status: 'live',
    url: productUrls.tools,
    category: 'tools',
    since: '2025-10',
    icon: 'wrench',
    // 规划方向（Phase 6.2.4 产品目录页消费；口径 = config/tools.ts 已登记分组）
    roadmap: [
      {
        zhCN: 'SQL 格式化、校验与分析（首批）',
        enUS: 'SQL formatting, validation, and analysis (first batch)',
      },
      {
        zhCN: 'JSON 格式化、校验与 TypeScript 类型生成（首批）',
        enUS: 'JSON formatting, validation, and TypeScript type generation (first batch)',
      },
      {
        zhCN: 'Base64 / URL / 哈希等编解码转换（首批）',
        enUS: 'Base64 / URL / hash encoding conversions (first batch)',
      },
      {
        zhCN: '正则、时间戳、CRON 等日常工程效率工具',
        enUS: 'Regex, timestamp, cron, and other daily engineering utilities',
      },
    ],
  },
])

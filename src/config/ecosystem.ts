import type { EcosystemEntry } from '@/types'
import { productUrls } from '@/config/product-urls'

/**
 * Ecosystem Overview 数据（Phase 6.2.1 Content Foundation）。
 *
 * 首页 S2「生态一图流」与 S3「Featured Products」的单一数据源。
 * 纪律（ecosystem.spec.ts 强制）：
 * - 条目固定覆盖 main/blog/diagram/intelligence/tools/yanxi/open；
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
      zhCN: 'DigitalScopeLab 的入口门户——在这里一眼看全所有产品，产品矩阵、建设动态与各产品入口都汇聚于此。',
      enUS: 'The entry point of DigitalScopeLab — see every product at a glance; the product matrix, build updates, and every product entrance live here.',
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
      zhCN: '深度技术长文与开发日志——排版讲究、内容长期归属，为认真的读者而写。',
      enUS: 'In-depth technical articles and dev journals — careful typography, long-term ownership, written for serious readers.',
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
        zhCN: '自己的出版平台：内容永久归属作者，全文随时可读，历史版本可回看，发布内容经完整性校验。',
        enUS: 'A publishing platform of its own: your content stays yours forever, every article is always readable, past versions remain reviewable, and published content is integrity-checked.',
      },
      capabilities: [
        {
          zhCN: '双主题代码高亮：行号、区间高亮、一键复制',
          enUS: 'Dual-theme code highlighting: line numbers, range highlights, one-click copy',
        },
        {
          zhCN: '图表与数学公式原生渲染，文章可连载成系列',
          enUS: 'Native diagrams and math rendering, with serialized article series',
        },
        {
          zhCN: '修订历史完整保留，从草稿到发布全程可回溯',
          enUS: 'Full revision history — every step from draft to publish stays traceable',
        },
        {
          zhCN: '中文英文双语并行：各自完整成文，不做机器假翻译',
          enUS: 'Truly bilingual: complete Chinese and English editions, never machine-faked translations',
        },
      ],
      techNotes: [
        {
          zhCN: '全站静态化，打开即读、秒开加载',
          enUS: 'Fully static pages — instant loads everywhere',
        },
        {
          zhCN: '发布内容带完整性签名，可验证未被篡改',
          enUS: 'Published content carries integrity signatures — verifiably unaltered',
        },
        {
          zhCN: '已发布 9 篇长文，持续更新中',
          enUS: '9 long-form articles published and counting',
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
        zhCN: '输入 SQL、Java 或领域脚本，一键生成正确的图；自动排好版后，仍可用手绘级编辑器自由精修。',
        enUS: 'Feed in SQL, Java, or domain scripts and generate correct diagrams in one click; after auto-layout, refine freely on a hand-editing canvas.',
      },
      capabilities: [
        {
          zhCN: '10 种图：ER（鸦脚 + 陈氏双表示法）、UML 类/时序/用例/活动、DFD、架构、流程、功能结构',
          enUS: "10 diagram types: ER (crow's foot + Chen notation), UML class/sequence/use-case/activity, DFD, architecture, flowchart, functional structure",
        },
        {
          zhCN: '生成结果稳定可靠——同样的输入永远得到同样的图，可放心用于文档与交付',
          enUS: 'Reliable, reproducible output — the same input always produces the same diagram, safe for docs and deliverables',
        },
        {
          zhCN: '一键自动排版：连线不交叉、图形不重叠，之后仍可自由拖拽调整',
          enUS: 'One-click auto layout: no crossing lines, no overlapping shapes — then adjust freely by hand',
        },
        {
          zhCN: '草稿自动保存在本机，不怕误关；登录后可云端同步；支持导出 SVG / PNG 图片',
          enUS: 'Drafts auto-save on your device; optional cloud sync after sign-in; export as SVG / PNG images',
        },
      ],
      techNotes: [
        { zhCN: '自 2025 年 6 月起持续更新', enUS: 'Continuously updated since June 2025' },
        {
          zhCN: '解析、排版与导出经过数百个真实用例验证',
          enUS: 'Parsing, layout, and export verified against hundreds of real-world cases',
        },
        {
          zhCN: '输入即时校验，问题当场提示，不把错误留到导出后',
          enUS: 'Instant input validation — issues are flagged on the spot, not after export',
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
          zhCN: '已上线 · 每日自动更新情报与简报',
          enUS: 'Live · intelligence and briefs update automatically every day',
        },
        {
          zhCN: 'AI 与人工内容明确分层，来源可信度透明标注',
          enUS: 'AI and human content clearly separated, source credibility labeled openly',
        },
        {
          zhCN: '正在公开上线中，欢迎体验',
          enUS: 'Rolling out publicly now — welcome to try it',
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
  {
    id: 'yanxi',
    name: '研析 YanXi',
    shortName: 'YanXi',
    tagline: {
      zhCN: '考研真题智能训练：把真题练成实力。',
      enUS: 'Smart training on real exam papers for postgraduate candidates.',
    },
    description: {
      zhCN: '以历年考研真题为核心资产的智能训练平台——真题题库、专项训练、随机组卷、错题复习与能力画像，配 AI 解析与人工审核的批改管线。建设中，尚未上线。',
      enUS: 'An intelligent training platform built on real past papers — a question bank, targeted drills, randomized mock assembly, wrong-question review, and ability profiling, with an AI-assisted, human-reviewed grading pipeline. In build; not yet launched.',
    },
    // 已上线（2026-10-02 正式公开，ADR-029 上线闸门执行完毕）
    status: 'live',
    url: productUrls.yanxi,
    category: 'product',
    since: '2026-09',
    icon: 'graduation-cap',
    story: {
      problem: {
        zhCN: '考研真题散落各处、版本质量参差；通用刷题工具不懂真题——没有原卷级题库、没有逐题批改，更没有基于错题的复习闭环。',
        enUS: 'Past exam papers are scattered and inconsistent; generic drill tools do not understand real exams — no paper-grade question bank, no per-question grading, and no wrong-answer review loop.',
      },
      solution: {
        zhCN: '以历年真题为核心资产的原卷级题库：自动采集与 OCR 入库、人工审核发布，配合专项训练、随机组卷、SM-2 错题复习与掌握度画像。',
        enUS: 'A paper-grade question bank built on real past exams: automated ingestion with OCR, human-reviewed publishing, targeted drills, randomized assembly, SM-2 wrong-question review, and mastery profiling.',
      },
      capabilities: [
        {
          zhCN: '原卷级真题库：自动采集 → OCR 公式保真 → 人工审核发布',
          enUS: 'Paper-grade question bank: automated ingestion → OCR with formula fidelity → human review',
        },
        {
          zhCN: '专项训练：考试 → 学科 → 章节 → 知识点逐层击破',
          enUS: 'Targeted drills: exam → subject → chapter → knowledge point, layer by layer',
        },
        {
          zhCN: '随机组卷 + 反记忆洗牌：防背题、防手熟',
          enUS: 'Randomized assembly with anti-memorization shuffling',
        },
        {
          zhCN: '错题闭环：自动建档、错因标注、SM-2 间隔复习',
          enUS: 'Wrong-question loop: auto-archiving, error tagging, SM-2 spaced review',
        },
      ],
      techNotes: [
        {
          zhCN: 'AI 解析与批改管线可插拔，内容发布全程人工把关',
          enUS: 'Pluggable AI explanation and grading pipeline; every release is human-reviewed',
        },
        {
          zhCN: '四端同步：网页、管理台、移动 App 与桌面端',
          enUS: 'Four clients in sync: web, admin console, mobile app, and desktop',
        },
        {
          zhCN: '真题按卷归档溯源，答案与来源双重校验',
          enUS: 'Papers archived with provenance; answers and sources dual-checked',
        },
      ],
    },
  },
  {
    id: 'open',
    name: 'DigitalScope Open',
    shortName: 'Open',
    tagline: {
      zhCN: '自研小项目的开源发布台：源码可读、哈希可验、下载即用。',
      enUS: 'Release hub for my own projects: readable source, verifiable hashes, instant downloads.',
    },
    description: {
      zhCN: '个人开源发布台——只发布作者本人编写的小工具与实验项目：双语介绍、源码在线浏览、多版本发行与安装包下载，每个文件附 sha256 校验值。项目内容持续上架中。',
      enUS: 'A personal release hub — only the author\u2019s own tools and experiments: bilingual write-ups, browsable source, versioned releases with downloadable packages, each file carrying its sha256. Projects are being added over time.',
    },
    // ADR-030 上线闸门：2026-10-04 部署完成（HTTPS/下载链/webhook 全链路验证通过）
    status: 'live',
    url: productUrls.open,
    category: 'hub',
    since: '2026-10',
    icon: 'package-open',
  },
])

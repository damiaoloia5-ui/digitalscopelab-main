import type { UpdateEntry } from '@/types'
import { productUrls } from '@/config/product-urls'

/**
 * Lab journal — newest first. Titles and summaries are localized; entries
 * reference services via serviceId; external urls only when real.
 */
export const updates: readonly UpdateEntry[] = Object.freeze([
  {
    id: 'u-2026-10-04-open-launch',
    date: '2026-10-04',
    type: 'release',
    title: {
      zhCN: '开源台 DigitalScope Open 上线',
      enUS: 'DigitalScope Open is live',
    },
    summary: {
      zhCN: 'open.digitalscopelab.com 正式上线：双语项目介绍、源码在线浏览、多版本安装包下载（每个文件附 sha256 校验）与下载计数；发布链由统一 Admin 驱动，项目内容将陆续上架。',
      enUS: 'open.digitalscopelab.com is live: bilingual project pages, browsable source, versioned package downloads (sha256 per file) and download counters; publishing is driven from the unified Admin, with projects landing over time.',
    },
    serviceId: 'open',
    url: productUrls.open,
  },
  {
    id: 'u-2026-10-03-open-kickoff',
    date: '2026-10-03',
    type: 'announcement',
    title: {
      zhCN: '开源台 DigitalScope Open 启动开发',
      enUS: 'DigitalScope Open development kicked off',
    },
    summary: {
      zhCN: '个人开源发布台立项：自研小工具与实验项目的介绍、源码浏览与多版本安装包下载（附 sha256 校验），域名定为 open.digitalscopelab.com，后台并入统一 Admin。',
      enUS: 'A personal release hub is underway: write-ups, browsable source, and versioned package downloads with sha256 checksums for my own tools and experiments. Domain set to open.digitalscopelab.com; management lands in the unified Admin.',
    },
    serviceId: 'open',
  },
  {
    id: 'u-2026-09-14-experience-refresh',
    date: '2026-09-14',
    type: 'release',
    title: {
      zhCN: '体验升级：图表编辑、后台登录与阅读体验',
      enUS: 'Experience refresh: diagram editing, admin sign-in, and reading comfort',
    },
    summary: {
      zhCN: '图表编辑器交互更可靠（点击选中、Chen 图切换自动适配）；管理后台改为手机号密码登录；博客双主题可读性整体提升；Diagram 产品页以多图种工作台呈现。',
      enUS: 'The diagram editor interacts more reliably (click-to-select, automatic fitting when switching to Chen notation); the admin console now signs in with phone and password; the blog reads clearly in both themes; the Diagram product page presents the full multi-diagram workbench.',
    },
  },
  {
    id: 'u-2026-09-04-devlog-007-chen-er',
    date: '2026-09-04',
    type: 'post',
    title: {
      zhCN: 'Devlog #07 · Chen ER 图支持',
      enUS: 'Devlog #07 · Chen ER diagram support',
    },
    summary: {
      zhCN: '陈氏表示法从解析到布局的完整支持：实体-属性-联系二部图布局与菱形中点回退策略的取舍实录。',
      enUS: 'Full Chen-notation support from parsing to layout: trade-offs behind the entity-relationship bipartite layout and diamond midpoint fallback.',
    },
    serviceId: 'diagram',
    url: `${productUrls.blog}/devlogs/devlog-007-chen-er-diagram`,
  },
  {
    id: 'u-2026-09-02-diagram-090',
    date: '2026-09-02',
    type: 'release',
    title: {
      zhCN: 'DigitalScope Diagram v0.9.0 发布',
      enUS: 'DigitalScope Diagram v0.9.0 released',
    },
    summary: {
      zhCN: 'Chen ER 编辑器重构完成，新增关系属性标注与导出选项；Diagram 进入公开测试阶段。',
      enUS: 'Chen ER editor refactor completed; relationship attribute annotation and export options added. Diagram is now in public beta.',
    },
    serviceId: 'diagram',
    version: 'v0.9.0',
  },
  {
    id: 'u-2026-08-25-devlog-006-dirty-rect',
    date: '2026-08-25',
    type: 'post',
    title: {
      zhCN: 'Devlog #06 · Canvas 性能优化：脏矩形重绘',
      enUS: 'Devlog #06 · Canvas performance: dirty-rectangle repainting',
    },
    summary: {
      zhCN: '编辑器画布渲染引入脏矩形重绘，大规模图形的连续编辑帧率显著改善——问题定位与量测过程全记录。',
      enUS: 'Dirty-rectangle repainting lands in the editor canvas, notably improving frame rates for continuous editing of large diagrams — full investigation and measurement notes.',
    },
    serviceId: 'diagram',
    url: `${productUrls.blog}/devlogs/devlog-006-dirty-rect`,
  },
  {
    id: 'u-2026-08-21-chen-refactor',
    date: '2026-08-21',
    type: 'milestone',
    title: {
      zhCN: 'Chen ER 编辑内核重构完成',
      enUS: 'Chen ER editor core refactor completed',
    },
    summary: {
      zhCN: '陈氏 ER 图编辑内核迁移到新画布引擎，属性、联系与弱实体全部支持。',
      enUS: 'The Chen-notation editor core moved to the new canvas engine — attributes, relationships, and weak entities all supported.',
    },
    serviceId: 'diagram',
  },
  {
    id: 'u-2026-08-09-er-modeling-post',
    date: '2026-08-09',
    type: 'post',
    title: {
      zhCN: '博客更新：ER 图建模实践',
      enUS: 'Blog: ER modeling in practice',
    },
    summary: {
      zhCN: '从关系型 Schema 到 Chen Notation 的建模思路整理。',
      enUS: 'A walkthrough of modeling ideas from relational schemas to Chen notation.',
    },
    serviceId: 'blog',
  },
  {
    id: 'u-2026-07-18-tools-roadmap',
    date: '2026-07-18',
    type: 'announcement',
    title: {
      zhCN: 'Tools 平台路线图确定',
      enUS: 'Tools platform roadmap finalized',
    },
    summary: {
      zhCN: '确定 SQL / JSON / 编码 / 开发者 / AI / 文本 / 网络 / 图片八大工具分组，平台开发启动。',
      enUS: 'Eight tool groups confirmed — SQL, JSON, encoding, developer, AI, text, network, and image. Platform development has started.',
    },
    serviceId: 'tools',
  },
  {
    id: 'u-2026-06-02-portal-kickoff',
    date: '2026-06-02',
    type: 'announcement',
    title: {
      zhCN: 'DigitalScopeLab 品牌门户立项',
      enUS: 'DigitalScopeLab portal kickoff',
    },
    summary: {
      zhCN: '确立主站 Brand + Discover + Connect 定位与子域名生态规划。',
      enUS: 'The portal positioning (Brand + Discover + Connect) and the subdomain ecosystem plan are established.',
    },
  },
])

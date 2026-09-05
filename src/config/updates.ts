import type { UpdateEntry } from '@/types'

/**
 * Lab journal — newest first. Titles and summaries are localized; entries
 * reference services via serviceId; external urls only when real.
 */
export const updates: readonly UpdateEntry[] = Object.freeze([
  {
    id: 'u-2026-09-02-diagram-090',
    date: '2026-09-02',
    type: 'release',
    title: {
      zhCN: 'DigitalScope Diagram v0.9.0 发布',
      enUS: 'DigitalScope Diagram v0.9.0 released',
    },
    summary: {
      zhCN: 'Chen ER 编辑器重构完成，新增关系属性标注与导出选项，正式进入测试版。',
      enUS: 'Chen ER editor refactor completed; relationship attribute annotation and export options added. Now in beta.',
    },
    serviceId: 'diagram',
    version: 'v0.9.0',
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
    id: 'u-2026-06-30-devprompt-alpha',
    date: '2026-06-30',
    type: 'release',
    title: {
      zhCN: 'DevPrompt 内部 Alpha',
      enUS: 'DevPrompt internal alpha',
    },
    summary: {
      zhCN: '开发者指令生成工具首个可试用版本，支持模板组合与变量注入。',
      enUS: 'First usable build of the prompt toolkit, with template composition and variable injection.',
    },
    serviceId: 'devprompt',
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

import type { UpdateEntry } from '@/types'

/**
 * Lab journal — newest first. Entries link to services via serviceId;
 * external urls only when the target really exists (PRODUCT_PLAN §4.4 / §6).
 */
export const updates: readonly UpdateEntry[] = Object.freeze([
  {
    id: 'u-2026-09-02-diagram-090',
    date: '2026-09-02',
    type: 'release',
    title: 'DigitalScope Diagram v0.9.0',
    summary: 'Chen ER 编辑器重构完成，新增关系属性标注与导出选项，正式进入 Beta。',
    serviceId: 'diagram',
    version: 'v0.9.0',
  },
  {
    id: 'u-2026-08-21-chen-refactor',
    date: '2026-08-21',
    type: 'milestone',
    title: 'Chen ER 编辑内核重构完成',
    summary: '陈氏 ER 图编辑内核迁移到新画布引擎，属性、联系与弱实体全部支持。',
    serviceId: 'diagram',
  },
  {
    id: 'u-2026-08-09-er-modeling-post',
    date: '2026-08-09',
    type: 'post',
    title: '博客更新：ER 图建模实践',
    summary: '从关系型 Schema 到 Chen Notation 的建模思路整理。',
    serviceId: 'blog',
  },
  {
    id: 'u-2026-07-18-tools-roadmap',
    date: '2026-07-18',
    type: 'announcement',
    title: 'Tools 平台路线图确定',
    summary:
      '确定 SQL / JSON / 编码 / 开发者 / AI / 文本 / 网络 / 图片八大工具分组，平台开发启动。',
    serviceId: 'tools',
  },
  {
    id: 'u-2026-06-30-devprompt-alpha',
    date: '2026-06-30',
    type: 'release',
    title: 'DevPrompt 内部 Alpha',
    summary: '开发者指令生成工具首个可试用版本，支持模板组合与变量注入。',
    serviceId: 'devprompt',
  },
  {
    id: 'u-2026-06-02-portal-kickoff',
    date: '2026-06-02',
    type: 'announcement',
    title: 'DigitalScopeLab 品牌门户立项',
    summary: '确立主站 Brand + Discover + Connect 定位与子域名生态规划。',
  },
])

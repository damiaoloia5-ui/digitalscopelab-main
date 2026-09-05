import type { ServiceItem } from '@/types'

/**
 * Service matrix configuration (PRODUCT_PLAN §6.3).
 * Hard constraints enforced by config.spec.ts:
 * - unique ids, valid enums, https whitelisted urls or no url at all
 * - no entry may fake a URL for a service that is not live yet
 */
export const services: readonly ServiceItem[] = Object.freeze([
  {
    id: 'diagram',
    name: 'DigitalScope Diagram',
    shortName: 'Diagram',
    tagline: 'Professional online diagramming platform.',
    description:
      '在线专业制图与软件工程图表平台，覆盖关系型数据库表结构风格 ER 图、Chen Notation 陈氏 ER 图、流程图、UML 与数据库 Schema 设计。',
    url: 'https://diagram.digitalscopelab.com',
    category: 'product',
    status: 'beta',
    version: 'v0.9.0',
    tags: ['ER Diagram', 'Chen ER', 'Flowchart', 'UML'],
    icon: 'workflow',
    featured: true,
    highlights: [
      '关系型数据库表结构风格 ER 图',
      'Chen Notation 陈氏 ER 图 —— 正式产品能力，而非实验功能',
      '流程图 / UML / 数据库 Schema 设计',
      '浏览器本地保存，导出 PNG / SVG / JSON',
    ],
    since: '2025-06',
    order: 1,
  },
  {
    id: 'devprompt',
    name: 'DevPrompt',
    tagline: 'AI-assisted prompt toolkit for developers.',
    description:
      '开发者指令生成与 AI 开发辅助工具：模板组合、变量注入与提示词管理，让 AI 协作流程化。',
    url: 'https://dev.digitalscopelab.com',
    category: 'product',
    status: 'development',
    tags: ['Prompt', 'AI', 'DevTools'],
    icon: 'terminal',
    featured: true,
    order: 2,
    since: '2026-03',
  },
  {
    id: 'tools',
    name: 'Tools Platform',
    tagline: 'A growing matrix of browser-based utilities.',
    description:
      '在线开发者工具矩阵：SQL、JSON、编码转换、网络、AI 等分组工具持续构建中，全部本地运行。',
    category: 'tool',
    status: 'development',
    tags: ['SQL', 'JSON', 'Encoding', 'Network'],
    icon: 'wrench',
    order: 3,
    since: '2026-08',
  },
  {
    id: 'blog',
    name: 'Blog',
    tagline: 'Technical writing from the lab.',
    description: '技术文章、项目记录、开发经验、教程与问题解决记录。',
    url: 'https://blog.digitalscopelab.com',
    category: 'service',
    status: 'online',
    icon: 'newspaper',
    order: 4,
  },
  {
    id: 'nav',
    name: 'Navigation',
    tagline: 'Personal launchpad for daily destinations.',
    description: '个人常用网站导航服务 —— 与主站品牌门户相互独立、各自演进。',
    url: 'https://nav.digitalscopelab.com',
    category: 'service',
    status: 'online',
    icon: 'compass',
    order: 5,
  },
  {
    id: 'docs',
    name: 'Docs',
    tagline: 'Documentation & knowledge base.',
    description: '项目文档与知识库（建设中）。',
    category: 'service',
    status: 'development',
    icon: 'book-open',
    order: 6,
  },
])

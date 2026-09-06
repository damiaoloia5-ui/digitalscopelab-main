import type { ServiceItem } from '@/types'

/**
 * Service matrix configuration (PRODUCT_PLAN §6.3).
 * User-facing copy is LocalizedText; names/tags stay English by design.
 * Hard constraints enforced by config.spec.ts:
 * - unique ids, valid enums, https whitelisted urls or no url at all
 * - no entry may fake a URL for a service that is not live yet
 */
export const services: readonly ServiceItem[] = Object.freeze([
  {
    id: 'diagram',
    name: 'DigitalScope Diagram',
    shortName: 'Diagram',
    tagline: {
      zhCN: '专业的在线制图平台。',
      enUS: 'Professional online diagramming platform.',
    },
    description: {
      zhCN: '在线专业制图与软件工程图表平台，覆盖关系型数据库表结构风格 ER 图、Chen Notation 陈氏 ER 图、流程图、UML 与数据库 Schema 设计。',
      enUS: 'An online platform for software engineering diagrams: relational-schema ER diagrams, Chen-notation ER diagrams, flowcharts, UML, and database schema design.',
    },
    url: 'https://diagram.digitalscopelab.com',
    category: 'product',
    status: 'beta',
    version: 'v0.9.0',
    tags: ['ER Diagram', 'Chen ER', 'Flowchart', 'UML'],
    icon: 'workflow',
    featured: true,
    highlights: [
      {
        zhCN: '关系型数据库表结构风格 ER 图',
        enUS: 'Relational database ER diagrams',
      },
      {
        zhCN: 'Chen Notation 陈氏 ER 图 —— 正式产品能力，而非实验功能',
        enUS: 'Chen-notation ER diagrams — a first-class product capability',
      },
      {
        zhCN: '流程图 / UML / 数据库 Schema 设计',
        enUS: 'Flowcharts / UML / database schema design',
      },
      {
        zhCN: '浏览器本地保存，导出 PNG / SVG / JSON',
        enUS: 'Browser-local storage; export to PNG / SVG / JSON',
      },
    ],
    since: '2025-06',
    order: 1,
  },
  {
    id: 'devprompt',
    name: 'DevPrompt',
    tagline: {
      zhCN: '面向开发者的 AI 提示词工具箱。',
      enUS: 'AI-assisted prompt toolkit for developers.',
    },
    description: {
      zhCN: '开发者指令生成与 AI 开发辅助工具：模板组合、变量注入与提示词管理，让 AI 协作流程化。',
      enUS: 'Prompt generation and AI development assistance: template composition, variable injection, and prompt management that make AI collaboration systematic.',
    },
    // 未正式部署：HIDDEN（未来域名 prompt.digitalscopelab.com，DOMAIN_PLAN）；
    // 不对公开用户暴露入口，正式上线时置 PUBLIC 并补真实 url
    category: 'product',
    status: 'development',
    tags: ['Prompt', 'AI', 'DevTools'],
    icon: 'terminal',
    featured: true,
    order: 2,
    since: '2026-03',
    visibility: 'HIDDEN',
  },
  {
    id: 'tools',
    name: 'Tools Platform',
    tagline: {
      zhCN: '持续扩充的浏览器端实用工具矩阵。',
      enUS: 'A growing matrix of browser-based utilities.',
    },
    description: {
      zhCN: '在线开发者工具矩阵：SQL、JSON、编码转换、网络、AI 等分组工具持续构建中，全部本地运行。',
      enUS: 'A matrix of online developer tools — SQL, JSON, encoding, network, and AI groups under continuous construction, all running locally.',
    },
    category: 'tool',
    status: 'development',
    tags: ['SQL', 'JSON', 'Encoding', 'Network'],
    icon: 'wrench',
    order: 3,
    since: '2026-08',
    visibility: 'HIDDEN',
  },
  {
    id: 'blog',
    name: 'Blog',
    tagline: {
      zhCN: '来自实验室的技术写作。',
      enUS: 'Technical writing from the lab.',
    },
    description: {
      zhCN: '技术文章、项目记录、开发经验、教程与问题解决记录。',
      enUS: 'Technical articles, project logs, engineering notes, tutorials, and problem-solving records.',
    },
    url: 'https://blog.digitalscopelab.com',
    category: 'service',
    status: 'online',
    icon: 'newspaper',
    order: 4,
  },
  {
    id: 'nav',
    name: 'Navigation',
    tagline: {
      zhCN: '个人常用网站导航。',
      enUS: 'Personal launchpad for daily destinations.',
    },
    description: {
      zhCN: '个人常用网站导航服务 —— 与主站品牌门户相互独立、各自演进。',
      enUS: 'A personal bookmark navigation service — independent from, and evolving separately of, the brand portal.',
    },
    url: 'https://nav.digitalscopelab.com',
    category: 'service',
    status: 'online',
    icon: 'compass',
    order: 5,
  },
  {
    id: 'docs',
    name: 'Docs',
    tagline: {
      zhCN: '文档与知识库。',
      enUS: 'Documentation & knowledge base.',
    },
    description: {
      zhCN: '项目文档与知识库（建设中）。',
      enUS: 'Project documentation and knowledge base (under construction).',
    },
    category: 'service',
    status: 'development',
    icon: 'book-open',
    order: 6,
    visibility: 'HIDDEN',
  },
])

import type { JourneyTrack } from '@/types'

/**
 * Builder Story 数据（Phase 6.2.1 Content Foundation；首页 S4）。
 *
 * 纪律：只用真实事实——四条线索的每句话与每个计数都可追溯到仓库既有事实
 * （ADR 目录、测试基线、里程碑报告）。计数变化时同步更新本文件
 * （journey.spec.ts 校验结构完整性，事实核对依赖评审）。
 */
export const journey: readonly JourneyTrack[] = Object.freeze([
  {
    id: 'architecture',
    title: {
      zhCN: '架构建设',
      enUS: 'Architecture',
    },
    description: {
      zhCN: '从单体平台演进出五仓独立生态：总站、博客、制图、统一后台与统一 API 各自独立部署、独立演进，跨仓只走契约——每一步重大决策都有 ADR 记录。',
      enUS: 'Evolving from a monolithic platform into a five-repo ecosystem: portal, blog, diagramming, unified admin, and unified API — each deployed and evolved independently, connected only by contracts, with every major decision captured in an ADR.',
    },
    facts: [
      { value: '5', label: { zhCN: '独立产品仓', enUS: 'independent product repos' } },
      { value: '27', label: { zhCN: '篇架构决策记录（ADR）', enUS: 'architecture decision records' } },
      { value: '1+1', label: { zhCN: '统一 Admin · 统一 API', enUS: 'unified admin · unified API' } },
    ],
    icon: 'boxes',
  },
  {
    id: 'ai',
    title: {
      zhCN: 'AI 工程',
      enUS: 'AI Engineering',
    },
    description: {
      zhCN: '以工程纪律使用 AI：Intelligence 的四步富化管道带 Token 预算与调用审计；无凭据时诚实降级，绝不伪造 AI 输出。',
      enUS: 'Using AI with engineering discipline: the Intelligence enrichment pipeline runs on token budgets with per-call auditing; without credentials it degrades honestly and never fakes AI output.',
    },
    facts: [
      { value: '4', label: { zhCN: '步富化：分类·实体·摘要·影响', enUS: 'enrichment stages: classify·entities·summary·impact' } },
      { value: '∞→0', label: { zhCN: '伪造输出为零（诚实降级）', enUS: 'faked outputs: zero (honest degradation)' } },
      { value: '100%', label: { zhCN: 'AI 调用带审计记录', enUS: 'AI calls audit-logged' } },
    ],
    icon: 'sparkles',
  },
  {
    id: 'devtools',
    title: {
      zhCN: '开发者工具',
      enUS: 'Developer Tools',
    },
    description: {
      zhCN: 'Diagram 的十图种确定性解析引擎是生态的工程核心：SQL→ER、Java→UML、脚本→流程/时序，避障正交路由与自动布局全部自研并有几何断言测试守护。',
      enUS: 'The deterministic ten-diagram parsing engine behind Diagram is the engineering core of the ecosystem: SQL→ER, Java→UML, scripts→flow/sequence — with homegrown obstacle-aware routing and auto-layout guarded by geometric assertion tests.',
    },
    facts: [
      { value: '10', label: { zhCN: '种专业图', enUS: 'professional diagram types' } },
      { value: '221', label: { zhCN: '项领域测试', enUS: 'domain tests' } },
      { value: '0', label: { zhCN: 'AI 依赖（同输入同输出）', enUS: 'AI dependencies (same input, same output)' } },
    ],
    icon: 'terminal',
  },
  {
    id: 'openbuild',
    title: {
      zhCN: '开放构建',
      enUS: 'Building in the Open',
    },
    description: {
      zhCN: '以反虚构纪律长期运营：未上线的产品不上假链接、不出假数据；方法论公开（如情报平台的 DSTI 评分框架）；质量基线全生态 797 项测试。',
      enUS: 'Operated on an anti-fabrication discipline: no fake links or data for products that are not live; methodology published openly (e.g. the DSTI scoring framework); 797 tests green across the ecosystem.',
    },
    facts: [
      { value: '797', label: { zhCN: '项生态测试基线', enUS: 'ecosystem test baseline' } },
      { value: '100%', label: { zhCN: '公开页面诚实空态', enUS: 'honest empty states on public pages' } },
      { value: '6', label: { zhCN: '份生态治理文档（架构/域名/部署等）', enUS: 'ecosystem governance documents' } },
    ],
    icon: 'git-branch',
  },
])

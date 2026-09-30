/**
 * Domain types — single source of truth for the whole app (ARCHITECTURE §5).
 */

export type ThemeMode = 'light' | 'dark' | 'system'

export type ServiceStatus = 'online' | 'beta' | 'development' | 'maintenance' | 'offline'

export type ServiceCategory = 'product' | 'tool' | 'service' | 'project'

/** 公开可见性（Ecosystem v1 / Phase 8C）：仅 PUBLIC 进入公开列表/导航/SEO；
 * 未上线产品必须 HIDDEN（后台保留，上线时切换）；INTERNAL 为内部记录。 */
export type ProductVisibility = 'PUBLIC' | 'HIDDEN' | 'INTERNAL'

export type UpdateType = 'release' | 'milestone' | 'post' | 'announcement'

export type ToolGroupId =
  'sql' | 'json' | 'encoding' | 'developer' | 'ai' | 'text' | 'network' | 'image'

/** User-facing bilingual text — pick via locales.pick(text, locale). */
export interface LocalizedText {
  zhCN: string
  enUS: string
}

export interface ServiceLinks {
  docs?: string
  repo?: string
  changelog?: string
}

/**
 * ServiceItem（Phase 6.2.5 起为 CMS schema 镜像）：仅用于 providers/cms.ts
 * 解析 Admin Main CMS bundle.services —— Admin 侧 schema 仍含 services 表。
 * 公开站已不再消费该模型：产品生态口径统一走 ecosystem 配置
 * （config/ecosystem.ts），config/services.ts 快照已删除。
 */
export interface ServiceItem {
  /** kebab-case, unique across the site */
  id: string
  /** brand name — intentionally NOT localized */
  name: string
  shortName?: string
  /** one-liner for cards */
  tagline: LocalizedText
  /** longer description for detail views */
  description: LocalizedText
  /** primary entry (external subdomain). Absent until the service is live — never fake it. */
  url?: string
  category: ServiceCategory
  status: ServiceStatus
  version?: string
  /** technical tags — industry terms, kept as-is in both languages */
  tags?: string[]
  /** lucide icon key resolved by utils/icons.ts */
  icon?: string
  links?: ServiceLinks
  featured?: boolean
  highlights?: LocalizedText[]
  /** 'YYYY-MM' */
  since?: string
  /** sort weight within the same tier */
  order?: number
  visibility?: ProductVisibility
}

export interface ToolGroup {
  id: ToolGroupId
  label: LocalizedText
  description: LocalizedText
}

export interface ToolItem {
  id: string
  /** tool names are product-style names — kept as-is in both languages */
  name: string
  group: ToolGroupId
  status: ServiceStatus
  /** absent until the tool is live */
  url?: string
  tagline: LocalizedText
  visibility?: ProductVisibility
}

export interface UpdateEntry {
  id: string
  /** 'YYYY-MM-DD' */
  date: string
  type: UpdateType
  title: LocalizedText
  summary: LocalizedText
  /** references ecosystem entry id */
  serviceId?: string
  version?: string
  /** external reference (blog post, release page) — only when real */
  url?: string
}

/** Target shape of the future Status API (v0.3) — kept stable from V0.1. */
export interface ServiceStatusInfo {
  serviceId: string
  status: ServiceStatus
  since?: string
  detail?: string
}

/* ---------------- Phase 6.2.1 Content Foundation ---------------- */

/** 生态条目状态：诚实反映研发成熟度（未上线 ≠ live） */
export type EcosystemStatus = 'live' | 'beta' | 'alpha' | 'planned'

/** 生态条目品类（比 ServiceCategory 更贴近叙事层） */
export type EcosystemCategory = 'portal' | 'product' | 'publication' | 'intelligence' | 'tools'

/**
 * Product Story（首页 S3 / 产品页复用）：问题 → 解决方案 → 核心能力 → 技术注脚。
 * 全部字段必须可被既有事实支撑（反虚构纪律）。
 */
export interface ProductStory {
  /** 用户面临的真实问题（一句） */
  problem: LocalizedText
  /** 本产品如何解决（一句） */
  solution: LocalizedText
  /** 核心能力 3-4 条 */
  capabilities: LocalizedText[]
  /** 技术注脚 2-3 条（真实计数/栈，作为可信信号） */
  techNotes: LocalizedText[]
}

/** Ecosystem Overview 条目（首页 S2 五产品一图流的数据源） */
export interface EcosystemEntry {
  /** kebab-case 唯一，与生态事实对应：main/blog/diagram/intelligence/tools */
  id: 'main' | 'blog' | 'diagram' | 'intelligence' | 'tools'
  /** 品牌名（不本地化） */
  name: string
  shortName: string
  /** 一句话定位 */
  tagline: LocalizedText
  /** 一段话描述 */
  description: LocalizedText
  status: EcosystemStatus
  /** 入口（未上线一律 null——禁止假链接；域名为 DOMAIN_PLAN 登记值） */
  url: string | null
  /**
   * 站内入口（同源相对路径）。仅总站使用：生态区对 main 渲染指向
   * 本站产品矩阵的站内导航（非自引用外链，不违背 MAIN-SELF-CTA-01 的
   * 入口计数语义）；其余成员一律用 url 外链。
   */
  internalPath?: string
  category: EcosystemCategory
  /** 'YYYY-MM' 首次建设时间 */
  since: string
  /** Featured 产品（首页 S3 Story）必填 story */
  story?: ProductStory
  /**
   * 规划方向（Phase 6.2.4）：无 story 的未上线成员（如 tools）在产品目录页
   * 展示的已登记方向——是计划而非既有能力，措辞必须可被规划文档支撑。
   */
  roadmap?: LocalizedText[]
  /** lucide icon key */
  icon?: string
}

/** Builder Story 建设线索（首页 S4；只登记真实事实） */
export interface JourneyFact {
  /** 计数/短值（如 '27'、'五仓'）——不本地化数字，标签本地化 */
  value: string
  label: LocalizedText
}

export interface JourneyTrack {
  id: 'architecture' | 'ai' | 'devtools' | 'openbuild'
  title: LocalizedText
  description: LocalizedText
  /** 真实计数（社会证明；与各仓事实同步维护） */
  facts: JourneyFact[]
  icon?: string
}

declare module 'vue-router' {
  interface RouteMeta {
    title?: LocalizedText
    description?: LocalizedText
  }
}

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
  /** references ServiceItem.id when the update belongs to a service */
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

declare module 'vue-router' {
  interface RouteMeta {
    title?: LocalizedText
    description?: LocalizedText
  }
}

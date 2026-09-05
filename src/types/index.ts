/**
 * Domain types — single source of truth for the whole app (ARCHITECTURE §5).
 */

export type ThemeMode = 'light' | 'dark' | 'system'

export type ServiceStatus = 'online' | 'beta' | 'development' | 'maintenance' | 'offline'

export type ServiceCategory = 'product' | 'tool' | 'service' | 'project'

export type UpdateType = 'release' | 'milestone' | 'post' | 'announcement'

export type ToolGroupId =
  'sql' | 'json' | 'encoding' | 'developer' | 'ai' | 'text' | 'network' | 'image'

export interface ServiceLinks {
  docs?: string
  repo?: string
  changelog?: string
}

export interface ServiceItem {
  /** kebab-case, unique across the site */
  id: string
  name: string
  shortName?: string
  /** one-liner for cards (brand layer tone) */
  tagline: string
  /** longer description for detail views (content layer, Chinese-first) */
  description: string
  /** primary entry (external subdomain). Absent until the service is live — never fake it. */
  url?: string
  category: ServiceCategory
  status: ServiceStatus
  version?: string
  tags?: string[]
  /** lucide icon key resolved by utils/icons.ts */
  icon?: string
  links?: ServiceLinks
  featured?: boolean
  highlights?: string[]
  /** 'YYYY-MM' */
  since?: string
  /** sort weight within the same tier */
  order?: number
}

export interface ToolGroup {
  id: ToolGroupId
  label: string
  description: string
}

export interface ToolItem {
  id: string
  name: string
  group: ToolGroupId
  status: ServiceStatus
  /** absent until the tool is live */
  url?: string
  tagline: string
}

export interface UpdateEntry {
  id: string
  /** 'YYYY-MM-DD' */
  date: string
  type: UpdateType
  title: string
  summary: string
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
    title?: string
    description?: string
  }
}

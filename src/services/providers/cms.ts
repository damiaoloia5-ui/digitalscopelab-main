import type {
  ServiceCategory,
  ServiceItem,
  ServiceLinks,
  ServiceStatus,
  ToolGroup,
  ToolGroupId,
  ToolItem,
  UpdateEntry,
  UpdateType,
} from '@/types'

/**
 * CMS provider（Ecosystem v1 / Phase 4，ADR-22）：
 * 构建期从 DigitalScope Admin 的 Main CMS 拉取已发布内容快照
 * （GET /api/v1/cms/main/published，X-CMS-Token 鉴权）。
 *
 * - 仅在构建期执行（vite-ssg）：保持「纯静态零运行时请求」原则；
 * - 拉取失败/为空时抛错由 provider.ts 捕获并回退本地 config —— 保证
 *   CMS 短暂不可用时站点仍可构建、已发布静态版本继续在线；
 * - 快照已在服务端通过全部内容不变式（URL 白名单/枚举/双语非空/featured）。
 */

interface CmsLocalizedText {
  zhCN: string
  enUS: string
}

interface CmsService {
  id: string
  visibility?: string
  name: string
  shortName: string | null
  tagline: CmsLocalizedText
  description: CmsLocalizedText
  url: string | null
  category: string
  status: string
  version: string | null
  tags: string[] | null
  icon: string | null
  links: ServiceLinks | null
  since: string | null
  featured: boolean
  highlights: CmsLocalizedText[] | null
  order: number
}

interface CmsTool {
  id: string
  groupId: string
  name: string
  status: string
  visibility?: string
  tagline: CmsLocalizedText
  order: number
}

interface CmsBundle {
  services: CmsService[]
  toolGroups: Array<{
    id: string
    label: CmsLocalizedText
    description: CmsLocalizedText
    order: number
  }>
  tools: CmsTool[]
  updates: Array<{
    id: string
    date: string
    type: string
    title: CmsLocalizedText
    summary: CmsLocalizedText
    serviceId: string | null
    version: string | null
    url: string | null
  }>
  publishedAt: string
}

export interface CmsContent {
  services: ServiceItem[]
  toolGroups: ToolGroup[]
  tools: ToolItem[]
  updates: UpdateEntry[]
  publishedAt: string
}

function toService(entry: CmsService): ServiceItem {
  return {
    id: entry.id,
    name: entry.name,
    ...(entry.shortName !== null ? { shortName: entry.shortName } : {}),
    tagline: entry.tagline,
    description: entry.description,
    ...(entry.url !== null ? { url: entry.url } : {}),
    category: entry.category as ServiceCategory,
    status: entry.status as ServiceStatus,
    ...(entry.version !== null ? { version: entry.version } : {}),
    ...(entry.tags !== null ? { tags: entry.tags } : {}),
    ...(entry.icon !== null ? { icon: entry.icon } : {}),
    ...(entry.links !== null ? { links: entry.links } : {}),
    featured: entry.featured,
    ...(entry.highlights !== null ? { highlights: entry.highlights } : {}),
    ...(entry.since !== null ? { since: entry.since } : {}),
    ...(entry.visibility !== undefined ? { visibility: entry.visibility as ServiceItem['visibility'] } : {}),
    order: entry.order,
  }
}

export async function loadCmsContent(): Promise<CmsContent> {
  const baseUrl = process.env.MAIN_CMS_API
  const token = process.env.MAIN_CMS_TOKEN
  if (baseUrl === undefined || baseUrl.length === 0) {
    throw new Error('MAIN_CMS_API 未配置')
  }
  if (token === undefined || token.length === 0) {
    throw new Error('MAIN_CMS_TOKEN 未配置')
  }

  const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/v1/cms/main/published`, {
    headers: { 'X-CMS-Token': token },
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) {
    throw new Error(`CMS 快照请求失败：HTTP ${response.status}`)
  }
  const payload = (await response.json()) as { data?: { bundle?: CmsBundle }; error?: unknown }
  const bundle = payload.data?.bundle
  if (bundle === undefined || bundle.services.length === 0) {
    throw new Error('CMS 快照为空（尚未发布内容）')
  }

  return {
    services: bundle.services.map(toService),
    toolGroups: bundle.toolGroups.map((group) => ({
      id: group.id as ToolGroupId,
      label: group.label,
      description: group.description,
    })),
    tools: bundle.tools.map((tool) => ({
      id: tool.id,
      name: tool.name,
      group: tool.groupId as ToolGroupId,
      status: tool.status as ServiceStatus,
      tagline: tool.tagline,
      ...(tool.visibility !== undefined ? { visibility: tool.visibility as ToolItem['visibility'] } : {}),
    })),
    updates: bundle.updates.map((update) => ({
      id: update.id,
      date: update.date,
      type: update.type as UpdateType,
      title: update.title,
      summary: update.summary,
      ...(update.serviceId !== null ? { serviceId: update.serviceId } : {}),
      ...(update.version !== null ? { version: update.version } : {}),
      ...(update.url !== null ? { url: update.url } : {}),
    })),
    publishedAt: bundle.publishedAt,
  }
}

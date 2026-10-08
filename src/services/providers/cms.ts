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
import { toLocalEcoUrl } from '@/config/eco-local'

/** 当前页面 hostname（SSR/构建期无 window → 空串=不重写） */
function currentHostname(): string {
  return typeof window !== 'undefined' ? window.location.hostname : ''
}

/**
 * CMS provider（Ecosystem v1 / Phase 4，ADR-22）：
 * 构建期从 DigitalScope Admin 的 Main CMS 拉取已发布内容快照
 * （GET /api/v1/cms/main/published，X-CMS-Token 鉴权）。
 *
 * - 仅在构建期执行（vite-ssg）：公开内容不在浏览器运行时请求 CMS；
 * - 拉取失败时抛错并中止构建；空的公开产品清单是合法状态。
 *   构建失败时已发布静态版本继续在线；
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

/* ---------------- SEC-HARDEN-02：构建期 CMS origin 边界 ---------------- */

/**
 * 允许的 CMS origin（来源：部署契约文档，非猜测）：
 * - 生产：https://api.digitalscopelab.com（默认端口 443；PRODUCTION_DEPLOYMENT_RUNBOOK §10）
 * - 本地/构建机：http 回环 + 固定 3000 端口（.env.example 与 STAGING_DOMAIN_ARCHITECTURE_AUDIT
 *   的既定契约——staging 构建机同样以 127.0.0.1:3000 拉取，故不以 NODE_ENV 门控回环）。
 * 边界语义：结构化 URL 解析（new URL）做诊断 + origin 与冻结常量集合**全等匹配**；
 * 请求 URL 只从命中的常量构造（env 值本身永不进入 fetch 参数），
 * 先校验后取 token，任何不合规配置在发起任何网络请求之前抛错 → 中止构建。
 */
const CMS_ALLOWED_ORIGINS = [
  'https://api.digitalscopelab.com',
  'http://127.0.0.1:3000',
  'http://localhost:3000',
] as const

export function resolveCmsEndpoint(rawUrl: string): (typeof CMS_ALLOWED_ORIGINS)[number] {
  let url: URL
  try {
    url = new URL(rawUrl)
  } catch {
    throw new Error('MAIN_CMS_API 不是合法 URL')
  }
  if (url.username !== '' || url.password !== '') {
    throw new Error('MAIN_CMS_API 不允许携带 userinfo')
  }
  // 全等匹配（origin 含 scheme/host/port 规范化形式）：无前缀/后缀/包含匹配绕过面
  const canonical = CMS_ALLOWED_ORIGINS.find((origin) => origin === url.origin)
  if (canonical === undefined) {
    throw new Error(
      `MAIN_CMS_API origin 不在允许清单（${url.origin}）；允许：${CMS_ALLOWED_ORIGINS.join('、')}`,
    )
  }
  return canonical
}

function toService(entry: CmsService): ServiceItem {
  return {
    id: entry.id,
    name: entry.name,
    ...(entry.shortName !== null ? { shortName: entry.shortName } : {}),
    tagline: entry.tagline,
    description: entry.description,
    ...(entry.url !== null ? { url: toLocalEcoUrl(entry.url, currentHostname()) } : {}),
    category: entry.category as ServiceCategory,
    status: entry.status as ServiceStatus,
    ...(entry.version !== null ? { version: entry.version } : {}),
    ...(entry.tags !== null ? { tags: entry.tags } : {}),
    ...(entry.icon !== null ? { icon: entry.icon } : {}),
    ...(entry.links !== null ? { links: entry.links } : {}),
    featured: entry.featured,
    ...(entry.highlights !== null ? { highlights: entry.highlights } : {}),
    ...(entry.since !== null ? { since: entry.since } : {}),
    ...(entry.visibility !== undefined
      ? { visibility: entry.visibility as ServiceItem['visibility'] }
      : {}),
    order: entry.order,
  }
}

export async function loadCmsContent(): Promise<CmsContent> {
  const baseUrl = process.env.MAIN_CMS_API
  if (baseUrl === undefined || baseUrl.length === 0) {
    throw new Error('MAIN_CMS_API 未配置')
  }
  // SEC-HARDEN-02：先校验 origin（返回冻结常量），后取 token / 构造请求；
  // 不合规 URL 在任何网络请求发起之前抛错 → 中止构建。
  const canonicalOrigin = resolveCmsEndpoint(baseUrl)
  const token = process.env.MAIN_CMS_TOKEN
  if (token === undefined || token.length === 0) {
    throw new Error('MAIN_CMS_TOKEN 未配置')
  }

  // 请求 URL 为编译期字面量（按已校验 origin 选定）——env 值本身永不进入 fetch 参数
  let requestUrl: string
  if (canonicalOrigin === 'https://api.digitalscopelab.com') {
    requestUrl = 'https://api.digitalscopelab.com/api/v1/cms/main/published'
  } else if (canonicalOrigin === 'http://127.0.0.1:3000') {
    requestUrl = 'http://127.0.0.1:3000/api/v1/cms/main/published'
  } else {
    requestUrl = 'http://localhost:3000/api/v1/cms/main/published'
  }
  const response = await fetch(requestUrl, {
    headers: { 'X-CMS-Token': token },
    signal: AbortSignal.timeout(15_000),
    // redirect:'error'：CMS 快照端点为直连 API，任何 30x（含跨 origin）一律视为失败
    // → 中止构建，杜绝允许 host 经重定向把 token 带往其他 origin。
    redirect: 'error',
  })
  if (!response.ok) {
    throw new Error(`CMS 快照请求失败：HTTP ${response.status}`)
  }
  const payload = (await response.json()) as { data?: { bundle?: CmsBundle }; error?: unknown }
  const bundle = payload.data?.bundle
  if (bundle === undefined) {
    throw new Error('CMS 快照为空（尚未发布内容）')
  }
  // Empty published arrays are legitimate. Invalid enums must fail the build,
  // never silently turn an unavailable product into a working public link.
  const statuses = new Set(['online', 'beta', 'development', 'maintenance', 'offline'])
  const visibility = new Set(['PUBLIC', 'HIDDEN', 'INTERNAL'])
  const localized = (value: CmsLocalizedText) =>
    value &&
    typeof value.zhCN === 'string' &&
    value.zhCN.trim() &&
    typeof value.enUS === 'string' &&
    value.enUS.trim()
  if (
    !Array.isArray(bundle.services) ||
    !Array.isArray(bundle.tools) ||
    !Array.isArray(bundle.toolGroups) ||
    !Array.isArray(bundle.updates) ||
    !Number.isFinite(Date.parse(bundle.publishedAt))
  ) {
    throw new Error('CMS 快照结构无效')
  }
  const ids = new Set<string>()
  for (const service of bundle.services) {
    if (
      typeof service.id !== 'string' ||
      ids.has(service.id) ||
      !service.id ||
      typeof service.name !== 'string' ||
      !service.name.trim() ||
      !statuses.has(service.status) ||
      !['product', 'tool', 'service', 'project'].includes(service.category) ||
      !localized(service.tagline) ||
      !localized(service.description) ||
      (service.visibility !== undefined && !visibility.has(service.visibility)) ||
      !Number.isFinite(service.order)
    )
      throw new Error('CMS 产品契约无效')
    ids.add(service.id)
    if (service.url !== null) {
      const url = new URL(service.url)
      if (
        url.protocol !== 'https:' ||
        url.username ||
        url.password ||
        (url.hostname !== 'digitalscopelab.com' && !url.hostname.endsWith('.digitalscopelab.com'))
      )
        throw new Error('CMS 产品链接无效')
    }
  }
  for (const tool of bundle.tools) {
    if (
      !statuses.has(tool.status) ||
      !localized(tool.tagline) ||
      (tool.visibility !== undefined && !visibility.has(tool.visibility))
    )
      throw new Error('CMS 工具契约无效')
  }

  return {
    services: bundle.services.map(toService),
    toolGroups: [...bundle.toolGroups]
      .sort((a, b) => a.order - b.order)
      .map((group) => ({
        id: group.id as ToolGroupId,
        label: group.label,
        description: group.description,
      })),
    tools: [...bundle.tools]
      .sort((a, b) => a.order - b.order)
      .map((tool) => ({
        id: tool.id,
        name: tool.name,
        group: tool.groupId as ToolGroupId,
        status: tool.status as ServiceStatus,
        tagline: tool.tagline,
        ...(tool.visibility !== undefined
          ? { visibility: tool.visibility as ToolItem['visibility'] }
          : {}),
      })),
    updates: bundle.updates.map((update) => ({
      id: update.id,
      date: update.date,
      type: update.type as UpdateType,
      title: update.title,
      summary: update.summary,
      ...(update.serviceId !== null ? { serviceId: update.serviceId } : {}),
      ...(update.version !== null ? { version: update.version } : {}),
      ...(update.url !== null ? { url: toLocalEcoUrl(update.url, currentHostname()) } : {}),
    })),
    publishedAt: bundle.publishedAt,
  }
}

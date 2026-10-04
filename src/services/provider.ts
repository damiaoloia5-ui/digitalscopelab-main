import { toolGroups, tools } from '@/config/tools'
import { updates } from '@/config/updates'
import type { ToolGroup, ToolItem, UpdateEntry } from '@/types'

/** Phase 8C：公开端只暴露 PUBLIC 产品（HIDDEN/INTERNAL 仅存在于后台/数据层） */
function isPublic(item: { visibility?: string }): boolean {
  return (item.visibility ?? 'PUBLIC') === 'PUBLIC'
}
import { loadCmsContent, type CmsContent } from '@/services/providers/cms'

/**
 * Data-source boundary layer (ARCHITECTURE §3；Ecosystem v1 / Phase 4，ADR-22).
 *
 * Every API here is async BY DESIGN from day one — that is the config → API
 * migration seam. Callers must never import config files directly.
 *
 * 数据源（MAIN_CONTENT_SOURCE）：
 * - "local"（默认）：本地 config 快照 —— 开发默认与内容备份；
 * - "cms"：构建期拉取 DigitalScope Admin 的 Main CMS 已发布快照。
 *   CMS 不可用/为空时回退 local config（告警），保证静态站始终可构建、
 *   已发布版本持续在线 —— 不允许 CMS 故障阻断发布链。
 */

let cmsContent: CmsContent | null = null
let cmsLoadAttempted = false

async function resolveCmsContent(): Promise<CmsContent | null> {
  // DEV-BLANK 修复：浏览器（dev 模式）无 `process` 全局——此前直接访问
  // process.env.MAIN_CONTENT_SOURCE 抛 ReferenceError，async setup 无兜底拒绝，
  // Suspense 永久停在空 fallback（首页/产品页全空白）。构建产物不受影响
  // （esbuild 将 process.env.X 静态替换为 {}.X）；CMS 拉取本就仅限构建期
  // Node 上下文，客户端一律走本地内容源。
  if (typeof window !== 'undefined') return null
  if (process.env.MAIN_CONTENT_SOURCE !== 'cms') return null
  cmsLoadAttempted = true
  try {
    cmsContent ??= await loadCmsContent()
  } catch (error) {
    // 回退本地 config：CMS 短暂不可用不能阻断构建（ADR-22 Phase 4）。
    // 本模块仅在 SSG 构建期执行（Node 上下文），console 是构建日志通道。
    // eslint-disable-next-line no-console
    console.warn(
      `[cms-provider] 回退本地内容源：${error instanceof Error ? error.message : String(error)}`,
    )
  }
  return cmsContent
}

export async function getTools(): Promise<readonly ToolItem[]> {
  const cms = await resolveCmsContent()
  const list = cms?.tools ?? tools
  return Object.freeze(list.filter(isPublic))
}

export async function getToolGroups(): Promise<readonly ToolGroup[]> {
  const cms = await resolveCmsContent()
  return cms?.toolGroups ?? toolGroups
}

/**
 * Tools 路线图数据（Phase 6.2.4）：不做 PUBLIC 过滤——公开的是「已登记的
 * 计划」（规划中工具 + 分组方向），不是可用入口；页面必须以规划态呈现。
 */
export async function getToolRoadmap(): Promise<{
  groups: readonly ToolGroup[]
  tools: readonly ToolItem[]
}> {
  const cms = await resolveCmsContent()
  return Object.freeze({
    groups: cms?.toolGroups ?? toolGroups,
    tools: Object.freeze([...(cms?.tools ?? tools)]),
  })
}

export async function getUpdates(): Promise<readonly UpdateEntry[]> {
  const cms = await resolveCmsContent()
  if (cms === null) return updates
  // 纵深防御：服务端快照已过滤 HIDDEN 服务的动态；此处按同规则二次过滤，
  // 保证未来任何一端疏漏都不会把未公开产品的更新渲染到公开时间线。
  const publicServiceIds = new Set(
    cms.services.filter(isPublic).map((service) => service.id),
  )
  return Object.freeze(
    cms.updates.filter(
      (update) => update.serviceId === undefined || publicServiceIds.has(update.serviceId),
    ),
  )
}

/** 诊断：当前构建实际使用的内容源（供构建日志与测试断言） */
export function activeContentSource(): 'local' | 'cms' | 'cms-fallback-local' {
  if (process.env.MAIN_CONTENT_SOURCE !== 'cms') return 'local'
  if (cmsContent !== null || !cmsLoadAttempted) return 'cms'
  return 'cms-fallback-local'
}

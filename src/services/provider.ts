import { hasInjectionContext, inject, type InjectionKey } from 'vue'
import { ecosystem } from '@/config/ecosystem'
import { toolGroups, tools } from '@/config/tools'
import { updates } from '@/config/updates'
import type { EcosystemEntry, ServiceItem, ToolGroup, ToolItem, UpdateEntry } from '@/types'
import type { CmsContent } from '@/services/providers/cms'

export interface PublicContent {
  source: 'local' | 'cms'
  revision: string
  ecosystem: readonly EcosystemEntry[]
  tools: readonly ToolItem[]
  toolGroups: readonly ToolGroup[]
  updates: readonly UpdateEntry[]
}
export const PUBLIC_CONTENT_KEY: InjectionKey<PublicContent> = Symbol('public-content')
const isPublic = (item: { visibility?: string }) => (item.visibility ?? 'PUBLIC') === 'PUBLIC'

function toEcosystem(service: ServiceItem): EcosystemEntry {
  const presentation = ecosystem.find((entry) => entry.id === service.id)
  const status =
    service.status === 'maintenance' || service.status === 'offline'
      ? service.status
      : service.status === 'beta'
        ? 'beta'
        : service.status === 'development'
          ? presentation?.status === 'planned'
            ? 'planned'
            : 'alpha'
          : presentation?.status === 'beta'
            ? 'beta'
            : 'live'
  return {
    id: service.id,
    name: service.name,
    shortName: service.shortName ?? service.name,
    tagline: service.tagline,
    description: service.description,
    status,
    url: status === 'live' || status === 'beta' ? (service.url ?? null) : null,
    since: service.since ?? '',
    featured: service.featured ?? false,
    category: presentation?.category ?? (service.category === 'tool' ? 'tools' : 'product'),
    ...(presentation?.group ? { group: presentation.group } : {}),
    ...(presentation?.story ? { story: presentation.story } : {}),
    ...(presentation?.roadmap ? { roadmap: presentation.roadmap } : {}),
    ...(presentation?.icon ? { icon: presentation.icon } : {}),
  }
}

export function publicCmsContent(cms: CmsContent): PublicContent {
  const services = cms.services
    .filter(isPublic)
    .filter((item) => item.id !== 'main')
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  const publicIds = new Set(services.map((item) => item.id))
  return {
    source: 'cms',
    revision: cms.publishedAt,
    ecosystem: Object.freeze(services.map(toEcosystem)),
    tools: Object.freeze(cms.tools.filter(isPublic)),
    toolGroups: Object.freeze(cms.toolGroups),
    updates: Object.freeze(
      cms.updates.filter((item) => item.serviceId === undefined || publicIds.has(item.serviceId)),
    ),
  }
}

const localContent: PublicContent = {
  source: 'local',
  revision: 'local',
  ecosystem,
  tools: Object.freeze(tools.filter(isPublic)),
  toolGroups,
  updates,
}
let buildContent: Promise<PublicContent> | undefined
/** Build-wide promise: every SSG route uses the same immutable published revision. */
export async function loadBuildContent(): Promise<PublicContent> {
  if (typeof window !== 'undefined') return localContent
  buildContent ??= (async () => {
    if (!['local', 'cms'].includes(process.env.MAIN_CONTENT_SOURCE || 'local'))
      throw new Error('MAIN_CONTENT_SOURCE 无效')
    const content =
      process.env.MAIN_CONTENT_SOURCE === 'cms'
        ? publicCmsContent(await (await import('./providers/cms')).loadCmsContent())
        : localContent
    const { createHash } = await import('node:crypto')
    return {
      ...content,
      revision: createHash('sha256').update(JSON.stringify(content)).digest('hex'),
    }
  })()
  return buildContent
}
export function usePublicContent(): PublicContent {
  return hasInjectionContext() ? inject(PUBLIC_CONTENT_KEY, localContent) : localContent
}
export function useEcosystem(): readonly EcosystemEntry[] {
  return usePublicContent().ecosystem
}
async function contentForCaller(): Promise<PublicContent> {
  return hasInjectionContext() ? usePublicContent() : loadBuildContent()
}
export async function getTools(): Promise<readonly ToolItem[]> {
  return (await contentForCaller()).tools
}
export async function getToolGroups(): Promise<readonly ToolGroup[]> {
  return (await contentForCaller()).toolGroups
}
export async function getToolRoadmap(): Promise<{
  groups: readonly ToolGroup[]
  tools: readonly ToolItem[]
}> {
  const content = await contentForCaller()
  return { groups: content.toolGroups, tools: content.tools }
}
export async function getUpdates(): Promise<readonly UpdateEntry[]> {
  return (await contentForCaller()).updates
}
export function activeContentSource(): 'local' | 'cms' {
  return usePublicContent().source
}

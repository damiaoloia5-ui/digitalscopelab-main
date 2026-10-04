import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { ServiceItem, UpdateEntry } from '@/types'

const loadCmsContentMock = vi.fn()

vi.mock('@/services/providers/cms', () => ({
  loadCmsContent: () => loadCmsContentMock(),
}))

const L = { zhCN: '示例', enUS: 'sample' }

function service(id: string, visibility?: ServiceItem['visibility']): ServiceItem {
  return {
    id,
    name: id,
    tagline: L,
    description: L,
    category: 'product',
    status: 'online',
    ...(visibility === undefined ? {} : { visibility }),
    featured: false,
    order: 1,
  }
}

function update(id: string, serviceId?: string): UpdateEntry {
  return {
    id,
    date: '2026-10-04',
    type: 'release',
    title: L,
    summary: L,
    ...(serviceId === undefined ? {} : { serviceId }),
  }
}

/** provider 模块持有 CMS 内容缓存——每个用例取全新模块实例 */
async function freshGetUpdates(): Promise<() => Promise<readonly UpdateEntry[]>> {
  vi.resetModules()
  const mod = await import('./provider')
  return mod.getUpdates
}

describe('provider CMS updates visibility filter', () => {
  beforeEach(() => {
    // provider 的浏览器守卫：happy-dom 下有 window，须还原为 Node 视角才走 CMS 分支
    vi.stubGlobal('window', undefined)
    process.env.MAIN_CONTENT_SOURCE = 'cms'
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    delete process.env.MAIN_CONTENT_SOURCE
    vi.clearAllMocks()
  })

  it('drops CMS updates whose service is not PUBLIC, keeps null-service ecosystem updates', async () => {
    loadCmsContentMock.mockResolvedValue({
      services: [service('diagram', 'PUBLIC'), service('ghost', 'HIDDEN')],
      toolGroups: [],
      tools: [],
      updates: [update('u-public', 'diagram'), update('u-hidden', 'ghost'), update('u-ecosystem')],
      publishedAt: '2026-10-04T00:00:00.000Z',
    })

    const list = await (await freshGetUpdates())()

    expect(list.map((entry) => entry.id)).toEqual(['u-public', 'u-ecosystem'])
    expect(Object.isFrozen(list)).toBe(true)
  })

  it('treats services without visibility field as PUBLIC (backward-compatible bundles)', async () => {
    loadCmsContentMock.mockResolvedValue({
      services: [service('legacy')],
      toolGroups: [],
      tools: [],
      updates: [update('u-legacy', 'legacy')],
      publishedAt: '2026-10-04T00:00:00.000Z',
    })

    const list = await (await freshGetUpdates())()

    expect(list.map((entry) => entry.id)).toEqual(['u-legacy'])
  })
})

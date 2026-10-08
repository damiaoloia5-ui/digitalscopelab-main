import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { PUBLIC_CONTENT_KEY, publicCmsContent, useEcosystem, getUpdates } from './provider'
import type { CmsContent } from './providers/cms'
import type { ServiceItem } from '@/types'

const text = { zhCN: '已发布改名', enUS: 'Published rename' }
const service: ServiceItem = {
  id: 'diagram',
  name: 'CMS Diagram',
  tagline: text,
  description: text,
  status: 'online',
  category: 'product',
  featured: true,
  url: 'https://diagram.digitalscopelab.com',
  order: 2,
}
const content = (services: ServiceItem[]): CmsContent => ({
  services,
  tools: [],
  toolGroups: [],
  updates: [],
  publishedAt: '2026-10-07T00:00:00Z',
})
describe('public CMS snapshot', () => {
  it('uses CMS business fields and preserves code-owned story metadata', () => {
    const entry = publicCmsContent(content([service])).ecosystem[0]!
    expect(entry.name).toBe('CMS Diagram')
    expect(entry.description).toEqual(text)
    expect(entry.story?.capabilities.length).toBeGreaterThan(0)
  })
  it.each(['maintenance', 'offline', 'development'] as const)(
    'disables entry links for %s',
    (status) => {
      const entry = publicCmsContent(content([{ ...service, status }])).ecosystem[0]!
      expect(entry.url).toBeNull()
      expect(entry.status).not.toBe('live')
    },
  )
  it('keeps empty publications empty and removes hidden products, tools and related updates', () => {
    expect(publicCmsContent(content([])).ecosystem).toEqual([])
    const cms = content([{ ...service, visibility: 'HIDDEN' }])
    cms.updates = [
      {
        id: 'x',
        date: '2026-10-07',
        type: 'release',
        serviceId: 'diagram',
        title: text,
        summary: text,
      },
    ]
    cms.tools = [
      {
        id: 'private',
        name: 'private',
        visibility: 'INTERNAL',
        status: 'development',
        group: 'json',
        tagline: text,
      },
    ]
    const snapshot = publicCmsContent(cms)
    expect(snapshot.ecosystem).toEqual([])
    expect(snapshot.tools).toEqual([])
    expect(snapshot.updates).toEqual([])
    expect(JSON.stringify(snapshot)).not.toContain('private')
  })
  it('supports new IDs, CMS ordering and featured flag', () => {
    const snapshot = publicCmsContent(
      content([
        { ...service, featured: false },
        { ...service, id: 'new-product', order: 1 },
      ]),
    )
    expect(snapshot.ecosystem.map((entry) => entry.id)).toEqual(['new-product', 'diagram'])
    expect(snapshot.ecosystem[1]?.featured).toBe(false)
  })
  it('uses each app injected snapshot including on component remount, without global leakage', async () => {
    const view = defineComponent({
      setup() {
        const entries = useEcosystem()
        void getUpdates()
        return () => h('div', entries.map((entry) => entry.name).join(','))
      },
    })
    const snapshot = JSON.parse(JSON.stringify(publicCmsContent(content([service]))))
    const options = { global: { provide: { [PUBLIC_CONTENT_KEY as symbol]: snapshot } } }
    const first = mount(view, options)
    expect(first.text()).toBe('CMS Diagram')
    first.unmount()
    expect(mount(view, options).text()).toBe('CMS Diagram')
    expect(
      mount(view, {
        global: { provide: { [PUBLIC_CONTENT_KEY as symbol]: publicCmsContent(content([])) } },
      }).text(),
    ).toBe('')
  })
})

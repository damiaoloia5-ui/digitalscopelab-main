import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, h, Suspense } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import ToolsContent from './ToolsContent.vue'
import { PUBLIC_CONTENT_KEY, publicCmsContent } from '@/services/provider'

describe('public tools page', () => {
  it.each(['/tools', '/en/tools'])('renders individual published statuses on %s', async (path) => {
    const text = { zhCN: '工具说明', enUS: 'Tool description' }
    const snapshot = publicCmsContent({
      services: [],
      updates: [],
      publishedAt: '2026-10-08T00:00:00Z',
      toolGroups: [{ id: 'json', label: text, description: text }],
      tools: [
        { id: 'live', name: 'Live fixture', group: 'json', status: 'online', tagline: text },
        { id: 'work', name: 'Work fixture', group: 'json', status: 'development', tagline: text },
        {
          id: 'hidden',
          name: 'Hidden fixture',
          group: 'json',
          status: 'online',
          tagline: text,
          visibility: 'HIDDEN',
        },
      ],
    })
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path, component: ToolsContent }],
    })
    await router.push(path)
    await router.isReady()
    const host = defineComponent({
      setup: () => () => h(Suspense, null, { default: () => h(ToolsContent) }),
    })
    const wrapper = mount(host, {
      global: { plugins: [router], provide: { [PUBLIC_CONTENT_KEY as symbol]: snapshot } },
    })
    await flushPromises()
    expect(wrapper.findAll('.tools-page__tool')).toHaveLength(2)
    expect(wrapper.find('[data-status="live"]').exists()).toBe(true)
    expect(wrapper.find('[data-status="alpha"]').exists()).toBe(true)
    expect(wrapper.text()).not.toContain('Hidden fixture')
    expect(wrapper.text()).not.toMatch(/十余个|A dozen|全部处于规划|all planned/)
    wrapper.unmount()
  })
})

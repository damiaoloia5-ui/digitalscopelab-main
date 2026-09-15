import { defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import { useEcosystemSummary } from './useEcosystemSummary'
import { ecosystem } from '@/config/ecosystem'

/** Phase 6.2.5：全站生态状态统计唯一口径（Hero 与产品目录共用） */

const Probe = defineComponent({
  setup() {
    const { counts, line } = useEcosystemSummary()
    return {
      line,
      countsText: [...counts.value.entries()].map(([k, v]) => `${k}=${v}`).join(','),
    }
  },
  template: '<div><p class="line">{{ line }}</p><p class="counts">{{ countsText }}</p></div>',
})

async function mountAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  })
  await router.push(path)
  await router.isReady()
  return mount(Probe, { global: { plugins: [router] } })
}

describe('useEcosystemSummary', () => {
  it('counts match the ecosystem config exactly（唯一口径）', async () => {
    const wrapper = await mountAt('/')
    const expected = new Map<string, number>()
    for (const entry of ecosystem) {
      expected.set(entry.status, (expected.get(entry.status) ?? 0) + 1)
    }
    const actual = Object.fromEntries(
      wrapper
        .find('.counts')
        .text()
        .split(',')
        .map((pair) => {
          const [key, value] = pair.split('=') as [string, string]
          return [key, Number(value)] as [string, number]
        }),
    )
    expect(actual).toEqual(Object.fromEntries(expected))
    expect(ecosystem).toHaveLength(5)
  })

  it('renders the zh summary line（5 个成员 · 四态计数）', async () => {
    const wrapper = await mountAt('/')
    expect(wrapper.find('.line').text()).toBe('5 个成员 · 1 已上线 · 2 测试版 · 1 内测版 · 1 规划中')
  })

  it('renders the en summary line', async () => {
    const wrapper = await mountAt('/en')
    expect(wrapper.find('.line').text()).toBe('5 members · 1 Live · 2 Beta · 1 Alpha · 1 Planned')
  })
})

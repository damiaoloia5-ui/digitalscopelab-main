import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import StatusBadge from './StatusBadge.vue'
import type { ServiceStatus } from '@/types'

const STATUSES: readonly ServiceStatus[] = [
  'online',
  'beta',
  'development',
  'maintenance',
  'offline',
]

// Labels are locale-driven; the locale derives from the current route path.
async function mountAt(path: string, status: ServiceStatus) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  })
  await router.push(path)
  return mount(StatusBadge, {
    props: { status },
    global: { plugins: [router] },
  })
}

describe('StatusBadge', () => {
  it.each(STATUSES)('renders the Chinese label on Chinese routes for "%s"', async (status) => {
    const wrapper = await mountAt('/', status)
    expect(wrapper.text()).not.toMatch(/[A-Za-z]{3,}/)
  })

  it.each(STATUSES)('renders the English label on /en routes for "%s"', async (status) => {
    const wrapper = await mountAt('/en', status)
    expect(wrapper.text()).toMatch(/[A-Za-z]{3,}/)
  })

  it('renders the agreed bilingual status pair for online', async () => {
    expect((await mountAt('/', 'online')).text()).toContain('正常运行')
    expect((await mountAt('/en', 'online')).text()).toContain('Operational')
  })

  it('exposes the status via data-status for theming', async () => {
    const wrapper = await mountAt('/', 'beta')
    expect(wrapper.attributes('data-status')).toBe('beta')
  })

  it('marks the status with a dot that is hidden from assistive tech', async () => {
    const wrapper = await mountAt('/', 'online')
    const dot = wrapper.find('.status-badge__dot')
    expect(dot.attributes('aria-hidden')).toBe('true')
    // status is conveyed by text, not color alone
    expect(wrapper.text()).toContain('正常运行')
  })
})

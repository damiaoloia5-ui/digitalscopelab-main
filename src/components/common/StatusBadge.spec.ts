import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import StatusBadge from './StatusBadge.vue'
import { STATUS_META } from '@/services/status'
import type { ServiceStatus } from '@/types'

describe('StatusBadge', () => {
  const STATUSES: readonly ServiceStatus[] = [
    'online',
    'beta',
    'development',
    'maintenance',
    'offline',
  ]

  it.each(STATUSES)('renders the unified label for status "%s"', (status) => {
    const wrapper = mount(StatusBadge, { props: { status } })
    expect(wrapper.text()).toContain(STATUS_META[status].label)
  })

  it('exposes the status via data-status for theming', () => {
    const wrapper = mount(StatusBadge, { props: { status: 'beta' } })
    expect(wrapper.attributes('data-status')).toBe('beta')
  })

  it('marks the status with a dot that is hidden from assistive tech', () => {
    const wrapper = mount(StatusBadge, { props: { status: 'online' } })
    const dot = wrapper.find('.status-badge__dot')
    expect(dot.attributes('aria-hidden')).toBe('true')
    // status is conveyed by text, not color alone
    expect(wrapper.text()).toContain('Operational')
  })
})

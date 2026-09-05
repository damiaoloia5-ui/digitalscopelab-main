import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'

import ThemeToggle from './ThemeToggle.vue'
import { useTheme } from '@/composables/useTheme'

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear()
    useTheme().setMode('light')
  })

  it('exposes the current theme mode via an accessible label', () => {
    const wrapper = mount(ThemeToggle)
    expect(wrapper.attributes('aria-label')).toBe('Theme: Light')
  })

  it('cycles the mode on click and updates the label', async () => {
    const wrapper = mount(ThemeToggle)
    await wrapper.trigger('click')
    expect(useTheme().mode.value).toBe('dark')
    expect(wrapper.attributes('aria-label')).toBe('Theme: Dark')
  })
})

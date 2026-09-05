import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import ThemeToggle from './ThemeToggle.vue'
import { useTheme } from '@/composables/useTheme'

function mountToggle() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  })
  void router.push('/')
  return mount(ThemeToggle, { global: { plugins: [router] } })
}

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear()
    useTheme().setMode('light')
  })

  it('exposes the current theme mode via an accessible label', () => {
    const wrapper = mountToggle()
    expect(wrapper.attributes('aria-label')).toBe('主题: 浅色')
  })

  it('cycles the mode on click and updates the label', async () => {
    const wrapper = mountToggle()
    await wrapper.trigger('click')
    expect(useTheme().mode.value).toBe('dark')
    expect(wrapper.attributes('aria-label')).toBe('主题: 深色')
  })
})

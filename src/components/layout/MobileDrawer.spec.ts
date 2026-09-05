import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import MobileDrawer from './MobileDrawer.vue'
import { navLinks } from '@/config/site'

// The drawer teleports to <body>, so assertions target the document directly.
function mountDrawer(props: { open: boolean }) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  })
  return mount(MobileDrawer, { props, global: { plugins: [router] } })
}

function getNav(): HTMLElement {
  const nav = document.querySelector<HTMLElement>('#mobile-nav')
  if (!nav) throw new Error('drawer not rendered')
  return nav
}

afterEach(() => {
  document.body.innerHTML = ''
  document.body.style.overflow = ''
})

describe('MobileDrawer', () => {
  it('renders nothing when closed', () => {
    mountDrawer({ open: false })
    expect(document.querySelector('#mobile-nav')).toBeNull()
  })

  it('renders all primary navigation links when open', async () => {
    mountDrawer({ open: true })
    await nextTick()
    const labels = [...document.querySelectorAll('.mobile-drawer__list a')].map((a) =>
      a.textContent?.trim(),
    )
    expect(labels).toEqual(navLinks.map((l) => l.label))
  })

  it('emits close on Escape keydown', async () => {
    const wrapper = mountDrawer({ open: true })
    await nextTick()
    getNav().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    expect(wrapper.emitted('close')).toHaveLength(1)
  })

  it('locks body scroll while open and releases it on close', async () => {
    const wrapper = mountDrawer({ open: true })
    expect(document.body.style.overflow).toBe('hidden')
    await wrapper.setProps({ open: false })
    expect(document.body.style.overflow).toBe('')
  })
})

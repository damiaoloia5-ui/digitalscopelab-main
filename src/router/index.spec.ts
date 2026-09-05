import { describe, expect, it } from 'vitest'

import { routes } from './index'

describe('router (bilingual trees)', () => {
  it('defines the Chinese tree: 5 pages + /404 + catch-all', () => {
    const zhPaths = routes
      .filter((r) => r.name !== 'not-found' && !String(r.name).endsWith('-en'))
      .map((r) => r.path)
    expect(zhPaths).toEqual(['/', '/products', '/tools', '/updates', '/about', '/404'])
    expect(routes.at(-1)?.name).toBe('not-found')
  })

  it('defines the English tree: /en mirror of every page', () => {
    const enPaths = routes.filter((r) => String(r.name).endsWith('-en')).map((r) => r.path)
    expect(enPaths).toEqual(['/en', '/en/products', '/en/tools', '/en/updates', '/en/about'])
  })

  it('lazy-loads every non-first-screen view in both trees', () => {
    for (const route of routes) {
      if (route.name === 'home' || route.name === 'home-en') {
        expect(typeof route.component).toBe('object')
      } else {
        expect(typeof route.component).toBe('function')
      }
    }
  })

  it('carries localized title meta for every route', () => {
    for (const route of routes) {
      const title = route.meta?.title
      expect(title).toBeDefined()
      expect(typeof title?.zhCN).toBe('string')
      expect(typeof title?.enUS).toBe('string')
    }
  })
})

import { describe, expect, it } from 'vitest'

import { routes } from './index'

describe('router', () => {
  it('defines exactly the 5 planned routes, the 404 page and the catch-all', () => {
    expect(routes.filter((r) => r.name !== 'not-found').map((r) => r.path)).toEqual([
      '/',
      '/products',
      '/tools',
      '/updates',
      '/about',
      '/404',
    ])
    expect(routes.at(-1)?.name).toBe('not-found')
  })

  it('lazy-loads every non-first-screen view', () => {
    for (const route of routes) {
      if (route.name === 'home') {
        expect(typeof route.component).toBe('object')
      } else {
        expect(typeof route.component).toBe('function')
      }
    }
  })

  it('carries a title meta for every route', () => {
    for (const route of routes) {
      expect(typeof route.meta?.title).toBe('string')
    }
  })
})

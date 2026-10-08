// @vitest-environment node
import { afterEach, expect, it, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
  vi.doUnmock('./providers/cms')
})
it('does not silently select local for a mistyped content source', async () => {
  vi.stubEnv('MAIN_CONTENT_SOURCE', 'cmss')
  await expect((await import('./provider')).loadBuildContent()).rejects.toThrow(
    'MAIN_CONTENT_SOURCE',
  )
})
it('rejects the build on CMS failure and pins a successful bundle once for all routes', async () => {
  vi.stubEnv('MAIN_CONTENT_SOURCE', 'cms')
  vi.doMock('./providers/cms', () => ({
    loadCmsContent: async () => {
      throw new Error('CMS unavailable')
    },
  }))
  await expect((await import('./provider')).loadBuildContent()).rejects.toThrow('CMS unavailable')
  vi.resetModules()
  const load = vi.fn(async () => ({
    services: [],
    tools: [],
    toolGroups: [],
    updates: [],
    publishedAt: '2026-10-08T00:00:00Z',
  }))
  vi.doMock('./providers/cms', () => ({ loadCmsContent: load }))
  const provider = await import('./provider')
  const first = await provider.loadBuildContent()
  expect(first.source).toBe('cms')
  expect(first.ecosystem).toEqual([])
  expect(first.revision).toMatch(/^[a-f0-9]{64}$/)
  expect(await provider.loadBuildContent()).toBe(first)
  expect(load).toHaveBeenCalledTimes(1)
})

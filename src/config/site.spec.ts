import { describe, expect, it } from 'vitest'

import { siteConfig } from './site'

describe('siteConfig', () => {
  it('has a non-empty brand name', () => {
    expect(siteConfig.name.trim().length).toBeGreaterThan(0)
  })

  it('has a non-empty slogan', () => {
    expect(siteConfig.slogan.trim().length).toBeGreaterThan(0)
  })

  it('has a non-empty description for the SEO meta tag', () => {
    expect(siteConfig.description.trim().length).toBeGreaterThan(0)
  })

  it('uses an https canonical site url', () => {
    expect(siteConfig.url.startsWith('https://')).toBe(true)
  })
})

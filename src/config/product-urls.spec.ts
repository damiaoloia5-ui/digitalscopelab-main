import { describe, expect, it } from 'vitest'

import { PRODUCTION_PRODUCT_URLS, resolveProductUrls } from './product-urls'

/** Phase 6.8（D-3）：产品入口 URL 环境驱动契约——staging 只换 env，不改代码 */

describe('resolveProductUrls', () => {
  it('空 env → 生产缺省（与 DOMAIN_PLAN 登记值一致）', () => {
    expect(resolveProductUrls({})).toEqual(PRODUCTION_PRODUCT_URLS)
    expect(resolveProductUrls({ VITE_BLOG_URL: '   ', VITE_DIAGRAM_URL: undefined })).toEqual(
      PRODUCTION_PRODUCT_URLS,
    )
  })

  it('staging env → 全部产品入口切换 staging 域；尾斜杠被规范化', () => {
    const staging = resolveProductUrls({
      VITE_SITE_URL: 'https://test.digitalscopelab.com/',
      VITE_BLOG_URL: 'https://blog.test.digitalscopelab.com//',
      VITE_DIAGRAM_URL: 'https://diagram.test.digitalscopelab.com',
    })
    expect(staging.main).toBe('https://test.digitalscopelab.com')
    expect(staging.blog).toBe('https://blog.test.digitalscopelab.com')
    expect(staging.diagram).toBe('https://diagram.test.digitalscopelab.com')
  })

  it('部分覆盖：未配置的产品保持生产缺省（按需逐产品切换）', () => {
    const partial = resolveProductUrls({
      VITE_BLOG_URL: 'https://blog.test.digitalscopelab.com',
    })
    expect(partial.blog).toBe('https://blog.test.digitalscopelab.com')
    expect(partial.main).toBe(PRODUCTION_PRODUCT_URLS.main)
    expect(partial.diagram).toBe(PRODUCTION_PRODUCT_URLS.diagram)
  })

  it('ecosystem 数据源使用同一解析结果（import.meta.env 注入即生效）', async () => {
    const { ecosystem } = await import('./ecosystem')
    const blog = ecosystem.find((entry) => entry.id === 'blog')
    const diagram = ecosystem.find((entry) => entry.id === 'diagram')
    expect(blog?.url).toBe(PRODUCTION_PRODUCT_URLS.blog)
    expect(diagram?.url).toBe(PRODUCTION_PRODUCT_URLS.diagram)
  })
})

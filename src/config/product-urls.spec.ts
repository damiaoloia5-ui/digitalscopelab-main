import { describe, expect, it } from 'vitest'

import { PRODUCTION_PRODUCT_URLS, resolveProductUrls } from './product-urls'

/** Phase 6.8（D-3）：产品入口 URL 环境驱动契约——staging 只换 env，不改代码。
 * Round-2 起 resolveProductUrls 增加页面 hostname 维度：生产页面保持生产值，
 * localhost 页面自动映射本地评审端口（详见 eco-local.spec.ts）。 */

/** jsdom 的 window.location.hostname 是 localhost——生产分支用显式生产域名断言 */
const PROD_HOST = 'digitalscopelab.com'

describe('resolveProductUrls', () => {
  it('空 env + 生产页面 → 生产缺省（与 DOMAIN_PLAN 登记值一致）', () => {
    expect(resolveProductUrls({}, PROD_HOST)).toEqual(PRODUCTION_PRODUCT_URLS)
    expect(
      resolveProductUrls(
        { VITE_BLOG_URL: '   ', VITE_DIAGRAM_URL: undefined },
        PROD_HOST,
      ),
    ).toEqual(PRODUCTION_PRODUCT_URLS)
  })

  it('staging env → 全部产品入口切换 staging 域；尾斜杠被规范化', () => {
    const staging = resolveProductUrls(
      {
        VITE_SITE_URL: 'https://test.digitalscopelab.com/',
        VITE_BLOG_URL: 'https://blog.test.digitalscopelab.com//',
        VITE_DIAGRAM_URL: 'https://diagram.test.digitalscopelab.com',
      },
      PROD_HOST,
    )
    expect(staging.main).toBe('https://test.digitalscopelab.com')
    expect(staging.blog).toBe('https://blog.test.digitalscopelab.com')
    expect(staging.diagram).toBe('https://diagram.test.digitalscopelab.com')
  })

  it('部分覆盖：未配置的产品保持生产缺省（按需逐产品切换）', () => {
    const partial = resolveProductUrls(
      {
        VITE_BLOG_URL: 'https://blog.test.digitalscopelab.com',
      },
      PROD_HOST,
    )
    expect(partial.blog).toBe('https://blog.test.digitalscopelab.com')
    expect(partial.main).toBe(PRODUCTION_PRODUCT_URLS.main)
    expect(partial.diagram).toBe(PRODUCTION_PRODUCT_URLS.diagram)
  })

  it('localhost 页面：生产缺省自动映射本地评审端口（本地评审互链可达）', () => {
    const local = resolveProductUrls({}, 'localhost')
    expect(local.main).toBe(`http://localhost:3500`)
    expect(local.blog).toBe(`http://localhost:3400`)
    expect(local.diagram).toBe(`http://localhost:3600`)
  })

  it('ecosystem 数据源使用同一解析结果（生产页面=生产登记值）', async () => {
    const { resolveProductUrls: resolve } = await import('./product-urls')
    const prod = resolve({}, PROD_HOST)
    expect(prod).toEqual(PRODUCTION_PRODUCT_URLS)
  })
})

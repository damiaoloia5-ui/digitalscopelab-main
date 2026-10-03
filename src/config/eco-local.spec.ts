import { describe, expect, it } from 'vitest'

import { isLocalHostname, toLocalEcoUrl, LOCAL_ECO_PORTS } from './eco-local'

describe('eco-local（本地评审生态 URL 重写）', () => {
  it('localhost 页面：生态生产域名映射到本地评审端口', () => {
    expect(toLocalEcoUrl('https://blog.digitalscopelab.com', 'localhost')).toBe(
      `http://localhost:${LOCAL_ECO_PORTS.blog}`,
    )
    expect(toLocalEcoUrl('https://digitalscopelab.com', '127.0.0.1')).toBe(
      `http://localhost:${LOCAL_ECO_PORTS.main}`,
    )
    expect(toLocalEcoUrl('https://tools.digitalscopelab.com', 'localhost')).toBe(
      `http://localhost:${LOCAL_ECO_PORTS.tools}`,
    )
    // 研析本地实例 = staging 栈 Nginx 单入口（:80）
    expect(toLocalEcoUrl('https://yanxi.digitalscopelab.com', 'localhost')).toBe(
      `http://localhost:${LOCAL_ECO_PORTS.yanxi}`,
    )
  })

  it('diagram 域名按路径分流：/editor/* → 3601，其余 → 3600（保留路径）', () => {
    expect(
      toLocalEcoUrl('https://diagram.digitalscopelab.com/editor/diagram/flowchart', 'localhost'),
    ).toBe(`http://localhost:${LOCAL_ECO_PORTS.diagramEditor}/editor/diagram/flowchart`)
    expect(toLocalEcoUrl('https://diagram.digitalscopelab.com/#modules', 'localhost')).toBe(
      `http://localhost:${LOCAL_ECO_PORTS.diagramLanding}/#modules`,
    )
  })

  it('非 localhost 页面（生产/预览域名）：URL 原样返回', () => {
    const url = 'https://blog.digitalscopelab.com/devlogs/x'
    expect(toLocalEcoUrl(url, 'digitalscopelab.com')).toBe(url)
    expect(toLocalEcoUrl(url, 'staging.example.com')).toBe(url)
  })

  it('非生态域名与非法 URL 原样返回；query/hash 保留', () => {
    expect(toLocalEcoUrl('https://example.com/x', 'localhost')).toBe('https://example.com/x')
    expect(toLocalEcoUrl('not-a-url', 'localhost')).toBe('not-a-url')
    expect(toLocalEcoUrl('https://blog.digitalscopelab.com/p/1?utm=a#z', 'localhost')).toBe(
      `http://localhost:${LOCAL_ECO_PORTS.blog}/p/1?utm=a#z`,
    )
  })

  it('isLocalHostname 识别 localhost 族', () => {
    expect(isLocalHostname('localhost')).toBe(true)
    expect(isLocalHostname('127.0.0.1')).toBe(true)
    expect(isLocalHostname('[::1]')).toBe(true)
    expect(isLocalHostname('digitalscopelab.com')).toBe(false)
  })
})

describe('resolveProductUrls 本地化（product-urls 集成）', () => {
  it('localhost 下缺省回退生产域名被映射到本地端口', async () => {
    const { resolveProductUrls } = await import('./product-urls')
    const urls = resolveProductUrls({}, 'localhost')
    expect(urls.blog).toBe(`http://localhost:${LOCAL_ECO_PORTS.blog}`)
    expect(urls.diagram).toBe(`http://localhost:${LOCAL_ECO_PORTS.diagramLanding}`)
  })

  it('生产页面保持生产域名（显式注入亦不受 localhost 干扰的映射规则仍以页面 hostname 为准）', async () => {
    const { resolveProductUrls } = await import('./product-urls')
    const urls = resolveProductUrls({}, 'digitalscopelab.com')
    expect(urls.blog).toBe('https://blog.digitalscopelab.com')
  })
})

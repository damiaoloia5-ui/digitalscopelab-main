import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { loadCmsContent, resolveCmsEndpoint } from './cms'

/**
 * SEC-HARDEN-02：构建期 CMS origin 边界回归。
 * 契约：MAIN_CMS_API 仅允许 https://api.digitalscopelab.com（443 默认端口）
 * 与 http 回环 :3000；不合规配置在任何网络请求发起前抛错（fetch 0 次、token 不出境）。
 */

const PROD = 'https://api.digitalscopelab.com'

describe('resolveCmsEndpoint', () => {
  it('允许生产 origin（默认 443 端口）', () => {
    expect(resolveCmsEndpoint(PROD)).toBe(PROD)
  })

  it('允许本机回环 origin（固定 :3000）', () => {
    expect(resolveCmsEndpoint('http://127.0.0.1:3000')).toBe('http://127.0.0.1:3000')
    expect(resolveCmsEndpoint('http://localhost:3000')).toBe('http://localhost:3000')
  })

  it('拒绝任意外部 host（evil.example.com）', () => {
    expect(() => resolveCmsEndpoint('https://evil.example.com')).toThrow('不在允许清单')
  })

  it('拒绝子域伪装（api.digitalscopelab.com.evil.com / evil-api 前缀）', () => {
    expect(() => resolveCmsEndpoint('https://api.digitalscopelab.com.evil.com')).toThrow()
    expect(() => resolveCmsEndpoint('https://evil-api.digitalscopelab.com')).toThrow()
  })

  it('拒绝 userinfo（https://user@...）', () => {
    expect(() => resolveCmsEndpoint(`https://user@${'api.digitalscopelab.com'}`)).toThrow(
      'userinfo',
    )
    expect(() =>
      resolveCmsEndpoint('https://api.digitalscopelab.com:443@sneaky.example.com'),
    ).toThrow()
  })

  it('拒绝 http 形式的生产 host（明文降级）', () => {
    expect(() => resolveCmsEndpoint('http://api.digitalscopelab.com')).toThrow('不在允许清单')
  })

  it('拒绝非 http(s) scheme（file/data/javascript/ws）', () => {
    for (const url of [
      'file:///etc/passwd',
      'data:text/html,x',
      'javascript:alert(1)',
      'ws://x/y',
    ]) {
      expect(() => resolveCmsEndpoint(url), url).toThrow()
    }
  })

  it('拒绝任意端口（生产显式端口 / 回环非 3000）', () => {
    expect(() => resolveCmsEndpoint('https://api.digitalscopelab.com:8443')).toThrow()
    expect(() => resolveCmsEndpoint('http://127.0.0.1:8080')).toThrow()
    expect(() => resolveCmsEndpoint('http://127.0.0.1')).toThrow()
  })

  it('拒绝回环 host 之外的 http（内网段/任意域名）', () => {
    expect(() => resolveCmsEndpoint('http://10.0.0.5:3000')).toThrow()
    expect(() => resolveCmsEndpoint('http://192.168.1.10:3000')).toThrow()
    expect(() => resolveCmsEndpoint('http://intranet.corp:3000')).toThrow()
  })

  it('拒绝畸形 URL', () => {
    expect(() => resolveCmsEndpoint('not a url')).toThrow('不是合法 URL')
    expect(() => resolveCmsEndpoint('')).toThrow('不是合法 URL')
  })
})

describe('loadCmsContent 边界行为（fetch 桩）', () => {
  const fetchMock = vi.fn()

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
    process.env.MAIN_CMS_TOKEN = 'secret-cms-token'
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    delete process.env.MAIN_CMS_TOKEN
    delete process.env.MAIN_CMS_API
  })

  it('被拒 URL：fetch 调用次数 = 0，token 不进入任何请求', async () => {
    process.env.MAIN_CMS_API = 'https://api.digitalscopelab.com.evil.com'
    await expect(loadCmsContent()).rejects.toThrow('不在允许清单')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('未配置 / 缺 token：fetch 调用次数 = 0', async () => {
    delete process.env.MAIN_CMS_API
    await expect(loadCmsContent()).rejects.toThrow('MAIN_CMS_API 未配置')
    process.env.MAIN_CMS_API = PROD
    delete process.env.MAIN_CMS_TOKEN
    await expect(loadCmsContent()).rejects.toThrow('MAIN_CMS_TOKEN 未配置')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('合法生产 origin：请求打在常量 URL 上并携带 token 头', async () => {
    process.env.MAIN_CMS_API = `${PROD}/` // 尾斜杠容忍（origin 全等匹配）
    fetchMock.mockResolvedValue({
      ok: false,
      status: 503,
    } as Response)
    await expect(loadCmsContent()).rejects.toThrow('HTTP 503')
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe(`${PROD}/api/v1/cms/main/published`)
    expect((init.headers as Record<string, string>)['X-CMS-Token']).toBe('secret-cms-token')
    expect(init.redirect).toBe('error')
  })
})

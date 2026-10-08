import { describe, expect, it } from 'vitest'

import { enUS } from './en-US'
import { alternatePath, formatDate, messagesOf, pick, resolveLocale } from './index'
import { zhCN } from './zh-CN'

/** Recursively collect dotted key paths from a nested dictionary. */
function keyPaths(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return prefix ? [prefix] : []
  }
  return Object.entries(value).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  )
}

describe('locale dictionaries', () => {
  it('has identical key sets in zh-CN and en-US', () => {
    expect(new Set(keyPaths(enUS))).toEqual(new Set(keyPaths(zhCN)))
  })

  it('has no empty string values in either dictionary', () => {
    for (const dict of [zhCN, enUS]) {
      for (const path of keyPaths(dict)) {
        const value = path.split('.').reduce<unknown>((acc, key) => {
          if (typeof acc === 'object' && acc !== null && key in acc) {
            return acc[key as keyof typeof acc]
          }
          return undefined
        }, dict)
        if (typeof value === 'string') {
          expect(value.length, `${path} should not be empty`).toBeGreaterThan(0)
        }
      }
    }
  })

  it('maps ecosystem statuses to the agreed bilingual labels (Phase 6.2.5 唯一口径)', () => {
    expect(zhCN.ecosystemStatus).toEqual({
      maintenance: '维护中',
      offline: '暂不可用',
      live: '已上线',
      beta: '测试版',
      alpha: '内测版',
      planned: '规划中',
    })
    expect(enUS.ecosystemStatus).toEqual({
      maintenance: 'Maintenance',
      offline: 'Offline',
      live: 'Live',
      beta: 'Beta',
      alpha: 'Alpha',
      planned: 'Planned',
    })
  })
})

describe('resolveLocale', () => {
  it('treats non-/en paths as Chinese (the default tree)', () => {
    expect(resolveLocale('/')).toBe('zh-CN')
    expect(resolveLocale('/products')).toBe('zh-CN')
    expect(resolveLocale('/xyz/unknown')).toBe('zh-CN')
    expect(resolveLocale('/404')).toBe('zh-CN')
  })

  it('treats /en and /en/... as English', () => {
    expect(resolveLocale('/en')).toBe('en-US')
    expect(resolveLocale('/en/')).toBe('en-US')
    expect(resolveLocale('/en/products')).toBe('en-US')
    expect(resolveLocale('/en/xyz/unknown')).toBe('en-US')
  })
})

describe('alternatePath (language switch route mapping)', () => {
  const CASES: [string, string, 'zh-CN' | 'en-US'][] = [
    ['/', '/en', 'en-US'],
    ['/en', '/', 'zh-CN'],
    ['/products', '/en/products', 'en-US'],
    ['/en/products', '/products', 'zh-CN'],
    ['/updates', '/en/updates', 'en-US'],
    ['/en/about', '/about', 'zh-CN'],
  ]

  it.each(CASES)('maps %s ⇄ %s', (from, to, target) => {
    expect(alternatePath(from, target)).toBe(to)
  })

  it('keeps deep paths intact when switching', () => {
    expect(alternatePath('/tools#sql', 'en-US')).toBe('/en/tools#sql')
  })
})

describe('pick / messagesOf', () => {
  it('resolves the correct language from LocalizedText', () => {
    const text = { zhCN: '你好', enUS: 'Hello' }
    expect(pick(text, 'zh-CN')).toBe('你好')
    expect(pick(text, 'en-US')).toBe('Hello')
  })

  it('returns the full typed dictionary per locale (fallback is total)', () => {
    expect(messagesOf('zh-CN')).toBe(zhCN)
    expect(messagesOf('en-US')).toBe(enUS)
  })
})

describe('formatDate', () => {
  it('formats ISO dates per locale', () => {
    expect(formatDate('2026-09-02', 'zh-CN')).toContain('2026')
    expect(formatDate('2026-09-02', 'en-US')).toMatch(/Sep/)
    expect(formatDate('2026-09-02', 'zh-CN')).not.toBe(formatDate('2026-09-02', 'en-US'))
  })

  it('passes through invalid input unchanged', () => {
    expect(formatDate('not-a-date', 'zh-CN')).toBe('not-a-date')
  })
})

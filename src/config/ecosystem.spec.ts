import { describe, expect, it } from 'vitest'

import { ecosystem } from './ecosystem'
import { toLocalEcoUrl } from './eco-local'
import { PRODUCTION_PRODUCT_URLS } from './product-urls'
import type { EcosystemGroup, EcosystemStatus, LocalizedText } from '@/types'

/**
 * Phase 6.2.1 Content Foundation 不变式（W1-C7 修订）：
 * 生态条目诚实建模（blog/diagram/intelligence/tools/yanxi/open——母品牌自引用
 * 条目 main 已移除）、三分组归属（products/learning/labs）、
 * Featured 四产品 Story 完整（YanXi 接入轮扩席）、Builder Story 事实结构完整。
 * Round-2 起：URL 允许「生产登记值」或其「本地评审映射」（jsdom 运行于
 * localhost，singleton 会被映射——生产行为由 product-urls.spec 显式覆盖）。
 */

const STATUSES: readonly EcosystemStatus[] = ['live', 'beta', 'alpha', 'planned']
/** 允许集合：生产登记值 ∪ 同值的 localhost 映射 */
const ALLOWED_URLS = new Set<string>(
  Object.values(PRODUCTION_PRODUCT_URLS).flatMap((url) => [url, toLocalEcoUrl(url, 'localhost')]),
)
const EXPECTED_IDS = ['blog', 'diagram', 'intelligence', 'tools', 'yanxi', 'open'] as const
const FEATURED_WITH_STORY = ['diagram', 'blog', 'intelligence', 'yanxi'] as const
/** W1-C7 三分组预期：products×5（含 open 发布台）/ learning×1（yanxi）/ labs 空 */
const EXPECTED_GROUPS: Record<EcosystemGroup, string[]> = {
  products: ['blog', 'diagram', 'intelligence', 'tools', 'open'],
  learning: ['yanxi'],
  labs: [],
}

function expectLocalized(text: LocalizedText, context: string): void {
  expect(text.zhCN.trim().length, `${context} zhCN`).toBeGreaterThan(0)
  expect(text.enUS.trim().length, `${context} enUS`).toBeGreaterThan(0)
}

describe('ecosystem config invariants（Phase 6.2.1）', () => {
  it('覆盖且仅覆盖六个产品成员（W1-C7：母品牌自引用条目已移除）', () => {
    expect(ecosystem.map((entry) => entry.id)).toEqual([...EXPECTED_IDS])
  })

  it('三分组归属与预期一致（products×5 / learning×1 / labs 空）', () => {
    for (const [group, ids] of Object.entries(EXPECTED_GROUPS) as [EcosystemGroup, string[]][]) {
      const actual = ecosystem
        .filter((entry) => (entry.group ?? 'products') === group)
        .map((entry) => entry.id)
      expect(actual).toEqual(ids)
    }
  })

  it('状态只用诚实枚举；未上线成员不得携带 url（反虚构）', () => {
    for (const entry of ecosystem) {
      expect(STATUSES).toContain(entry.status)
      if (entry.status === 'planned' || entry.status === 'alpha') {
        expect(entry.url, `${entry.id} 未上线不得有入口链接`).toBeNull()
      }
      if (entry.url !== null) {
        expect(ALLOWED_URLS.has(entry.url), `${entry.id} url=${entry.url}`).toBe(true)
      }
    }
  })

  it('tagline/description 双语非空且成对', () => {
    for (const entry of ecosystem) {
      expectLocalized(entry.tagline, `ecosystem[${entry.id}].tagline`)
      expectLocalized(entry.description, `ecosystem[${entry.id}].description`)
    }
  })

  it('Featured 四产品必带完整 Story（问题/方案/能力/技术注脚）', () => {
    for (const id of FEATURED_WITH_STORY) {
      const entry = ecosystem.find((e) => e.id === id)
      expect(entry, `缺少 ${id}`).toBeDefined()
      const story = entry?.story
      expect(story, `${id} 缺少 story`).toBeDefined()
      if (story === undefined) continue
      expectLocalized(story.problem, `${id}.story.problem`)
      expectLocalized(story.solution, `${id}.story.solution`)
      expect(story.capabilities.length).toBeGreaterThanOrEqual(3)
      expect(story.capabilities.length).toBeLessThanOrEqual(4)
      for (const capability of story.capabilities) {
        expectLocalized(capability, `${id}.story.capabilities`)
      }
      expect(story.techNotes.length).toBeGreaterThanOrEqual(2)
      for (const note of story.techNotes) {
        expectLocalized(note, `${id}.story.techNotes`)
      }
    }
  })

  it('非 Featured 成员不携带 story（叙事聚焦 Featured 产品）', () => {
    const nonFeatured = ecosystem.filter((e) => !FEATURED_WITH_STORY.includes(e.id as never))
    for (const entry of nonFeatured) {
      expect(entry.story).toBeUndefined()
    }
  })

  it('roadmap 仅面向无 story 的成员且方向已登记（Phase 6.2.4）', () => {
    const withRoadmap = ecosystem.filter((e) => e.roadmap !== undefined)
    // tools 是唯一无 story 的规划载体（YanXi 接入轮后 tools 已上线但仍无 story）
    expect(withRoadmap.map((e) => e.id)).toEqual(['tools'])
    const roadmap = withRoadmap[0]?.roadmap ?? []
    expect(roadmap.length).toBeGreaterThanOrEqual(3)
    for (const item of roadmap) {
      expectLocalized(item, 'tools.roadmap')
    }
  })

  it('since 为 YYYY-MM 且不晚于当前月', () => {
    const now = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`
    for (const entry of ecosystem) {
      expect(entry.since).toMatch(/^\d{4}-\d{2}$/)
      expect(entry.since <= now).toBe(true)
    }
  })
})

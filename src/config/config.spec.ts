import { describe, expect, it } from 'vitest'

import { ecosystem } from './ecosystem'
import { toolGroups, tools } from './tools'
import { updates } from './updates'
import type { LocalizedText } from '@/types'

const URL_PATTERN = /^https:\/\/[a-z0-9-]+\.digitalscopelab\.com\/?$/

/** 历史动态可引用已收编的内部工具（Phase 6.2.5 services 模型删除后的豁免名单） */
const LEGACY_UPDATE_SUBJECTS = ['devprompt'] as const

function expectLocalized(text: LocalizedText, context: string): void {
  expect(text.zhCN.trim().length, `${context} zhCN`).toBeGreaterThan(0)
  expect(text.enUS.trim().length, `${context} enUS`).toBeGreaterThan(0)
}

describe('tools config invariants', () => {
  it('has globally unique ids', () => {
    const ids = tools.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('references only declared groups', () => {
    const groupIds = new Set(toolGroups.map((g) => g.id))
    for (const tool of tools) {
      expect(groupIds.has(tool.group)).toBe(true)
    }
  })

  it('carries no fake urls while the platform is in development', () => {
    for (const tool of tools) {
      if (tool.url === undefined) continue
      expect(tool.url).toMatch(URL_PATTERN)
    }
  })

  it('localizes group labels, descriptions and tool taglines', () => {
    for (const group of toolGroups) {
      expectLocalized(group.label, `toolGroups[${group.id}].label`)
      expectLocalized(group.description, `toolGroups[${group.id}].description`)
    }
    for (const tool of tools) {
      expectLocalized(tool.tagline, `tools[${tool.id}].tagline`)
    }
  })
})

describe('updates config invariants', () => {
  it('has globally unique ids', () => {
    const ids = updates.map((u) => u.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('uses valid ISO dates', () => {
    for (const entry of updates) {
      expect(entry.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isNaN(Date.parse(entry.date))).toBe(false)
    }
  })

  it('references only ecosystem members or documented legacy subjects', () => {
    const known = new Set<string>([...ecosystem.map((e) => e.id), ...LEGACY_UPDATE_SUBJECTS])
    for (const entry of updates) {
      if (entry.serviceId === undefined) continue
      expect(known.has(entry.serviceId), `updates[${entry.id}].serviceId=${entry.serviceId}`).toBe(true)
    }
  })

  it('localizes titles and summaries in both languages', () => {
    for (const entry of updates) {
      expectLocalized(entry.title, `updates[${entry.id}].title`)
      expectLocalized(entry.summary, `updates[${entry.id}].summary`)
    }
  })
})

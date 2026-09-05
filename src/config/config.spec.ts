import { describe, expect, it } from 'vitest'

import { services } from './services'
import { toolGroups, tools } from './tools'
import { updates } from './updates'
import type { LocalizedText, ServiceStatus } from '@/types'

const STATUSES: readonly ServiceStatus[] = [
  'online',
  'beta',
  'development',
  'maintenance',
  'offline',
]
const URL_PATTERN = /^https:\/\/[a-z0-9-]+\.digitalscopelab\.com\/?$/

function expectLocalized(text: LocalizedText, context: string): void {
  expect(text.zhCN.trim().length, `${context} zhCN`).toBeGreaterThan(0)
  expect(text.enUS.trim().length, `${context} enUS`).toBeGreaterThan(0)
}

describe('services config invariants', () => {
  it('has globally unique ids', () => {
    const ids = services.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('uses only valid statuses', () => {
    for (const service of services) {
      expect(STATUSES).toContain(service.status)
    }
  })

  it('carries https whitelisted urls — or no url at all', () => {
    for (const service of services) {
      if (service.url === undefined) continue
      expect(service.url).toMatch(URL_PATTERN)
    }
  })

  it('features between 1 and 3 services', () => {
    const featured = services.filter((s) => s.featured)
    expect(featured.length).toBeGreaterThanOrEqual(1)
    expect(featured.length).toBeLessThanOrEqual(3)
  })

  it('localizes tagline and description in both languages', () => {
    for (const service of services) {
      expectLocalized(service.tagline, `services[${service.id}].tagline`)
      expectLocalized(service.description, `services[${service.id}].description`)
      for (const highlight of service.highlights ?? []) {
        expectLocalized(highlight, `services[${service.id}].highlights`)
      }
    }
  })
})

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

  it('references only existing services', () => {
    const serviceIds = new Set(services.map((s) => s.id))
    for (const entry of updates) {
      if (entry.serviceId === undefined) continue
      expect(serviceIds.has(entry.serviceId)).toBe(true)
    }
  })

  it('localizes titles and summaries in both languages', () => {
    for (const entry of updates) {
      expectLocalized(entry.title, `updates[${entry.id}].title`)
      expectLocalized(entry.summary, `updates[${entry.id}].summary`)
    }
  })
})

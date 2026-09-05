import { describe, expect, it } from 'vitest'

import { countByStatus, groupServicesByCategory, latestUpdates, sortServices } from './collection'
import { services } from '@/config/services'
import { updates } from '@/config/updates'
import type { ServiceItem, UpdateEntry } from '@/types'

describe('sortServices', () => {
  it('orders by the order weight', () => {
    const sorted = sortServices(services)
    expect(sorted[0]?.id).toBe('diagram')
    expect(sorted.map((s) => s.id)).toContain('nav')
  })
})

describe('groupServicesByCategory', () => {
  it('groups services and drops empty groups', () => {
    const groups = groupServicesByCategory(services)
    const ids = groups.map((g) => g.category)
    expect(ids).toEqual(['product', 'tool', 'service'])
    const products = groups[0]?.items ?? []
    expect(products.map((p) => p.id)).toEqual(['diagram', 'devprompt'])
  })

  it('handles an empty list', () => {
    const groups = groupServicesByCategory([] as ServiceItem[])
    expect(groups).toEqual([])
  })
})

describe('countByStatus', () => {
  it('counts statuses across the matrix', () => {
    const counts = countByStatus(services)
    expect(counts.online).toBe(2)
    expect(counts.beta).toBe(1)
    expect(counts.development).toBe(3)
  })
})

describe('latestUpdates', () => {
  it('returns the newest entries first, capped at take', () => {
    const latest = latestUpdates(updates, 3)
    expect(latest).toHaveLength(3)
    const dates = latest.map((entry) => entry.date)
    expect(dates).toEqual([...dates].sort((a, b) => b.localeCompare(a)))
    expect(latest[0]?.id).toBe('u-2026-09-02-diagram-090')
  })

  it('sorts unsorted input defensively', () => {
    const input: UpdateEntry[] = [...updates].reverse()
    const latest = latestUpdates(input, 1)
    expect(latest[0]?.date).toBe('2026-09-02')
  })
})

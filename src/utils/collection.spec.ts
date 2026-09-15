import { describe, expect, it } from 'vitest'

import { latestUpdates } from './collection'
import { updates } from '@/config/updates'
import type { UpdateEntry } from '@/types'

describe('latestUpdates', () => {
  it('returns the newest entries first, capped at take', () => {
    const latest = latestUpdates(updates, 3)
    expect(latest).toHaveLength(3)
    const dates = latest.map((entry) => entry.date)
    expect(dates).toEqual([...dates].sort((a, b) => b.localeCompare(a)))
    expect(latest[0]?.id).toBe('u-2026-09-04-devlog-007-chen-er')
  })

  it('sorts unsorted input defensively', () => {
    const input: UpdateEntry[] = [...updates].reverse()
    const latest = latestUpdates(input, 1)
    expect(latest[0]?.date).toBe('2026-09-04')
  })

  it('handles take larger than the list', () => {
    const latest = latestUpdates(updates, 999)
    expect(latest).toHaveLength(updates.length)
  })
})

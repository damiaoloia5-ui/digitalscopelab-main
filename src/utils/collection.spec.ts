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
    // 期望值从数据本身推导，新增置顶条目不再需要同步改这里
    const newest = [...updates].sort((a, b) => b.date.localeCompare(a.date))[0]
    expect(latest[0]?.id).toBe(newest?.id)
  })

  it('sorts unsorted input defensively', () => {
    const input: UpdateEntry[] = [...updates].reverse()
    const latest = latestUpdates(input, 1)
    const newest = [...updates].sort((a, b) => b.date.localeCompare(a.date))[0]
    expect(latest[0]?.date).toBe(newest?.date)
  })

  it('handles take larger than the list', () => {
    const latest = latestUpdates(updates, 999)
    expect(latest).toHaveLength(updates.length)
  })
})

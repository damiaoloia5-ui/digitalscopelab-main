import { describe, expect, it } from 'vitest'

import { getServices, getToolGroups, getTools, getUpdates } from './provider'
import { services } from '@/config/services'
import { tools } from '@/config/tools'
import { updates } from '@/config/updates'

describe('provider (async data-source boundary)', () => {
  it('resolves publicly visible services as a frozen snapshot (Phase 8C)', async () => {
    const list = await getServices()
    const expected = services.filter((s) => (s.visibility ?? 'PUBLIC') === 'PUBLIC')
    expect(list).toHaveLength(expected.length)
    expect(Object.isFrozen(list)).toBe(true)
    for (const service of list) {
      expect(service.visibility ?? 'PUBLIC').toBe('PUBLIC')
    }
  })

  it('resolves publicly visible tools as a frozen snapshot (Phase 8C)', async () => {
    const list = await getTools()
    const groups = await getToolGroups()
    const expected = tools.filter((tool) => (tool.visibility ?? 'PUBLIC') === 'PUBLIC')
    expect(list).toHaveLength(expected.length)
    expect(Object.isFrozen(list)).toBe(true)
    // 分组始终可解析（内容可能为空 → ToolsContent 自行空态）
    expect(groups.length).toBeGreaterThan(0)
  })

  it('resolves updates as a frozen snapshot', async () => {
    const list = await getUpdates()
    expect(list).toHaveLength(updates.length)
    expect(Object.isFrozen(list)).toBe(true)
  })
})

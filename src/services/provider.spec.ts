import { describe, expect, it } from 'vitest'

import { getToolGroups, getToolRoadmap, getTools, getUpdates } from './provider'
import { tools } from '@/config/tools'
import { updates } from '@/config/updates'

describe('provider (async data-source boundary)', () => {
  it('resolves publicly visible tools as a frozen snapshot (Phase 8C)', async () => {
    const list = await getTools()
    const groups = await getToolGroups()
    const expected = tools.filter((tool) => (tool.visibility ?? 'PUBLIC') === 'PUBLIC')
    expect(list).toHaveLength(expected.length)
    expect(Object.isFrozen(list)).toBe(true)
    // 分组始终可解析（内容可能为空 → ToolsContent 走路线图态）
    expect(groups.length).toBeGreaterThan(0)
  })

  it('resolves updates as a frozen snapshot', async () => {
    const list = await getUpdates()
    expect(list).toHaveLength(updates.length)
    expect(Object.isFrozen(list)).toBe(true)
  })

  it('resolves the full tool roadmap including planned entries (Phase 6.2.4)', async () => {
    const roadmap = await getToolRoadmap()
    // 路线图不过滤 HIDDEN：公开的是计划清单而非入口
    expect(roadmap.tools.length).toBe(tools.length)
    expect(roadmap.groups.length).toBeGreaterThan(0)
    expect(Object.isFrozen(roadmap.tools)).toBe(true)
    for (const tool of roadmap.tools) {
      expect(tool.visibility ?? 'PUBLIC').toBe('HIDDEN')
    }
  })
})

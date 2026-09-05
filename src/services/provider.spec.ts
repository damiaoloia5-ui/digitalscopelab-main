import { describe, expect, it } from 'vitest'

import { getServices, getToolGroups, getTools, getUpdates } from './provider'
import { services } from '@/config/services'
import { tools } from '@/config/tools'
import { updates } from '@/config/updates'

describe('provider (async data-source boundary)', () => {
  it('resolves services as a frozen snapshot', async () => {
    const list = await getServices()
    expect(list).toHaveLength(services.length)
    expect(Object.isFrozen(list)).toBe(true)
  })

  it('resolves tools and tool groups', async () => {
    const list = await getTools()
    const groups = await getToolGroups()
    expect(list).toHaveLength(tools.length)
    expect(groups.length).toBeGreaterThan(0)
  })

  it('resolves updates as a frozen snapshot', async () => {
    const list = await getUpdates()
    expect(list).toHaveLength(updates.length)
    expect(Object.isFrozen(list)).toBe(true)
  })
})

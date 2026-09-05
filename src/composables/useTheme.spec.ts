import { beforeEach, describe, expect, it } from 'vitest'

import { useTheme } from './useTheme'

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.dataset.theme = 'light'
  })

  it('defaults to system mode with a resolved light/dark value', () => {
    const { mode, resolved } = useTheme()
    expect(mode.value).toBe('system')
    expect(['light', 'dark']).toContain(resolved.value)
  })

  it('sets the document theme attribute when switching modes', () => {
    const { setMode } = useTheme()
    setMode('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    setMode('light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('persists the selected mode to localStorage', () => {
    const { setMode } = useTheme()
    setMode('dark')
    expect(localStorage.getItem('dsl-theme')).toBe('dark')
  })

  it('cycles light → dark → system → light', () => {
    const { mode, setMode, cycleMode } = useTheme()
    setMode('light')
    cycleMode()
    expect(mode.value).toBe('dark')
    cycleMode()
    expect(mode.value).toBe('system')
    cycleMode()
    expect(mode.value).toBe('light')
  })
})

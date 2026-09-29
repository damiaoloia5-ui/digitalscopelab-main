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

  /**
   * Round-2 §23/§33 稳定主题回归：每一步 setMode 后 dataset.theme 必须
   * 立即等于 resolved（flush:sync 应用，无异步/过渡帧生效）——防止未来
   * 改动把主题应用改成过渡后生效，重新引入「截图捕获中间灰帧」问题。
   */
  it('applies the resolved theme to the document synchronously on every step', () => {
    const { resolved, setMode } = useTheme()
    for (const mode of ['dark', 'light', 'system'] as const) {
      setMode(mode)
      expect(document.documentElement.dataset.theme).toBe(resolved.value)
    }
    // 稳定浅色不是「褪色的深色」：主题 token 随 dataset 即时切换（这里校验
    // dataset 与 resolved 一致；色彩值由 themes.css 静态定义，构建期不变）
    expect(document.documentElement.dataset.theme).toBe(resolved.value)
  })
})

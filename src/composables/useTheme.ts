import { computed, ref, watch } from 'vue'

import type { ThemeMode } from '@/types'

const STORAGE_KEY = 'dsl-theme'
const THEME_ORDER: readonly ThemeMode[] = ['light', 'dark', 'system']

function isBrowser(): boolean {
  return typeof window !== 'undefined'
}

function readInitialMode(): ThemeMode {
  if (!isBrowser()) return 'system'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  } catch {
    /* storage unavailable — fall through to system */
  }
  return 'system'
}

/** Module-level singleton: theme is app-wide state shared by every consumer. */
const mode = ref<ThemeMode>(readInitialMode())
const systemDark = ref(false)

if (isBrowser() && typeof window.matchMedia === 'function') {
  const query = window.matchMedia('(prefers-color-scheme: dark)')
  systemDark.value = query.matches
  query.addEventListener('change', (event) => {
    systemDark.value = event.matches
  })
}

const resolved = computed<'light' | 'dark'>(() =>
  mode.value === 'system' ? (systemDark.value ? 'dark' : 'light') : mode.value,
)

watch(
  resolved,
  (theme) => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = theme
      // Phase 3 / T4：同步生态级 dsl-theme 属性（--dsl-* 令牌消费方）
      document.documentElement.dataset.dslTheme = theme
    }
  },
  { immediate: true, flush: 'sync' },
)

function setMode(next: ThemeMode): void {
  mode.value = next
  if (isBrowser()) {
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable — keep in-memory only */
    }
  }
}

function cycleMode(): void {
  const index = THEME_ORDER.indexOf(mode.value)
  const next = THEME_ORDER[(index + 1) % THEME_ORDER.length]
  setMode(next ?? 'system')
}

export function useTheme() {
  return {
    /** Currently selected mode (includes 'system'). */
    mode: computed(() => mode.value),
    /** Effective theme actually applied to the document. */
    resolved,
    setMode,
    cycleMode,
  }
}

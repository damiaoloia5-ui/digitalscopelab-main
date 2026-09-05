<script setup lang="ts">
import { computed } from 'vue'
import { Monitor, Moon, Sun } from 'lucide-vue-next'

import { useTheme } from '@/composables/useTheme'
import type { ThemeMode } from '@/types'

const { mode, cycleMode } = useTheme()

const LABELS: Readonly<Record<ThemeMode, string>> = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
}

const label = computed(() => `Theme: ${LABELS[mode.value]}`)
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    :aria-label="label"
    :title="label"
    @click="cycleMode"
  >
    <Sun v-if="mode === 'light'" :size="16" aria-hidden="true" />
    <Moon v-else-if="mode === 'dark'" :size="16" aria-hidden="true" />
    <Monitor v-else :size="16" aria-hidden="true" />
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  cursor: pointer;
  transition:
    background-color var(--dur-fast) var(--ease),
    border-color var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease);
}

.theme-toggle:hover {
  background: var(--bg-subtle);
  border-color: var(--border-strong);
  color: var(--text-primary);
}
</style>

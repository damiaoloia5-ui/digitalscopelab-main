<script setup lang="ts">
import { computed } from 'vue'

import { STATUS_META } from '@/services/status'
import type { ServiceStatus } from '@/types'

const props = withDefaults(
  defineProps<{
    status: ServiceStatus
    compact?: boolean
  }>(),
  { compact: false },
)

const label = computed(() => STATUS_META[props.status].label)
</script>

<template>
  <span
    class="status-badge"
    :data-status="status"
    :class="{ 'status-badge--compact': compact }"
  >
    <span class="status-badge__dot" aria-hidden="true" />
    <span class="status-badge__label">{{ label }}</span>
  </span>
</template>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1) var(--space-3);
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-secondary);
  white-space: nowrap;
}

.status-badge__dot {
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background: var(--text-tertiary);
}

[data-status='online'] .status-badge__dot {
  background: var(--status-online);
}

[data-status='beta'] .status-badge__dot {
  background: var(--status-beta);
}

[data-status='development'] .status-badge__dot {
  background: var(--status-development);
  animation: status-pulse 2s var(--ease) infinite;
}

[data-status='maintenance'] .status-badge__dot {
  background: var(--status-maintenance);
}

[data-status='offline'] .status-badge__dot {
  background: var(--status-offline);
}

.status-badge--compact {
  padding: 2px var(--space-2);
}

@media (prefers-reduced-motion: reduce) {
  .status-badge__dot {
    animation: none;
  }
}

@keyframes status-pulse {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.35;
  }
}
</style>

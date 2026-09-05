<script setup lang="ts">
import { computed } from 'vue'

import type { ServiceStatus } from '@/types'

interface SummaryItem {
  label: string
  value: number
  status?: ServiceStatus
}

const props = defineProps<{
  counts: Record<ServiceStatus, number>
}>()

const STATUS_LABELS: Readonly<Record<ServiceStatus, string>> = {
  online: 'operational',
  beta: 'beta',
  development: 'in development',
  maintenance: 'maintenance',
  offline: 'offline',
}

const items = computed<SummaryItem[]>(() => {
  const total = Object.values(props.counts).reduce((sum, value) => sum + value, 0)
  const statuses: SummaryItem[] = (Object.keys(STATUS_LABELS) as ServiceStatus[])
    .filter((status) => props.counts[status] > 0)
    .map((status) => ({ label: STATUS_LABELS[status], value: props.counts[status], status }))
  return [{ label: 'services', value: total }, ...statuses]
})
</script>

<template>
  <p class="status-summary">
    <span v-for="item in items" :key="item.label" class="status-summary__item">
      <span
        v-if="item.status"
        class="status-summary__dot"
        :data-status="item.status"
        aria-hidden="true"
      />
      <strong>{{ item.value }}</strong>
      {{ item.label }}
    </span>
  </p>
</template>

<style scoped>
.status-summary {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4) var(--space-6);
  padding: var(--space-4) var(--space-6);
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.status-summary__item {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.status-summary__dot {
  width: 7px;
  height: 7px;
  border-radius: var(--radius-full);
}

.status-summary__dot[data-status='online'] {
  background: var(--status-online);
}

.status-summary__dot[data-status='beta'] {
  background: var(--status-beta);
}

.status-summary__dot[data-status='development'] {
  background: var(--status-development);
}

.status-summary__dot[data-status='maintenance'] {
  background: var(--status-maintenance);
}

.status-summary__dot[data-status='offline'] {
  background: var(--status-offline);
}
</style>

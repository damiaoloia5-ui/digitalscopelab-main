<script setup lang="ts">
import { computed } from 'vue'

import { useI18n } from '@/locales'
import type { EcosystemStatus } from '@/types'

/**
 * 生态状态徽章（Phase 6.2.2）：与 StatusBadge（ServiceStatus 运营态）并列，
 * 表达研发成熟度——live 已上线 / beta 测试版 / alpha 内测版 / planned 规划中。
 */
const props = defineProps<{
  status: EcosystemStatus
}>()

const { t } = useI18n()
const label = computed(() => t.value.ecosystemStatus[props.status])
</script>

<template>
  <span class="eco-badge" :data-status="status">
    <span class="eco-badge__dot" aria-hidden="true" />
    <span class="eco-badge__label">{{ label }}</span>
  </span>
</template>

<style scoped>
.eco-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 2px var(--space-3);
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  letter-spacing: 0.06em;
  color: var(--text-secondary);
  white-space: nowrap;
}

.eco-badge__dot {
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background: var(--text-tertiary);
}

[data-status='live'] .eco-badge__dot {
  background: var(--status-online);
}

[data-status='beta'] .eco-badge__dot {
  background: var(--status-beta);
}

[data-status='alpha'] .eco-badge__dot {
  background: var(--status-development);
  animation: eco-pulse 2s var(--ease) infinite;
}

[data-status='planned'] .eco-badge__dot {
  background: transparent;
  border: 1px solid var(--text-tertiary);
}

@media (prefers-reduced-motion: reduce) {
  .eco-badge__dot {
    animation: none;
  }
}

@keyframes eco-pulse {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.35;
  }
}
</style>

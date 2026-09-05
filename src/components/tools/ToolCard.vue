<script setup lang="ts">
import StatusBadge from '@/components/common/StatusBadge.vue'
import { useI18n } from '@/locales'
import type { ToolItem } from '@/types'

defineProps<{
  tool: ToolItem
}>()

const { t, lt } = useI18n()
</script>

<template>
  <!-- No fake CTAs: a tool without a url shows status only (PRODUCT_PLAN §6.2). -->
  <article class="tool-card" :class="{ 'tool-card--pending': !tool.url }">
    <div class="tool-card__head">
      <h3 class="tool-card__name">{{ tool.name }}</h3>
      <StatusBadge :status="tool.status" compact />
    </div>
    <p class="tool-card__tagline">{{ lt(tool.tagline) }}</p>
    <a
      v-if="tool.url"
      :href="tool.url"
      class="tool-card__cta"
      target="_blank"
      rel="noopener noreferrer"
    >
      {{ t.cta.visit }} ↗
    </a>
    <span v-else class="mono-label tool-card__soon">{{ t.common.comingSoon }}</span>
  </article>
</template>

<style scoped>
.tool-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  transition:
    border-color var(--dur-fast) var(--ease),
    transform var(--dur-fast) var(--ease);
}

.tool-card:hover {
  border-color: var(--border-strong);
  transform: translateY(-2px);
}

.tool-card--pending {
  opacity: 0.75;
}

.tool-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.tool-card__name {
  font-size: var(--fs-body);
}

.tool-card__tagline {
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
  flex: 1;
}

.tool-card__cta {
  font-size: var(--fs-body-s);
  font-weight: 550;
  color: var(--accent);
}

.tool-card__soon {
  font-size: var(--fs-label);
}
</style>

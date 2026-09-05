<script setup lang="ts">
import { computed } from 'vue'

import ServiceIcon from '@/components/common/ServiceIcon.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'
import TagPill from '@/components/common/TagPill.vue'
import { useI18n } from '@/locales'
import type { ServiceItem } from '@/types'

const props = withDefaults(
  defineProps<{
    service: ServiceItem
    tier?: 'feature' | 'compact'
  }>(),
  { tier: 'compact' },
)

const { t, lt } = useI18n()

const ctaLabel = computed(() => {
  const map: Partial<Record<ServiceItem['status'], string>> = {
    online: t.value.cta.visit,
    beta: t.value.cta.openApp,
    development: t.value.cta.preview,
  }
  return map[props.service.status] ?? t.value.cta.visit
})
</script>

<template>
  <!--
    URL/CTA hard rule (PRODUCT_PLAN §6.2):
    url present  → real external CTA
    url absent   → status text only, never a fake clickable entry
  -->
  <article
    class="product-card"
    :class="[`product-card--${tier}`, { 'product-card--linkable': Boolean(service.url) }]"
  >
    <header class="product-card__header">
      <span class="product-card__icon"><ServiceIcon :icon="service.icon" :size="18" /></span>
      <h3 class="product-card__name">{{ service.name }}</h3>
      <StatusBadge :status="service.status" compact />
    </header>

    <p class="product-card__tagline">{{ lt(service.tagline) }}</p>

    <ul v-if="tier === 'feature' && service.highlights?.length" class="product-card__highlights">
      <li v-for="item in service.highlights.slice(0, 3)" :key="item.zhCN">
        {{ lt(item) }}
      </li>
    </ul>

    <div v-if="tier === 'feature' && service.tags?.length" class="product-card__tags">
      <TagPill v-for="tag in service.tags" :key="tag">{{ tag }}</TagPill>
    </div>

    <footer class="product-card__footer">
      <a
        v-if="service.url"
        :href="service.url"
        class="product-card__cta"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ ctaLabel }} ↗
      </a>
      <span v-else class="product-card__soon mono-label">{{ t.common.comingSoon }}</span>
      <span v-if="service.version" class="mono-label">{{ service.version }}</span>
    </footer>
  </article>
</template>

<style scoped>
.product-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-6);
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  transition:
    border-color var(--dur-fast) var(--ease),
    transform var(--dur-fast) var(--ease),
    box-shadow var(--dur-fast) var(--ease);
}

.product-card:hover {
  border-color: var(--border-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.product-card__header {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.product-card__icon {
  display: inline-flex;
  padding: var(--space-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-subtle);
  color: var(--accent);
}

.product-card__name {
  font-size: var(--fs-heading-3);
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.product-card__tagline {
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
  flex: 1;
}

.product-card__highlights {
  display: grid;
  gap: var(--space-1);
}

.product-card__highlights li {
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.product-card__highlights li::before {
  content: '+ ';
  color: var(--accent);
  font-family: var(--font-mono);
}

.product-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.product-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.product-card__cta {
  font-size: var(--fs-body-s);
  font-weight: 550;
  color: var(--accent);
}

.product-card__cta:hover {
  color: var(--accent-strong);
}

.product-card__soon {
  font-size: var(--fs-label);
}

.product-card--compact .product-card__name {
  font-size: var(--fs-body);
}

/* compact cards without interaction dim slightly (development, no url) */
.product-card--compact:not(.product-card--linkable) {
  opacity: 0.75;
}
</style>

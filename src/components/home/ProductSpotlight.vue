<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { computed } from 'vue'

import BaseButton from '@/components/common/BaseButton.vue'
import DiagramScene from '@/components/home/DiagramScene.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import ServiceIcon from '@/components/common/ServiceIcon.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'
import TagPill from '@/components/common/TagPill.vue'
import { useI18n } from '@/locales'
import type { ServiceItem } from '@/types'

const props = defineProps<{
  service: ServiceItem
}>()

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
  <article class="spotlight reveal">
    <SectionHeader :eyebrow="t.home.spotlightEyebrow" :title="service.name" />

    <div class="spotlight__grid">
      <div class="spotlight__visual">
        <DiagramScene />
      </div>

      <div class="spotlight__content">
        <p class="spotlight__tagline">{{ lt(service.tagline) }}</p>
        <p class="spotlight__desc">{{ lt(service.description) }}</p>

        <ul v-if="service.highlights" class="spotlight__highlights">
          <li v-for="item in service.highlights" :key="item.zhCN">
            <Check :size="14" aria-hidden="true" />
            <span>{{ lt(item) }}</span>
          </li>
        </ul>

        <div v-if="service.tags?.length" class="spotlight__tags">
          <TagPill v-for="tag in service.tags" :key="tag">{{ tag }}</TagPill>
        </div>

        <div class="spotlight__footer">
          <div class="spotlight__meta">
            <ServiceIcon :icon="service.icon" :size="16" />
            <StatusBadge :status="service.status" />
            <span v-if="service.version" class="mono-label">{{ service.version }}</span>
          </div>
          <BaseButton v-if="service.url" variant="primary" :href="service.url">
            {{ ctaLabel }} ↗
          </BaseButton>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.spotlight__grid {
  display: grid;
  gap: var(--space-8);
  align-items: center;
}

.spotlight__visual {
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.spotlight__content {
  display: grid;
  gap: var(--space-4);
  align-self: start;
}

.spotlight__tagline {
  font-size: var(--fs-body-l);
  font-weight: 550;
  color: var(--text-primary);
}

.spotlight__desc {
  color: var(--text-secondary);
}

.spotlight__highlights {
  display: grid;
  gap: var(--space-2);
}

.spotlight__highlights li {
  display: flex;
  gap: var(--space-2);
  align-items: baseline;
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.spotlight__highlights svg {
  color: var(--accent);
  flex-shrink: 0;
  transform: translateY(2px);
}

.spotlight__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.spotlight__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-2);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border);
}

.spotlight__meta {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

@media (min-width: 1024px) {
  .spotlight__grid {
    grid-template-columns: 7fr 5fr;
    gap: var(--space-12);
  }
}
</style>

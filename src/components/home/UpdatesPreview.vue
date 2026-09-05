<script setup lang="ts">
import SectionHeader from '@/components/common/SectionHeader.vue'
import { UPDATE_TYPE_META } from '@/services/status'
import type { UpdateEntry } from '@/types'

defineProps<{
  updates: readonly UpdateEntry[]
}>()
</script>

<template>
  <section class="updates-preview reveal">
    <SectionHeader
      eyebrow="Latest Updates"
      title="From the lab journal"
      description="发布、里程碑与公告 —— 实验室的运行记录。"
    >
      <template #action>
        <BaseButton variant="link" to="/updates">All updates →</BaseButton>
      </template>
    </SectionHeader>

    <ol class="updates-preview__list">
      <li v-for="entry in updates" :key="entry.id" class="updates-preview__item">
        <span class="mono-label updates-preview__date">{{ entry.date }}</span>
        <div class="updates-preview__body">
          <p class="updates-preview__title">
            <span class="mono-label updates-preview__type">
              {{ UPDATE_TYPE_META[entry.type]?.label ?? entry.type }}
            </span>
            {{ entry.title }}
          </p>
          <p class="updates-preview__summary">{{ entry.summary }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.updates-preview__list {
  display: grid;
  gap: var(--space-2);
}

.updates-preview__item {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-1);
  padding: var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
}

.updates-preview__date {
  color: var(--accent);
}

.updates-preview__title {
  font-weight: 550;
  font-size: var(--fs-body);
}

.updates-preview__type {
  margin-right: var(--space-2);
  color: var(--text-tertiary);
}

.updates-preview__summary {
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (min-width: 768px) {
  .updates-preview__item {
    grid-template-columns: 120px 1fr;
    gap: var(--space-4);
    align-items: baseline;
  }
}
</style>

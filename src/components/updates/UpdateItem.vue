<script setup lang="ts">
import { useI18n } from '@/locales'
import type { UpdateEntry } from '@/types'

defineProps<{
  entry: UpdateEntry
  serviceName?: string
}>()

const { t, lt, formatDate } = useI18n()

const TYPE_COLOR: Record<UpdateEntry['type'], string> = {
  release: 'var(--status-online)',
  milestone: 'var(--status-beta)',
  post: 'var(--status-development)',
  announcement: 'var(--status-maintenance)',
}
</script>

<template>
  <li class="update-item">
    <div class="update-item__rail" aria-hidden="true">
      <span class="update-item__node" :style="{ background: TYPE_COLOR[entry.type] }" />
    </div>

    <div class="update-item__body">
      <p class="update-item__meta">
        <span class="mono-label update-item__date">{{ formatDate(entry.date) }}</span>
        <span class="mono-label update-item__type">{{ t.updateType[entry.type] }}</span>
        <span v-if="entry.version" class="mono-label update-item__version">{{
          entry.version
        }}</span>
        <span v-if="serviceName" class="mono-label update-item__service">{{ serviceName }}</span>
      </p>
      <h3 class="update-item__title">
        <a v-if="entry.url" :href="entry.url" target="_blank" rel="noopener noreferrer">
          {{ lt(entry.title) }} ↗
        </a>
        <template v-else>{{ lt(entry.title) }}</template>
      </h3>
      <p class="update-item__summary">{{ lt(entry.summary) }}</p>
    </div>
  </li>
</template>

<style scoped>
.update-item {
  display: grid;
  grid-template-columns: 20px 1fr;
  gap: var(--space-4);
}

.update-item__rail {
  position: relative;
}

.update-item__rail::before {
  content: '';
  position: absolute;
  top: 18px;
  bottom: calc(var(--space-8) * -1);
  left: 50%;
  width: 1px;
  background: var(--border);
}

.update-item:last-child .update-item__rail::before {
  display: none;
}

.update-item__node {
  position: relative;
  display: block;
  width: 9px;
  height: 9px;
  margin: 4px auto;
  border-radius: var(--radius-full);
}

.update-item__body {
  display: grid;
  gap: var(--space-1);
  padding-bottom: var(--space-8);
}

.update-item__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.update-item__date {
  color: var(--text-tertiary);
}

.update-item__type {
  color: var(--accent);
}

.update-item__version,
.update-item__service {
  color: var(--text-secondary);
}

.update-item__title {
  font-size: var(--fs-heading-3);
  font-weight: 600;
}

.update-item__title a:hover {
  color: var(--accent);
}

.update-item__summary {
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
  max-width: 72ch;
}
</style>

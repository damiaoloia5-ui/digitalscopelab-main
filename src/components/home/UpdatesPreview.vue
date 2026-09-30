<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { computed } from 'vue'

import BaseButton from '@/components/common/BaseButton.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { productUrls } from '@/config/product-urls'
import { useI18n } from '@/locales'
import type { UpdateEntry } from '@/types'

/**
 * 生态动态（Phase 6.2.2 S5）：总站汇总 × 博客沉淀的生态循环。
 * 左侧=实验室时间线（发布/里程碑）；右侧=「来自博客的 Devlog」轨道，
 * 汇聚长文（type post 且带真实 url），构成 Main → Blog → 开发日志 的闭环。
 */
const props = defineProps<{
  updates: readonly UpdateEntry[]
}>()

const { t, lp, lt, formatDate } = useI18n()

const journal = computed(() => props.updates.filter((entry) => entry.type !== 'post'))
const devlogs = computed(() => props.updates.filter((entry) => entry.type === 'post' && entry.url))
</script>

<template>
  <section class="updates-preview reveal">
    <SectionHeader
      :eyebrow="t.home.updates.eyebrow"
      :title="t.home.updates.title"
      :description="t.home.updates.desc"
    >
      <template #action>
        <BaseButton variant="link" :to="lp('/updates')">{{ t.cta.viewAll }}</BaseButton>
      </template>
    </SectionHeader>

    <div class="updates-preview__grid">
      <ol class="updates-preview__list">
        <li v-for="entry in journal" :key="entry.id" class="updates-preview__item">
          <span class="mono-label updates-preview__date">{{ formatDate(entry.date) }}</span>
          <div class="updates-preview__body">
            <p class="updates-preview__title">
              <span class="mono-label updates-preview__type">{{ t.updateType[entry.type] }}</span>
              {{ lt(entry.title) }}
            </p>
            <p class="updates-preview__summary">{{ lt(entry.summary) }}</p>
          </div>
        </li>
      </ol>

      <aside
        v-if="devlogs.length > 0"
        class="updates-preview__rail"
        :aria-label="t.home.updates.fromBlog"
      >
        <p class="mono-label updates-preview__rail-title">{{ t.home.updates.fromBlog }}</p>
        <ul class="updates-preview__rail-list">
          <li v-for="entry in devlogs" :key="entry.id">
            <a
              :href="entry.url"
              class="updates-preview__rail-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="mono-label updates-preview__rail-date">{{
                formatDate(entry.date)
              }}</span>
              <span class="updates-preview__rail-name">{{ lt(entry.title) }}</span>
              <ArrowUpRight :size="14" aria-hidden="true" class="updates-preview__rail-arrow" />
            </a>
          </li>
        </ul>
        <BaseButton variant="secondary" size="sm" :href="productUrls.blog">
          {{ t.cta.readBlog }} ↗
        </BaseButton>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.updates-preview__grid {
  display: grid;
  gap: var(--space-8);
}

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

/* 博客 Devlog 轨道：左侧竖线 + 外链行（生态循环出口） */
.updates-preview__rail {
  display: grid;
  gap: var(--space-4);
  align-content: start;
  padding-left: var(--space-5);
  border-left: 1px solid var(--border);
}

.updates-preview__rail-title {
  color: var(--accent);
}

.updates-preview__rail-list {
  display: grid;
  gap: var(--space-4);
}

.updates-preview__rail-link {
  display: grid;
  gap: var(--space-1);
  text-decoration: none;
  color: inherit;
}

.updates-preview__rail-link:hover .updates-preview__rail-name {
  color: var(--accent);
}

.updates-preview__rail-date {
  color: var(--text-tertiary);
}

.updates-preview__rail-name {
  font-weight: 550;
  font-size: var(--fs-body-s);
  transition: color var(--dur-fast) var(--ease);
}

.updates-preview__rail-arrow {
  color: var(--text-tertiary);
}

.updates-preview__rail-link:hover .updates-preview__rail-arrow {
  color: var(--accent);
}

@media (min-width: 768px) {
  .updates-preview__item {
    grid-template-columns: 140px 1fr;
    gap: var(--space-4);
    align-items: baseline;
  }
}

@media (min-width: 1024px) {
  .updates-preview__grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
    gap: var(--space-12);
  }
}

/* 悬停反馈用背景提亮（自体位移在边缘会引发 hover↔unhover 抖动循环） */
.updates-preview__item {
  transition: background-color 0.16s var(--ease, ease);
}

html.js .updates-preview__item:hover {
  background-color: rgb(25 26 28 / 3%);
}

html.js [data-theme='dark'] .updates-preview__item:hover {
  background-color: rgb(255 255 255 / 4%);
}
</style>

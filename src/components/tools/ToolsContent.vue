<script setup lang="ts">
import SectionHeader from '@/components/common/SectionHeader.vue'
import EcoStatusBadge from '@/components/common/EcoStatusBadge.vue'
import { ecosystem } from '@/config/ecosystem'
import { useI18n } from '@/locales'
import { getToolRoadmap } from '@/services/provider'

/**
 * Tools · 规划中（Phase 6.2.4）：Coming Soon / Roadmap 页——公开已登记的
 * 工具方向与清单，但全部以「规划中」呈现，不制造任何可用入口。
 * 数据：ecosystem tools 条目（状态/描述）+ provider 路线图（分组 + 已登记
 * 工具，含 HIDDEN——公开的是计划而非能力）。
 */
const roadmap = await getToolRoadmap()

const { t, lt } = useI18n()

const toolsEntry = ecosystem.find((entry) => entry.id === 'tools')

/** 首批口径 = ecosystem tools.description 登记值：SQL / JSON / 编码转换 */
const FIRST_BATCH = new Set(['sql', 'json', 'encoding'])

const groups = roadmap.groups.map((group) => ({
  group,
  tools: roadmap.tools.filter((tool) => tool.group === group.id),
}))
</script>

<template>
  <div class="tools-page">
    <section class="section tools-page__hero">
      <SectionHeader :eyebrow="t.toolsPage.eyebrow" :title="t.toolsPage.title" :level="1">
        <template #action>
          <EcoStatusBadge v-if="toolsEntry" :status="toolsEntry.status" />
        </template>
      </SectionHeader>
      <p class="tools-page__desc">{{ t.toolsPage.desc }}</p>
    </section>

    <section class="section tools-page__principles" :aria-label="t.toolsPage.principlesTitle">
      <p class="mono-label">{{ t.toolsPage.principlesTitle }}</p>
      <ul class="tools-page__principle-list">
        <li v-for="principle in t.toolsPage.principles" :key="principle.label">
          <span class="tools-page__principle-label">{{ principle.label }}</span>
          <span class="tools-page__principle-desc">{{ principle.desc }}</span>
        </li>
      </ul>
    </section>

    <section class="section tools-page__roadmap" :aria-label="t.toolsPage.roadmapTitle">
      <SectionHeader
        :eyebrow="t.toolsPage.roadmapEyebrow"
        :title="t.toolsPage.roadmapTitle"
        :description="t.toolsPage.roadmapDesc"
      />
      <div class="tools-page__groups">
        <section
          v-for="entry in groups"
          :id="entry.group.id"
          :key="entry.group.id"
          class="tools-page__group"
          :aria-label="lt(entry.group.label)"
        >
          <header class="tools-page__group-head">
            <h3 class="tools-page__group-title">{{ lt(entry.group.label) }}</h3>
            <span v-if="FIRST_BATCH.has(entry.group.id)" class="tools-page__batch">
              {{ t.toolsPage.firstBatch }}
            </span>
            <span class="mono-label tools-page__count">{{ entry.tools.length }}</span>
          </header>
          <p class="tools-page__group-desc">{{ lt(entry.group.description) }}</p>
          <ul class="tools-page__tools">
            <li v-for="tool in entry.tools" :key="tool.id" class="tools-page__tool">
              <span class="tools-page__tool-name">{{ tool.name }}</span>
              <span class="tools-page__tool-tagline">{{ lt(tool.tagline) }}</span>
              <span class="tools-page__planned mono-label">{{ t.toolsPage.plannedTag }}</span>
            </li>
          </ul>
        </section>
      </div>
      <p class="mono-label tools-page__note">{{ t.toolsPage.note }}</p>
    </section>
  </div>
</template>

<style scoped>
.tools-page__desc {
  max-width: 68ch;
  font-size: var(--fs-body-l);
  line-height: var(--lh-relaxed);
  color: var(--text-primary);
}

.tools-page__principles {
  border-top: 1px solid var(--border);
}

.tools-page__principle-list {
  display: grid;
  gap: var(--space-3);
}

.tools-page__principle-list li {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: var(--space-3);
  align-items: baseline;
}

.tools-page__principle-label {
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  letter-spacing: 0.06em;
  color: var(--accent);
}

.tools-page__principle-desc {
  color: var(--text-secondary);
  font-size: var(--fs-body-s);
}

.tools-page__groups {
  display: grid;
  gap: var(--space-8);
}

.tools-page__group {
  display: grid;
  gap: var(--space-3);
  padding-top: var(--space-5);
  border-top: 1px solid var(--border);
}

.tools-page__group-head {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.tools-page__group-title {
  font-size: var(--fs-heading-3);
  font-weight: 650;
  letter-spacing: -0.01em;
}

.tools-page__batch {
  padding: 2px var(--space-3);
  border: 1px solid var(--accent);
  border-radius: var(--radius-full);
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  letter-spacing: 0.06em;
  color: var(--accent);
}

.tools-page__count {
  margin-left: auto;
  color: var(--text-tertiary);
}

.tools-page__group-desc {
  color: var(--text-secondary);
  font-size: var(--fs-body-s);
}

.tools-page__tools {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--space-2);
}

.tools-page__tool {
  display: grid;
  gap: var(--space-1);
  padding: var(--space-3) var(--space-4);
  border: 1px dashed var(--border);
  border-radius: var(--radius-md);
}

.tools-page__tool-name {
  font-size: var(--fs-body-s);
  font-weight: 600;
  color: var(--text-primary);
}

.tools-page__tool-tagline {
  font-size: var(--fs-body-s);
  color: var(--text-tertiary);
}

.tools-page__planned {
  justify-self: start;
  padding-top: 2px;
  color: var(--text-tertiary);
}

.tools-page__note {
  margin-top: var(--space-8);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border);
  color: var(--text-tertiary);
}

@media (max-width: 640px) {
  .tools-page__principle-list li {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }
}
</style>

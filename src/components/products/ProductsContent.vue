<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { ArrowUpRight, Check } from 'lucide-vue-next'

import EcoStatusBadge from '@/components/common/EcoStatusBadge.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { useEcosystem } from '@/services/provider'
import { useEcosystemSummary } from '@/composables/useEcosystemSummary'
import { useI18n } from '@/locales'
import type { EcosystemEntry, LocalizedText, ProductStory } from '@/types'

const ecosystem = useEcosystem()

/**
 * 产品生态目录（Phase 6.2.4）：Hero → 目录索引 → 产品分区（Diagram / Blog /
 * Intelligence / Tools / YanXi / Open）。数据单一来源 = ecosystem 配置
 * （W1-C7 起不含母品牌自引用条目 main——总站即本站，不列入目录）：
 * - live/beta 成员渲染外链入口；alpha/planned 只出「建设中」静态标注；
 * - Featured 产品展示 story 能力与技术注脚；tools 展示已登记的规划方向。
 */
const { t, lt, locale } = useI18n()

/** MAIN-CTA-LANG：按产品取具体动作 CTA（无专属动作者走 fallback） */
function ctaOf(entry: EcosystemEntry): string {
  const map = t.value.products.ctaByProduct as Record<string, string | undefined>
  return map[entry.id] ?? t.value.products.ctaFallback
}

interface CatalogSection {
  entry: EcosystemEntry
  story: ProductStory | undefined
  roadmap: LocalizedText[] | undefined
}

const sections: CatalogSection[] = ecosystem.map((entry) => ({
  entry,
  story: entry.story,
  roadmap: entry.roadmap,
}))

/** 生态状态汇总行（与首页 Hero 同一 composable，唯一口径） */
const { line: summaryLine } = useEcosystemSummary()

// Structured data: SoftwareApplication for catalog products with a real entry
// URL only (alpha/planned members carry no fake entry point).
const appsJsonLd = JSON.stringify(
  sections
    .filter(({ entry }) => entry.url !== null)
    .map(({ entry }) => ({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: entry.name,
      url: entry.url,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      inLanguage: locale.value,
      description: lt(entry.description),
    })),
)

useHead({
  script: [{ type: 'application/ld+json', innerHTML: appsJsonLd }],
})
</script>

<template>
  <div class="catalog">
    <section class="section catalog__hero">
      <SectionHeader
        :eyebrow="t.products.eyebrow"
        :title="t.products.title"
        :description="t.products.desc"
        :level="1"
      />
      <p class="mono-label catalog__summary">{{ summaryLine }}</p>
    </section>

    <section class="section catalog__toc-section" :aria-label="t.products.tocTitle">
      <SectionHeader
        :eyebrow="t.products.tocEyebrow"
        :title="t.products.tocTitle"
        :description="t.products.tocDesc"
      />
      <ol class="catalog__toc">
        <li v-for="(section, index) in sections" :key="section.entry.id">
          <a :href="`#${section.entry.id}`" class="catalog__toc-link">
            <span class="mono-label catalog__toc-order">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <span class="catalog__toc-name">{{ section.entry.name }}</span>
            <span class="catalog__toc-tagline">{{ lt(section.entry.tagline) }}</span>
            <EcoStatusBadge :status="section.entry.status" />
          </a>
        </li>
      </ol>
    </section>

    <article
      v-for="(section, index) in sections"
      :id="section.entry.id"
      :key="section.entry.id"
      class="section catalog__product"
      :aria-label="section.entry.name"
    >
      <header class="catalog__head">
        <p class="mono-label catalog__index">
          {{ String(index + 1).padStart(2, '0') }} · {{ section.entry.shortName }}
        </p>
        <div class="catalog__title-row">
          <h2 class="catalog__name">{{ section.entry.name }}</h2>
          <EcoStatusBadge :status="section.entry.status" />
        </div>
        <p class="catalog__position">
          <span class="mono-label catalog__position-label">{{ t.products.positionLabel }}</span>
          {{ lt(section.entry.tagline) }}
        </p>
        <p class="catalog__desc">{{ lt(section.entry.description) }}</p>
      </header>

      <div class="catalog__body">
        <div v-if="section.story" class="catalog__block">
          <p class="mono-label catalog__label">{{ t.products.capabilitiesLabel }}</p>
          <ul class="catalog__list">
            <li v-for="capability in section.story.capabilities" :key="capability.zhCN">
              <Check :size="14" aria-hidden="true" />
              <span>{{ lt(capability) }}</span>
            </li>
          </ul>
        </div>

        <div v-else-if="section.roadmap" class="catalog__block">
          <p class="mono-label catalog__label">{{ t.products.roadmapLabel }}</p>
          <ul class="catalog__list">
            <li v-for="item in section.roadmap" :key="item.zhCN">
              <Check :size="14" aria-hidden="true" />
              <span>{{ lt(item) }}</span>
            </li>
          </ul>
        </div>

        <div v-if="section.story" class="catalog__block">
          <p class="mono-label catalog__label">{{ t.products.techNotesLabel }}</p>
          <ul class="catalog__notes">
            <li v-for="note in section.story.techNotes" :key="note.zhCN" class="mono-label">
              {{ lt(note) }}
            </li>
          </ul>
        </div>
      </div>

      <footer class="catalog__entry">
        <a
          v-if="section.entry.url"
          :href="section.entry.url"
          class="catalog__visit"
          target="_blank"
          rel="noopener noreferrer"
        >
          <!-- MAIN-CTA-LANG：按产品给具体动作文案 -->
          {{ ctaOf(section.entry) }}
          <ArrowUpRight :size="14" aria-hidden="true" />
        </a>
        <span v-else class="catalog__noentry">{{ t.products.noEntry }}</span>
      </footer>
    </article>
  </div>
</template>

<style scoped>
.catalog__summary::before {
  content: '';
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: var(--space-2);
  border-radius: var(--radius-full);
  background: var(--status-online);
  vertical-align: 1px;
}

/* 目录索引：轨道行式（与首页 S2 同构，非卡片网格） */
.catalog__toc {
  display: grid;
}

.catalog__toc-link {
  display: grid;
  grid-template-columns: 32px minmax(0, 5fr) minmax(0, 6fr) auto;
  align-items: center;
  gap: var(--space-3);
  padding-block: var(--space-4);
  border-top: 1px solid var(--border);
  text-decoration: none;
  transition: padding-left var(--dur-fast) var(--ease);
}

.catalog__toc li:last-child .catalog__toc-link {
  border-bottom: 1px solid var(--border);
}

.catalog__toc-link:hover,
.catalog__toc-link:focus-visible {
  padding-left: var(--space-2);
}

.catalog__toc-order {
  color: var(--text-tertiary);
}

.catalog__toc-name {
  font-weight: 650;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}

.catalog__toc-link:hover .catalog__toc-name,
.catalog__toc-link:focus-visible .catalog__toc-name {
  color: var(--accent);
}

.catalog__toc-tagline {
  font-size: var(--fs-body-s);
  color: var(--text-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 产品分区：叙事区块，非卡片 */
.catalog__product {
  display: grid;
  gap: var(--space-6);
  border-top: 1px solid var(--border);
  scroll-margin-top: 96px;
}

.catalog__head {
  display: grid;
  gap: var(--space-3);
}

.catalog__index {
  color: var(--accent);
}

.catalog__title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
}

.catalog__name {
  font-size: var(--fs-display-l);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.catalog__position {
  font-size: var(--fs-body-l);
  font-weight: 550;
  color: var(--text-primary);
}

.catalog__position-label {
  color: var(--text-tertiary);
  margin-right: var(--space-2);
}

.catalog__desc {
  max-width: 68ch;
  color: var(--text-secondary);
}

.catalog__body {
  display: grid;
  gap: var(--space-6);
}

.catalog__label {
  margin-bottom: var(--space-3);
  color: var(--text-tertiary);
}

.catalog__list {
  display: grid;
  gap: var(--space-2);
  max-width: 72ch;
}

.catalog__list li {
  display: flex;
  gap: var(--space-2);
  align-items: baseline;
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.catalog__list svg {
  color: var(--accent);
  flex-shrink: 0;
  transform: translateY(2px);
}

.catalog__notes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  max-width: 72ch;
  padding-top: var(--space-2);
  border-top: 1px dashed var(--border);
}

.catalog__notes li {
  color: var(--text-tertiary);
}

.catalog__entry {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border);
}

.catalog__visit {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-2) var(--space-5);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-full);
  font-size: var(--fs-body-s);
  font-weight: 550;
  color: var(--text-primary);
  text-decoration: none;
  transition:
    border-color var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease),
    gap var(--dur-fast) var(--ease);
}

.catalog__visit:hover,
.catalog__visit:focus-visible {
  border-color: var(--accent);
  color: var(--accent);
  gap: var(--space-2);
}

.catalog__noentry {
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  letter-spacing: 0.06em;
  color: var(--text-tertiary);
}

@media (min-width: 1024px) {
  .catalog__body {
    grid-template-columns: minmax(0, 1fr);
  }

  .catalog__product {
    gap: var(--space-8);
  }
}

@media (max-width: 767px) {
  .catalog__toc-link {
    grid-template-columns: 32px minmax(0, 1fr) auto;
  }

  .catalog__toc-tagline {
    display: none;
  }
}
</style>

/* 前台体验：目录条目整卡可点（stretched link——访问链接 ::after 铺满整个条目） */ .catalog__product
{ position: relative; } .catalog__visit { position: static; } .catalog__visit::after { content: '';
position: absolute; inset: 0; }

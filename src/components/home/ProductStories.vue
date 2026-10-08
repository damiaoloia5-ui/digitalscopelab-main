<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { computed } from 'vue'

import BaseButton from '@/components/common/BaseButton.vue'
import EcoStatusBadge from '@/components/common/EcoStatusBadge.vue'
import { useEcosystem } from '@/services/provider'
import { useI18n } from '@/locales'
import type { EcosystemEntry, ProductStory } from '@/types'

const ecosystem = useEcosystem()

/**
 * 产品故事（Phase 6.2.2 S3 / 6.6.2 视觉升级）：四个 Featured 产品的
 * 纵向大区块叙事——问题 → 方案 → 能力 → 技术注脚，交替左右构图。
 * 每个故事配一张真实产品界面视觉（phase66 截图裁切），以同一版式系统
 * 呈现不同性格：Blog=纸面、Diagram=画布、Intelligence=终端、YanXi=答题卡。
 */
const { t, lt } = useI18n()

const featured = computed(() =>
  ecosystem.filter(
    (entry): entry is EcosystemEntry & { story: ProductStory } =>
      entry.story !== undefined && entry.featured !== false,
  ),
)

const ctaLabelFor = (entry: EcosystemEntry): string => {
  if (entry.id === 'blog') return t.value.cta.readBlog
  const ecoCta = (t.value.home.ecosystem.ctaByProduct as Record<string, string | undefined>)[
    entry.id
  ]
  return ecoCta ?? t.value.home.story.readStory
}

/** 真实界面视觉：图片与性格化边框按产品映射（图片来源 phase66 实拍截取） */
interface StoryVisual {
  src: string
  width: number
  height: number
  altKey: 'storyAltBlog' | 'storyAltDiagram' | 'storyAltIntelligence' | 'storyAltYanxi'
  tag: string
}

const visuals: Record<string, StoryVisual> = {
  blog: {
    src: '/brand/story-blog.webp',
    width: 1000,
    height: 574,
    altKey: 'storyAltBlog',
    tag: 'Article · Typography',
  },
  diagram: {
    src: '/brand/story-diagram.webp',
    width: 680,
    height: 214,
    altKey: 'storyAltDiagram',
    tag: 'SQL → ER · Canvas',
  },
  intelligence: {
    src: '/brand/story-intel.webp',
    width: 980,
    height: 555,
    altKey: 'storyAltIntelligence',
    tag: 'Signals · Terminal',
  },
  yanxi: {
    src: '/brand/story-yanxi.webp',
    width: 1000,
    height: 527,
    altKey: 'storyAltYanxi',
    tag: 'Exam · Answer Card',
  },
}
</script>

<template>
  <div class="stories" :aria-label="t.home.story.eyebrow">
    <article
      v-for="(entry, index) in featured"
      :key="entry.id"
      class="story reveal"
      :class="[index % 2 === 1 ? 'story--flip' : undefined, `story--${entry.id}`]"
      :data-reveal="index % 2 === 1 ? 'right' : 'left'"
      :aria-label="entry.name"
    >
      <div class="story__head">
        <p class="mono-label story__index">
          {{ String(index + 1).padStart(2, '0') }} · {{ entry.shortName }}
        </p>
        <h3 class="story__name">{{ entry.name }}</h3>
        <p class="story__tagline">{{ lt(entry.tagline) }}</p>
      </div>

      <figure
        v-if="visuals[entry.id]"
        class="story__visual reveal"
        :class="`story__visual--${entry.id}`"
        data-reveal="scale"
      >
        <span class="mono-label story__visual-tag" aria-hidden="true">
          {{ visuals[entry.id]!.tag }}
        </span>
        <img
          :src="visuals[entry.id]!.src"
          :alt="t.home.story[visuals[entry.id]!.altKey]"
          :width="visuals[entry.id]!.width"
          :height="visuals[entry.id]!.height"
          loading="lazy"
          decoding="async"
        />
        <figcaption class="mono-label story__visual-caption">
          {{ t.home.story.shotLabel }}
        </figcaption>
      </figure>

      <div class="story__body">
        <dl class="story__narrative">
          <div class="story__row">
            <dt class="mono-label">{{ t.home.story.problemLabel }}</dt>
            <dd>{{ lt(entry.story.problem) }}</dd>
          </div>
          <div class="story__row">
            <dt class="mono-label">{{ t.home.story.solutionLabel }}</dt>
            <dd>{{ lt(entry.story.solution) }}</dd>
          </div>
        </dl>

        <ul class="story__capabilities">
          <li v-for="capability in entry.story.capabilities" :key="capability.zhCN">
            <Check :size="14" aria-hidden="true" />
            <span>{{ lt(capability) }}</span>
          </li>
        </ul>

        <ul class="story__notes">
          <li v-for="note in entry.story.techNotes" :key="note.zhCN" class="mono-label">
            {{ lt(note) }}
          </li>
        </ul>

        <div class="story__footer">
          <BaseButton v-if="entry.url" variant="primary" :href="entry.url">
            {{ ctaLabelFor(entry) }} ↗
          </BaseButton>
          <span v-else class="mono-label story__noentry">{{ t.home.ecosystem.noEntry }}</span>
          <EcoStatusBadge :status="entry.status" />
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
.stories {
  display: grid;
  gap: var(--section-pad);
}

.story {
  display: grid;
  gap: var(--space-8);
  align-items: center;
  position: relative;
}

.story__head,
.story__body .story__content,
.story__body {
  min-width: 0;
}

.story__head {
  display: grid;
  gap: var(--space-4);
}

.story__index {
  color: var(--accent);
}

.story__name {
  font-size: var(--fs-display-l);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.story__tagline {
  font-size: var(--fs-body-l);
  font-weight: 550;
  color: var(--text-primary);
}

.story__body {
  display: grid;
  gap: var(--space-4);
}

.story__narrative {
  display: grid;
  gap: var(--space-4);
  margin: var(--space-2) 0;
}

.story__row {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: var(--space-3);
}

.story__row dt {
  color: var(--text-tertiary);
  padding-top: 2px;
}

.story__row dd {
  color: var(--text-secondary);
  max-width: 58ch;
}

.story__capabilities {
  display: grid;
  gap: var(--space-2);
}

.story__capabilities li {
  display: flex;
  gap: var(--space-2);
  align-items: baseline;
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.story__capabilities svg {
  color: var(--accent);
  flex-shrink: 0;
  transform: translateY(2px);
}

.story__notes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  padding: var(--space-3) 0;
  border-top: 1px dashed var(--border);
}

.story__notes li {
  color: var(--text-tertiary);
}

.story__footer {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.story__noentry {
  color: var(--text-tertiary);
}

/* ---- 真实界面视觉（6.6.3 去卡片化）：同一版式系统，三种性格 ----
   Blog=出版 spread（顶部短规线+无框图）、Diagram=画布（网格底纹出血垫层）、
   Intelligence=终端（窗口圆点条直接压在图上）。不再使用完整 box 轮廓。 */
.story__visual {
  position: relative;
  display: grid;
  gap: var(--space-2);
  margin: 0;
  min-width: 0;
}

.story__visual img {
  display: block;
  width: 100%;
  height: auto;
}

.story__visual-tag {
  color: var(--text-tertiary);
}

.story__visual-caption {
  color: var(--text-tertiary);
}

/* Blog = 出版 spread：无框，顶部短规线 + 轻投影 */
.story__visual--blog {
  padding: 0;
}

.story__visual--blog::before {
  content: '';
  width: 48px;
  height: 2px;
  margin-bottom: var(--space-2);
  background: var(--accent);
}

.story__visual--blog img {
  border-radius: 3px;
  filter: drop-shadow(0 10px 26px rgb(25 26 28 / 0.13));
}

/* Diagram = 画布：点阵网格作为偏移出血垫层（无外框），图纸本身保留细边 */
.story__visual--diagram {
  padding: 0;
}

.story__visual--diagram::after {
  content: '';
  position: absolute;
  inset: var(--space-6) calc(-1 * var(--space-4)) calc(-1 * var(--space-3)) var(--space-8);
  z-index: -1;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 22px 22px;
  border-radius: 2px;
}

.story__visual--diagram img {
  position: relative;
  z-index: 1;
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-sm);
}

/* Intelligence = 终端：圆点窗口条直接压在图顶，无完整外框 */
.story__visual--intelligence {
  padding: 0;
}

.story__visual--intelligence::before {
  content: '';
  display: flex;
  width: 8px;
  height: 8px;
  margin-bottom: var(--space-2);
  border-radius: var(--radius-full);
  background: var(--status-offline);
  box-shadow:
    14px 0 0 var(--accent-fill),
    28px 0 0 var(--status-online);
}

.story__visual--intelligence img {
  border-radius: var(--radius-sm) var(--radius-sm) 2px 2px;
  filter: drop-shadow(0 10px 26px rgb(25 26 28 / 0.13));
}

/* YanXi = 答题卡：纸面卡片，左侧竖规线 + 细边 + 轻投影（题目卷面感） */
.story__visual--yanxi {
  padding: 0;
}

.story__visual--yanxi::before {
  content: '';
  position: absolute;
  top: var(--space-2);
  bottom: var(--space-5);
  left: calc(-1 * var(--space-4));
  width: 3px;
  border-radius: var(--radius-full);
  background: var(--accent-fill);
}

.story__visual--yanxi img {
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-sm);
}

@media (min-width: 1024px) {
  .story {
    grid-template:
      'head visual' auto
      'body visual' 1fr
      / minmax(0, 7fr) minmax(0, 5fr);
    gap: var(--space-8) var(--space-16);
  }

  .story--flip {
    grid-template:
      'visual head' auto
      'visual body' 1fr
      / minmax(0, 5fr) minmax(0, 7fr);
  }
}

@media (max-width: 1023px) {
  .story__row {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }
}

/* 悬停提升作用于子元素（.story 自身边界不动——自体 transform 在边缘
   会引发 hover↔unhover 抖动循环） */
html.js .story > * {
  transition: transform 0.18s var(--ease-spring, ease);
}

html.js .story:hover > * {
  transform: translateY(-2px);
}

/* 前台体验：叙事块整卡可点（stretched link——入口按钮 ::after 铺满 .story） */
.story a.base-button {
  position: static;
}

.story a.base-button::after {
  content: '';
  position: absolute;
  inset: 0;
}
</style>

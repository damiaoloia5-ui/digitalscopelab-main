<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { computed } from 'vue'

import EcoStatusBadge from '@/components/common/EcoStatusBadge.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { useEcosystem } from '@/services/provider'
import { useI18n } from '@/locales'
import type { EcosystemEntry, EcosystemGroup } from '@/types'

const ecosystem = useEcosystem()

/**
 * 生态总览（Phase 6.2.2 S2 / 6.6.3 去板块化 / W1-C7 三分组）：
 * 按 Products / Learning / Labs 三分组渲染（labs 为诚实空态——首批实验项目
 * 经 DigitalScope Open 发布后入列）；左轨贯穿连接成员。
 * 反卡片网格：以行、轨道、留白与内容层级组织信息；
 * 状态/入口全部来自数据，未上线（url=null）只给「建设中」静态标注。
 * W1-C7：母品牌自引用卡（main）已移除——门户自身的故事由 Hero 与区块导语承担。
 */
const { t, lt } = useI18n()

const isPrimary = (entry: EcosystemEntry) =>
  entry.id === 'blog' ||
  entry.id === 'diagram' ||
  entry.id === 'intelligence' ||
  entry.id === 'tools' ||
  entry.id === 'yanxi'

/** MAIN-CTA-LANG：按产品取具体动作 CTA（无专属动作者走 fallback） */
function ctaOf(entry: EcosystemEntry): string {
  const map = t.value.home.ecosystem.ctaByProduct as Record<string, string | undefined>
  return map[entry.id] ?? t.value.home.ecosystem.ctaFallback
}

/** 主成员真实界面片段（上线前精截轮换：1280×800 视口全页实拍，统一 16:10
    比例——窄屏不再退化成细条，与 Hero/Story 使用不同页面区域） */
const FRAGMENTS: Record<
  string,
  {
    src: string
    width: number
    height: number
    altKey:
      | 'overviewAltBlog'
      | 'overviewAltDiagram'
      | 'overviewAltIntelligence'
      | 'overviewAltTools'
      | 'overviewAltYanxi'
  }
> = {
  blog: {
    src: '/brand/overview-blog.webp',
    width: 1080,
    height: 675,
    altKey: 'overviewAltBlog',
  },
  diagram: {
    src: '/brand/overview-diagram.webp',
    width: 1080,
    height: 675,
    altKey: 'overviewAltDiagram',
  },
  intelligence: {
    src: '/brand/overview-intel.webp',
    width: 1080,
    height: 675,
    altKey: 'overviewAltIntelligence',
  },
  tools: {
    src: '/brand/overview-tools.webp',
    width: 1080,
    height: 675,
    altKey: 'overviewAltTools',
  },
  yanxi: {
    src: '/brand/overview-yanxi.webp',
    width: 1280,
    height: 800,
    altKey: 'overviewAltYanxi',
  },
}

const GROUP_ORDER: readonly EcosystemGroup[] = ['products', 'learning', 'labs']

/** 三分组视图模型：products/learning/labs（labs 当前为空——诚实空态）；
 *  序号跨组连续（01-06），未来 labs 条目入列自动延续编号 */
const groups = computed(() => {
  let order = 0
  return GROUP_ORDER.map((group) => {
    const members = ecosystem
      .filter((entry) => (entry.group ?? 'products') === group)
      .map((entry) => ({
        entry,
        index: order++,
        primary: isPrimary(entry),
        fragment: FRAGMENTS[entry.id] ?? null,
      }))
    const label =
      group === 'products'
        ? t.value.home.ecosystem.groupProducts
        : group === 'learning'
          ? t.value.home.ecosystem.groupLearning
          : t.value.home.ecosystem.groupLabs
    return { key: group, label, members }
  })
})

/** Labs 空态的 Open 外链（诚实指引，非假入口） */
const openEntry = computed(() => ecosystem.find((entry) => entry.id === 'open'))
</script>

<template>
  <section class="eco-overview reveal" :aria-label="t.home.ecosystem.title">
    <SectionHeader
      :eyebrow="t.home.ecosystem.eyebrow"
      :title="t.home.ecosystem.title"
      :description="t.home.ecosystem.desc"
    />

    <div v-for="group in groups" :key="group.key" class="eco-overview__group">
      <p class="eco-overview__group-label mono-label" aria-hidden="true">{{ group.label }}</p>

      <ol v-if="group.members.length > 0" class="eco-overview__track">
        <li
          v-for="{ entry, index, primary, fragment } in group.members"
          :key="entry.id"
          class="eco-overview__node reveal"
          :class="primary ? 'eco-overview__node--primary' : 'eco-overview__node--supporting'"
          :data-reveal="index % 2 === 0 ? 'left' : 'right'"
          :style="{ '--stagger-i': index }"
        >
          <span
            class="eco-overview__rail"
            :data-last="index === ecosystem.length - 1"
            aria-hidden="true"
          >
            <span
              class="eco-overview__dot"
              :class="{ 'dot-breathe': entry.status === 'live' }"
              :data-status="entry.status"
              :data-primary="primary"
            />
          </span>

          <div class="eco-overview__main">
            <!-- 主成员：编号 + 名称大字级 + tagline + 描述 + 真实片段 -->
            <template v-if="primary">
              <div class="eco-overview__head">
                <span class="mono-label eco-overview__order">{{
                  String(index + 1).padStart(2, '0')
                }}</span>
                <h3 class="eco-overview__name">{{ entry.name }}</h3>
                <span class="eco-overview__tagline">{{ lt(entry.tagline) }}</span>
              </div>
              <div class="eco-overview__body">
                <p class="eco-overview__desc">{{ lt(entry.description) }}</p>
                <figure v-if="fragment" class="eco-overview__fragment">
                  <img
                    :src="fragment.src"
                    :alt="t.home.ecosystem[fragment.altKey]"
                    :width="fragment.width"
                    :height="fragment.height"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
            </template>

            <!-- 辅助成员：轻量两行（定位 + 简介），不与主成员抢层级但保留介绍 -->
            <template v-else>
              <div class="eco-overview__head eco-overview__head--supporting">
                <span class="mono-label eco-overview__order">{{
                  String(index + 1).padStart(2, '0')
                }}</span>
                <h3 class="eco-overview__name eco-overview__name--supporting">{{ entry.name }}</h3>
                <span class="eco-overview__tagline eco-overview__tagline--supporting">{{
                  lt(entry.tagline)
                }}</span>
              </div>
              <p class="eco-overview__desc eco-overview__desc--supporting">
                {{ lt(entry.description) }}
              </p>
            </template>
          </div>

          <div class="eco-overview__side" :data-primary="primary">
            <EcoStatusBadge :status="entry.status" />
            <a
              v-if="entry.url"
              :href="entry.url"
              class="eco-overview__enter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <!-- MAIN-CTA-LANG：按产品给具体动作文案（单字「进入」已消灭） -->
              {{ ctaOf(entry) }}
              <ArrowUpRight :size="14" aria-hidden="true" />
            </a>
            <span v-else class="eco-overview__enter eco-overview__enter--muted">
              {{ t.home.ecosystem.noEntry }}
            </span>
          </div>
        </li>
      </ol>

      <!-- Labs 诚实空态：没有 Beta 准入项目前不渲染假卡片（铁律 7 同源纪律） -->
      <p v-else class="eco-overview__labs-empty">
        {{ t.home.ecosystem.labsEmpty }}
        <a
          v-if="openEntry?.url"
          :href="openEntry.url"
          target="_blank"
          rel="noopener noreferrer"
          class="eco-overview__labs-link"
        >
          {{ t.home.ecosystem.ctaByProduct.open }}
          <ArrowUpRight :size="13" aria-hidden="true" />
        </a>
      </p>
    </div>
  </section>
</template>

<style scoped>
/* W1-C7 三分组：组标签行（mono 小标 + 延伸细线），组间留白分层 */
.eco-overview__group {
  margin-top: var(--space-10);
}

.eco-overview__group:first-of-type {
  margin-top: 0;
}

.eco-overview__group-label {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  color: var(--text-tertiary);
}

.eco-overview__group-label::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}

/* Labs 诚实空态：轻文本 + Open 外链指引（不渲染假卡片） */
.eco-overview__labs-empty {
  padding-block: var(--space-4);
  color: var(--text-tertiary);
  font-size: var(--fs-body-s);
}

.eco-overview__labs-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  margin-left: var(--space-1);
  color: var(--accent);
  text-decoration: none;
  font-weight: 550;
}

.eco-overview__labs-link:hover :deep(svg) {
  transform: translateX(2px);
}

.eco-overview__labs-link :deep(svg) {
  transition: transform var(--dur-fast) var(--ease);
}

.eco-overview__track {
  display: grid;
}

.eco-overview__node {
  position: relative;
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: var(--space-3) var(--space-4);
  padding-block: var(--space-5);
  border-top: 1px solid var(--border);
  /* 轨道行级入场节奏（随 .reveal.is-revealed 的 transition 生效） */
  transition-delay: calc(var(--stagger-i, 0) * 60ms);
}

.eco-overview__node:last-child {
  border-bottom: 1px solid var(--border);
}

/* 辅助成员更紧凑，弱化存在感 */
.eco-overview__node--supporting {
  padding-block: var(--space-4);
}

.eco-overview__node--primary {
  padding-block: var(--space-7);
}

/* 左侧轨道：点 + 贯穿线 */
.eco-overview__rail {
  position: relative;
  display: flex;
  justify-content: center;
  padding-top: var(--space-2);
}

.eco-overview__rail::before {
  content: '';
  position: absolute;
  top: calc(var(--space-2) + 10px);
  bottom: calc(-1 * var(--space-5) - 1px);
  width: 1px;
  background: var(--border);
}

.eco-overview__node:last-child .eco-overview__rail::before {
  display: none;
}

.eco-overview__dot {
  position: relative;
  z-index: 1;
  width: 10px;
  height: 10px;
  border-radius: var(--radius-full);
  background: var(--bg);
  border: 2px solid var(--text-tertiary);
}

.eco-overview__dot[data-status='live'] {
  border-color: var(--status-online);
  background: var(--status-online);
}

.eco-overview__dot[data-status='beta'] {
  border-color: var(--status-beta);
}

.eco-overview__dot[data-status='alpha'] {
  border-color: var(--status-development);
}

/* 主成员节点稍大（视觉权重） */
.eco-overview__dot[data-primary='true'] {
  width: 12px;
  height: 12px;
}

.eco-overview__main {
  display: grid;
  gap: var(--space-2);
  min-width: 0;
}

.eco-overview__head {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.eco-overview__order {
  color: var(--text-tertiary);
}

/* 主成员名称：明显大字级 */
.eco-overview__name {
  font-size: var(--fs-heading-1);
  font-weight: 700;
  letter-spacing: -0.015em;
}

.eco-overview__tagline {
  color: var(--text-secondary);
  font-weight: 550;
  font-size: var(--fs-body-s);
}

.eco-overview__body {
  display: grid;
  gap: var(--space-4);
}

.eco-overview__desc {
  color: var(--text-secondary);
  max-width: 58ch;
  font-size: var(--fs-body-s);
}

/* 辅助成员简介：更小一号、弱化，但不缺席（上线前人工查验 #2） */
.eco-overview__desc--supporting {
  font-size: var(--fs-caption, 13px);
  max-width: 64ch;
  color: var(--text-tertiary);
}

/* 真实界面片段：无边框、轻投影，直接落在版面上（去卡片化）。
   Phase 6.6.4：主成员行 hover 时片段轻微上浮（可感知的链接预反馈） */
.eco-overview__fragment {
  margin: 0;
  max-width: min(100%, 480px);
}

.eco-overview__fragment img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 3px;
  filter: drop-shadow(0 8px 22px rgb(25 26 28 / 0.12));
  transition: transform var(--dur-base) var(--ease);
}

.eco-overview__node--primary:hover .eco-overview__fragment img {
  transform: translateY(-2px);
}

/* 辅助成员：名称回到正文级，颜色退后 */
.eco-overview__name--supporting {
  font-size: var(--fs-body);
  font-weight: 600;
  color: var(--text-secondary);
}

.eco-overview__tagline--supporting {
  color: var(--text-tertiary);
  font-weight: 450;
}

.eco-overview__side {
  grid-column: 2;
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding-top: var(--space-1);
}

/* 整行可点：CTA 链接的 ::after 铺满整行（stretched link——无嵌套锚点，
   键盘焦点仍落在真实链接上）；有入口的行悬停给底色反馈 */
.eco-overview__enter:not(.eco-overview__enter--muted) {
  position: static;
}

.eco-overview__enter:not(.eco-overview__enter--muted)::after {
  content: '';
  position: absolute;
  inset: 0;
}

.eco-overview__node:has(.eco-overview__enter:not(.eco-overview__enter--muted):hover) {
  background-color: rgb(25 26 28 / 3%);
}

[data-theme='dark']
  .eco-overview__node:has(.eco-overview__enter:not(.eco-overview__enter--muted):hover) {
  background-color: rgb(255 255 255 / 4%);
}

.eco-overview__enter {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--fs-body-s);
  font-weight: 550;
  color: var(--accent);
  text-decoration: none;
}

/* 悬停反馈只动箭头（transform 不改布局，杜绝边缘抖动循环） */
.eco-overview__enter:hover :deep(svg) {
  transform: translateX(2px);
}

.eco-overview__enter :deep(svg) {
  transition: transform var(--dur-fast) var(--ease);
}

.eco-overview__enter--muted {
  color: var(--text-tertiary);
  cursor: default;
}

@media (min-width: 1024px) {
  /* 查验 #1：侧栏与片段不再写死像素区间——clamp 随视口伸缩，
     任何窗口宽度下不越界、不挤压正文 */
  .eco-overview__node {
    grid-template-columns: 24px minmax(0, 1fr) clamp(200px, 22vw, 280px);
    gap: var(--space-4) var(--space-8);
    padding-block: var(--space-7);
  }

  /* 主成员正文：描述与片段并排（描述左、片段右），开放分栏而非盒子 */
  .eco-overview__node--primary .eco-overview__body {
    grid-template-columns: minmax(0, 1fr) clamp(220px, 26vw, 340px);
    gap: var(--space-8);
    align-items: start;
  }

  .eco-overview__fragment {
    max-width: 100%;
    justify-self: end;
  }

  .eco-overview__side {
    grid-column: 3;
    flex-direction: row-reverse;
    justify-content: space-between;
    align-self: start;
    padding-top: var(--space-1);
  }

  .eco-overview__rail::before {
    bottom: calc(-1 * var(--space-7) - 1px);
  }
}
</style>

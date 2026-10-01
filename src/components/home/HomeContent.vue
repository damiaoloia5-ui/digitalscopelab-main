<script setup lang="ts">
import { ref } from 'vue'

import EcosystemOverview from '@/components/home/EcosystemOverview.vue'
import HeroSection from '@/components/home/HeroSection.vue'
import ProductStories from '@/components/home/ProductStories.vue'
import UpdatesPreview from '@/components/home/UpdatesPreview.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useI18n } from '@/locales'
import { getUpdates } from '@/services/provider'
import { latestUpdates } from '@/utils/collection'

/**
 * 首页五段结构：S1 Hero（生态定位+双 CTA）→ S2 Ecosystem Overview（产品轨道）→
 * S3 Product Stories（三 Featured 叙事）→ S4 Updates（生态动态）→ S5 Footer。
 * 原「建设历程」段（ADR 计数/测试基线等开发者内容）已按面向用户原则移除
 * （用户边界审查 2026-09-30）；ecosystem 为本地事实数据，services/updates
 * 走 provider 边界（CMS 双源不变）。
 */

// Async setup + Suspense: vite-ssg awaits these during prerendering, so the
// static HTML ships fully populated; on the client they resolve instantly.
// Phase 6.2.5：services 模型已收编——Hero 状态行走 ecosystem（useEcosystemSummary）。
const updateList = await getUpdates()

const { t } = useI18n()

/** 时间线取最新 5 条（发布/里程碑 + devlog 混排，组件内分流到博客轨道） */
const latest = latestUpdates(updateList, 5)

const root = ref<HTMLElement | null>(null)
useScrollReveal(root)
</script>

<template>
  <div ref="root">
    <HeroSection />

    <div class="container home-body">
      <section class="section home-section cv-auto" :aria-label="t.home.ecosystem.title">
        <EcosystemOverview />
      </section>

      <section class="section home-section cv-auto" :aria-label="t.home.story.eyebrow">
        <ProductStories />
      </section>

      <section class="section home-section cv-auto" :aria-label="t.home.updates.title">
        <UpdatesPreview :updates="latest" />
      </section>
    </div>
  </div>
</template>

<style scoped>
/* Phase 6.6.3：首页段落节奏收紧——section 之间是连续的版面流，
   而不是每段都像「新的一页」（保留呼吸，但减少断层感）。 */
.home-section {
  padding-block: clamp(3.25rem, 2.25rem + 3.2vw, 5.5rem);
}
</style>

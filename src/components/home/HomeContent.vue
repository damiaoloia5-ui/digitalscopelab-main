<script setup lang="ts">
import { ref } from 'vue'

import AboutBand from '@/components/home/AboutBand.vue'
import HeroSection from '@/components/home/HeroSection.vue'
import LabStrip from '@/components/home/LabStrip.vue'
import ProductMatrix from '@/components/home/ProductMatrix.vue'
import ProductSpotlight from '@/components/home/ProductSpotlight.vue'
import ToolStrip from '@/components/home/ToolStrip.vue'
import UpdatesPreview from '@/components/home/UpdatesPreview.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useI18n } from '@/locales'
import { getServices, getToolGroups, getTools, getUpdates } from '@/services/provider'
import { countByStatus, latestUpdates, sortServices } from '@/utils/collection'

// Async setup + Suspense: vite-ssg awaits these during prerendering, so the
// static HTML ships fully populated; on the client they resolve instantly.
const [serviceList, toolList, groupList, updateList] = await Promise.all([
  getServices(),
  getTools(),
  getToolGroups(),
  getUpdates(),
])

const { t } = useI18n()

const spotlight = sortServices(serviceList.filter((s) => s.featured))[0]
const matrix = serviceList.filter((s) => s.id !== spotlight?.id)

const counts = countByStatus(serviceList)
const summary = {
  total: serviceList.length,
  online: counts.online,
  beta: counts.beta,
  development: counts.development,
}

const groupsWithCounts = groupList.map((group) => ({
  group,
  count: toolList.filter((tool) => tool.group === group.id).length,
}))

const latest = latestUpdates(updateList, 3)

const root = ref<HTMLElement | null>(null)
useScrollReveal(root)
</script>

<template>
  <div ref="root">
    <HeroSection :summary="summary" />

    <div class="container home-body">
      <section v-if="spotlight" class="section" :aria-label="t.home.spotlightEyebrow">
        <ProductSpotlight :service="spotlight" />
      </section>

      <section class="section cv-auto" :aria-label="t.home.matrix.title">
        <ProductMatrix :services="matrix" />
      </section>

      <section class="section cv-auto" :aria-label="t.home.tools.title">
        <ToolStrip :groups="groupsWithCounts" />
      </section>

      <section class="section cv-auto" :aria-label="t.home.lab.title">
        <LabStrip />
      </section>

      <section class="section cv-auto" :aria-label="t.home.updates.title">
        <UpdatesPreview :updates="latest" />
      </section>
    </div>

    <AboutBand />
  </div>
</template>

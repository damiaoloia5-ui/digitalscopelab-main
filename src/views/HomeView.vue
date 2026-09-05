<script setup lang="ts">
import { siteConfig } from '@/config/site'
import BaseButton from '@/components/common/BaseButton.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'
import TagPill from '@/components/common/TagPill.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import ThemeToggle from '@/components/common/ThemeToggle.vue'
import type { ServiceStatus } from '@/types'

// Temporary verification page — replaced by the real homepage in Phase 5.
const ALL_STATUSES: readonly ServiceStatus[] = [
  'online',
  'beta',
  'development',
  'maintenance',
  'offline',
]
</script>

<template>
  <main class="verify">
    <p class="mono-label">Phase 2 · Design System Verification</p>
    <h1 class="verify__title">{{ siteConfig.name }}</h1>
    <p class="verify__slogan">{{ siteConfig.slogan }}</p>

    <div class="verify__block">
      <SectionHeader
        eyebrow="Controls"
        title="Theme & Actions"
        description="主题三态循环与按钮变体。"
      />
      <div class="verify__row">
        <ThemeToggle />
        <BaseButton variant="primary" size="lg">Explore Products</BaseButton>
        <BaseButton variant="secondary" size="lg">What's New</BaseButton>
        <BaseButton variant="ghost">Ghost</BaseButton>
        <BaseButton variant="link">Open App →</BaseButton>
      </div>
    </div>

    <div class="verify__block">
      <SectionHeader eyebrow="Status" title="Status Badges" description="五种服务状态统一展示。" />
      <div class="verify__row">
        <StatusBadge v-for="s in ALL_STATUSES" :key="s" :status="s" />
      </div>
      <div class="verify__row">
        <TagPill>ER Diagram</TagPill>
        <TagPill>Chen ER</TagPill>
        <TagPill>Flowchart</TagPill>
        <TagPill>UML</TagPill>
      </div>
    </div>
  </main>
</template>

<style scoped>
.verify {
  display: grid;
  gap: var(--space-12);
  max-width: 880px;
  padding-block: var(--space-24);
  margin-inline: auto;
}

.verify__title {
  font-size: var(--fs-display-l);
}

.verify__slogan {
  color: var(--text-secondary);
  font-size: var(--fs-body-l);
}

.verify__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}
</style>

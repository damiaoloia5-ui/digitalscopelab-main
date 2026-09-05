<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'

import SectionHeader from '@/components/common/SectionHeader.vue'
import { socials } from '@/config/site'
</script>

<template>
  <section class="lab-strip reveal">
    <SectionHeader
      eyebrow="Lab & Projects"
      title="Built in the open"
      description="实验性项目与开源仓库将集中在 Projects 页展示（v0.2）。当前火力集中在 Diagram 与工具平台。"
    >
      <template #action>
        <a :href="socials.github" class="lab-strip__link" target="_blank" rel="noopener noreferrer">
          GitHub
          <ArrowUpRight :size="14" aria-hidden="true" />
        </a>
      </template>
    </SectionHeader>
  </section>
</template>

<style scoped>
.lab-strip__link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  font-size: var(--fs-body-s);
  font-weight: 550;
  color: var(--text-primary);
  transition:
    border-color var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease);
}

.lab-strip__link:hover {
  border-color: var(--accent);
  color: var(--accent);
}
</style>

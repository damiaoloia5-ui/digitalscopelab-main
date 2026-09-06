<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'

import SectionHeader from '@/components/common/SectionHeader.vue'
import { socials } from '@/config/site'
import { useI18n } from '@/locales'

const { t } = useI18n()
</script>

<template>
  <section class="lab-strip reveal">
    <SectionHeader
      :eyebrow="t.home.lab.eyebrow"
      :title="t.home.lab.title"
      :description="t.home.lab.desc"
    >
      <template #action>
        <a
          v-if="socials.github !== undefined"
          :href="socials.github"
          class="lab-strip__link"
          target="_blank"
          rel="noopener noreferrer"
        >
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

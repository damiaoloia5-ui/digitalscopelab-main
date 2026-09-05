<script setup lang="ts">
import SectionHeader from '@/components/common/SectionHeader.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import { useI18n } from '@/locales'
import type { ToolGroup } from '@/types'

defineProps<{
  groups: readonly { group: ToolGroup; count: number }[]
}>()

const { t, lp, lt } = useI18n()
</script>

<template>
  <section class="tools-strip reveal">
    <SectionHeader
      :eyebrow="t.home.tools.eyebrow"
      :title="t.home.tools.title"
      :description="t.home.tools.desc"
    >
      <template #action>
        <BaseButton variant="link" :to="lp('/tools')">{{ t.cta.viewAll }}</BaseButton>
      </template>
    </SectionHeader>

    <ul class="tools-strip__chips">
      <li v-for="{ group, count } in groups" :key="group.id">
        <RouterLink :to="`${lp('/tools')}#${group.id}`" class="tools-strip__chip">
          <span class="tools-strip__label">{{ lt(group.label) }}</span>
          <span class="mono-label">{{ count }}</span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.tools-strip__chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.tools-strip__chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  transition:
    border-color var(--dur-fast) var(--ease),
    background-color var(--dur-fast) var(--ease);
}

.tools-strip__chip:hover {
  border-color: var(--accent);
  background: var(--accent-subtle);
}

.tools-strip__label {
  font-size: var(--fs-body-s);
  font-weight: 500;
}
</style>

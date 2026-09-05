<script setup lang="ts">
import SectionHeader from '@/components/common/SectionHeader.vue'
import type { ToolGroup } from '@/types'

defineProps<{
  groups: readonly { group: ToolGroup; count: number }[]
}>()
</script>

<template>
  <section class="tools-strip reveal">
    <SectionHeader
      eyebrow="Developer Tools"
      title="A toolbox, under construction"
      description="工具平台首批聚焦 SQL、JSON 与编码转换，全部本地运行、无后端依赖。"
    >
      <template #action>
        <BaseButton variant="link" to="/tools">All tools →</BaseButton>
      </template>
    </SectionHeader>

    <ul class="tools-strip__chips">
      <li v-for="{ group, count } in groups" :key="group.id">
        <RouterLink :to="`/tools#${group.id}`" class="tools-strip__chip">
          <span class="tools-strip__label">{{ group.label }}</span>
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

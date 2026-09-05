<script setup lang="ts">
import SectionHeader from '@/components/common/SectionHeader.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'
import ToolCard from '@/components/tools/ToolCard.vue'
import { getToolGroups, getTools } from '@/services/provider'

const [groups, tools] = await Promise.all([getToolGroups(), getTools()])

const toolsByGroup = (groupId: string) => tools.filter((tool) => tool.group === groupId)
</script>

<template>
  <div class="tools">
    <section class="section tools__intro">
      <SectionHeader
        eyebrow="Developer Tools"
        :level="1"
        title="Tools"
        description="开发者工具矩阵 —— 全部工具在浏览器本地运行，无后端依赖、数据不出本机。平台与首批工具正在开发中。"
      >
        <template #action>
          <StatusBadge status="development" />
        </template>
      </SectionHeader>

      <nav class="tools__nav" aria-label="Tool groups">
        <a v-for="group in groups" :key="group.id" :href="`#${group.id}`" class="tools__nav-link">
          {{ group.label }}
          <span class="mono-label">{{ toolsByGroup(group.id).length }}</span>
        </a>
      </nav>
    </section>

    <section
      v-for="group in groups"
      :id="group.id"
      :key="group.id"
      class="section tools__group"
      :aria-label="group.label"
    >
      <SectionHeader
        :eyebrow="'Tool Group'"
        :title="group.label"
        :description="group.description"
      />
      <div class="tools__grid">
        <ToolCard v-for="tool in toolsByGroup(group.id)" :key="tool.id" :tool="tool" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.tools__nav {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.tools__nav-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
  transition:
    border-color var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease);
}

.tools__nav-link:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.tools__group {
  padding-block: var(--space-12);
  scroll-margin-top: 96px;
}

.tools__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

@media (min-width: 640px) {
  .tools__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .tools__grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>

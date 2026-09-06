<script setup lang="ts">
import SectionHeader from '@/components/common/SectionHeader.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'
import ToolCard from '@/components/tools/ToolCard.vue'
import { useI18n } from '@/locales'
import { getToolGroups, getTools } from '@/services/provider'

const [allGroups, tools] = await Promise.all([getToolGroups(), getTools()])

const { t, lt } = useI18n()

const toolsByGroup = (groupId: string) => tools.filter((tool) => tool.group === groupId)
// Phase 8C：仅展示仍有公开工具的分组；全部隐藏时进入空态（不虚构内容）
const groups = allGroups.filter((group) => toolsByGroup(group.id).length > 0)
</script>

<template>
  <div class="tools">
    <section class="section tools__intro">
      <SectionHeader
        :eyebrow="t.toolsPage.eyebrow"
        :title="t.toolsPage.title"
        :description="t.toolsPage.desc"
        :level="1"
      >
        <template #action>
          <StatusBadge status="development" />
        </template>
      </SectionHeader>

      <nav v-if="groups.length > 0" class="tools__nav" :aria-label="t.toolsPage.groupsNav">
        <a v-for="group in groups" :key="group.id" :href="`#${group.id}`" class="tools__nav-link">
          {{ lt(group.label) }}
          <span class="mono-label">{{ toolsByGroup(group.id).length }}</span>
        </a>
      </nav>
    </section>

    <section v-if="groups.length === 0" class="section tools__empty">
      <p>{{ t.toolsPage.empty }}</p>
    </section>

    <section
      v-for="group in groups"
      :id="group.id"
      :key="group.id"
      class="section tools__group"
      :aria-label="lt(group.label)"
    >
      <SectionHeader
        :eyebrow="t.toolsPage.groupEyebrow"
        :title="lt(group.label)"
        :description="lt(group.description)"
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

<script setup lang="ts">
import AppContainer from '@/components/layout/AppContainer.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import { useEcosystem } from '@/services/provider'
import { useI18n } from '@/locales'

const { t, lp } = useI18n()

const ecosystem = useEcosystem()

/** Blog 入口（生态内真实域名，来自 ecosystem 数据；无链接则不渲染） */
const blogUrl = ecosystem.find((entry) => entry.id === 'blog')?.url ?? undefined
</script>

<template>
  <AppContainer>
    <section class="section not-found">
      <p class="mono-label not-found__code">{{ t.notFound.code }}</p>
      <h1 class="not-found__title">{{ t.notFound.title }}</h1>
      <p class="not-found__desc">{{ t.notFound.desc }}</p>
      <div class="not-found__actions">
        <BaseButton :to="lp('/')" variant="primary">{{ t.cta.backHome }}</BaseButton>
        <BaseButton :to="lp('/products')" variant="secondary">
          {{ t.cta.exploreProducts }}
        </BaseButton>
      </div>
      <a
        v-if="blogUrl"
        :href="blogUrl"
        class="not-found__blog"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ t.cta.readBlog }} ↗
      </a>
    </section>
  </AppContainer>
</template>

<style scoped>
.not-found {
  display: grid;
  justify-items: center;
  gap: var(--space-4);
  text-align: center;
  padding-block: var(--space-32);
}

.not-found__code {
  color: var(--status-offline);
}

.not-found__title {
  font-size: var(--fs-display-l);
}

.not-found__desc {
  color: var(--text-secondary);
}

.not-found__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

.not-found__blog {
  font-size: var(--fs-body-s);
  color: var(--text-tertiary);
  text-decoration: none;
  border-bottom: 1px dashed var(--border-strong);
  padding-bottom: 2px;
}

.not-found__blog:hover,
.not-found__blog:focus-visible {
  color: var(--accent);
  border-color: var(--accent);
}
</style>

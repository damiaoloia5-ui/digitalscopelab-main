<script setup lang="ts">
import AppContainer from '@/components/layout/AppContainer.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import { useI18n } from '@/locales'

const { t, lp } = useI18n()
</script>

<template>
  <AppContainer>
    <section class="section not-found">
      <p class="mono-label not-found__code">{{ t.notFound.code }}</p>
      <h1 class="not-found__title">{{ t.notFound.title }}</h1>
      <p class="not-found__desc">{{ t.notFound.desc }}</p>
      <BaseButton to="/" variant="secondary">{{ t.cta.backHome }}</BaseButton>
      <RouterLink :to="lp('/products')" class="not-found__alt">{{ t.notFound.browse }}</RouterLink>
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

.not-found__alt {
  font-size: var(--fs-body-s);
  color: var(--text-tertiary);
}

.not-found__alt:hover {
  color: var(--accent);
}
</style>

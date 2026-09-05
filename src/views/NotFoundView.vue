<script setup lang="ts">
import { RouterLink } from 'vue-router'

import AppContainer from '@/components/layout/AppContainer.vue'
import BaseButton from '@/components/common/BaseButton.vue'
</script>

<template>
  <AppContainer>
    <section class="section not-found">
      <p class="mono-label not-found__code">Error 404</p>
      <h1 class="not-found__title">Signal lost.</h1>
      <p class="not-found__desc">这个页面不存在或已被移动。</p>
      <BaseButton to="/" variant="secondary">Back to Home</BaseButton>
      <RouterLink to="/products" class="not-found__alt">Browse Products →</RouterLink>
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

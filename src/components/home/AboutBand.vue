<script setup lang="ts">
import BaseButton from '@/components/common/BaseButton.vue'
import { useI18n } from '@/locales'

const { t, lp } = useI18n()
</script>

<template>
  <section class="about-band">
    <div class="container about-band__inner reveal">
      <p class="mono-label about-band__eyebrow">◆ {{ t.home.aboutBand.eyebrow }}</p>
      <div class="about-band__grid">
        <div
          v-for="principle in t.home.aboutBand.principles"
          :key="principle.label"
          class="about-band__item"
        >
          <p class="mono-label about-band__label">{{ principle.label }}</p>
          <h3 class="about-band__title">{{ principle.title }}</h3>
          <p class="about-band__desc">{{ principle.desc }}</p>
        </div>
      </div>
      <div class="about-band__cta">
        <BaseButton variant="secondary" :to="lp('/about')">{{ t.home.aboutBand.cta }}</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-band {
  background: var(--bg-subtle);
  border-block: 1px solid var(--border);
}

.about-band__inner {
  display: grid;
  gap: var(--space-8);
  padding-block: var(--section-pad);
}

.about-band__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

.about-band__label {
  color: var(--accent);
}

.about-band__title {
  margin-top: var(--space-2);
}

.about-band__desc {
  margin-top: var(--space-2);
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.about-band__cta {
  justify-self: start;
}

@media (min-width: 768px) {
  .about-band__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

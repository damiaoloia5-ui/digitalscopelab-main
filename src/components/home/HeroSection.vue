<script setup lang="ts">
import { computed } from 'vue'

import BaseButton from '@/components/common/BaseButton.vue'
import { useI18n } from '@/locales'

const props = withDefaults(
  defineProps<{
    summary?: { total: number; online: number; beta: number; development: number }
  }>(),
  { summary: () => ({ total: 0, online: 0, beta: 0, development: 0 }) },
)

const { t, lp, formatNumber } = useI18n()

const statusLine = computed(() => {
  const s = t.value.statusSummary
  return [
    `${formatNumber(props.summary.total)} ${s.services}`,
    `${formatNumber(props.summary.online)} ${s.online}`,
    `${formatNumber(props.summary.beta)} ${s.beta}`,
    `${formatNumber(props.summary.development)} ${s.development}`,
  ].join(' · ')
})
</script>

<template>
  <section class="hero">
    <div class="hero__grid" aria-hidden="true" />
    <svg class="hero__reticle" viewBox="0 0 420 420" fill="none" aria-hidden="true">
      <circle cx="210" cy="210" r="150" stroke="var(--border-strong)" stroke-width="1" />
      <circle
        cx="210"
        cy="210"
        r="100"
        stroke="var(--border)"
        stroke-width="1"
        stroke-dasharray="4 6"
      />
      <path
        d="M210 30v40M210 350v40M30 210h40M350 210h40"
        stroke="var(--border-strong)"
        stroke-width="1"
      />
      <path
        d="M210 60a150 150 0 0 1 106 44"
        stroke="var(--accent)"
        stroke-width="2"
        stroke-linecap="round"
        opacity="0.7"
      />
      <circle cx="210" cy="210" r="3" fill="var(--accent)" />
    </svg>

    <div class="container hero__inner">
      <p class="mono-label hero__eyebrow">{{ t.hero.eyebrow }}</p>
      <h1 class="hero__title">{{ t.hero.titleA }}<br />{{ t.hero.titleB }}</h1>
      <p class="hero__sub">{{ t.hero.sub }}</p>
      <div class="hero__cta">
        <BaseButton variant="primary" size="lg" :to="lp('/products')">
          {{ t.cta.exploreProducts }}
        </BaseButton>
        <BaseButton variant="secondary" size="lg" :to="lp('/updates')">
          {{ t.cta.whatsNew }}
        </BaseButton>
      </div>
      <p class="mono-label hero__status">
        <span class="hero__status-dot" aria-hidden="true" />
        {{ statusLine }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-block: var(--space-32) var(--space-24);
  text-align: center;
}

.hero__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 75%);
}

.hero__reticle {
  position: absolute;
  top: 50%;
  right: -180px;
  width: min(46vw, 520px);
  transform: translateY(-50%);
  opacity: 0.55;
  animation: hero-reticle 90s linear infinite;
}

.hero__inner {
  position: relative;
  display: grid;
  justify-items: center;
  gap: var(--space-6);
}

.hero__eyebrow::before {
  content: '◆ ';
  color: var(--accent);
}

.hero__title {
  font-size: var(--fs-display-xl);
  font-weight: 700;
  letter-spacing: -0.03em;
}

.hero__sub {
  max-width: 56ch;
  font-size: var(--fs-body-l);
  color: var(--text-secondary);
}

.hero__cta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

.hero__status {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-6);
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  background: var(--bg-elevated);
}

.hero__status-dot {
  width: 7px;
  height: 7px;
  border-radius: var(--radius-full);
  background: var(--status-online);
}

@media (max-width: 1023px) {
  .hero__reticle {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__reticle {
    animation: none;
  }
}

@keyframes hero-reticle {
  to {
    transform: translateY(-50%) rotate(360deg);
  }
}
</style>

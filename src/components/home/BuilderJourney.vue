<script setup lang="ts">
import SectionHeader from '@/components/common/SectionHeader.vue'
import { journey } from '@/config/journey'
import { useI18n } from '@/locales'

/**
 * 建设历程（Phase 6.2.2 S4）：四条建设线索 × 真实计数——Builder Journey
 * 而非简历流水账。大数字（事实）做可信度锚点；无卡片，用分隔线与留白。
 */
const { t, lt } = useI18n()
</script>

<template>
  <section class="journey reveal" :aria-label="t.home.journey.title">
    <SectionHeader
      :eyebrow="t.home.journey.eyebrow"
      :title="t.home.journey.title"
      :description="t.home.journey.desc"
    />

    <div class="journey__grid">
      <article
        v-for="(track, index) in journey"
        :key="track.id"
        class="journey__track reveal"
        :style="{ '--stagger-i': index }"
        :aria-label="lt(track.title)"
      >
        <p class="mono-label journey__index">{{ String(index + 1).padStart(2, '0') }}</p>
        <h3 class="journey__title">{{ lt(track.title) }}</h3>
        <p class="journey__desc">{{ lt(track.description) }}</p>
        <dl class="journey__facts">
          <div v-for="fact in track.facts" :key="fact.label.zhCN" class="journey__fact">
            <dt class="mono-label">{{ fact.value }}</dt>
            <dd>{{ lt(fact.label) }}</dd>
          </div>
        </dl>
      </article>
    </div>
  </section>
</template>

<style scoped>
.journey__grid {
  display: grid;
  gap: var(--space-8);
}

.journey__track {
  display: grid;
  gap: var(--space-2);
  padding-top: var(--space-5);
  border-top: 2px solid var(--border-strong);
  transition-delay: calc(var(--stagger-i, 0) * 60ms);
}

.journey__index {
  color: var(--accent);
}

.journey__title {
  font-size: var(--fs-body-l);
  font-weight: 650;
}

.journey__desc {
  color: var(--text-secondary);
  font-size: var(--fs-body-s);
  max-width: 52ch;
}

.journey__facts {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4) var(--space-8);
  margin-top: var(--space-3);
}

.journey__fact {
  display: grid;
  gap: var(--space-1);
}

.journey__fact dt {
  font-size: 1.75rem;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.journey__fact dd {
  font-size: var(--fs-label);
  color: var(--text-tertiary);
  max-width: 18ch;
}

@media (min-width: 768px) {
  .journey__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-10) var(--space-12);
  }
}
</style>

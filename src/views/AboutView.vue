<script setup lang="ts">
import AppContainer from '@/components/layout/AppContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { useI18n } from '@/locales'

/**
 * About DigitalScopeLab（Phase 6.2.4）：讲实验室本身——为什么创建、构建理念、
 * 工程原则与长期方向。反虚构纪律：不出现公司规模/用户数/商业成绩；
 * 全部事实（ADR 计数、测试基线、安全机制）与各仓现状同步维护。
 */
const { t } = useI18n()
</script>

<template>
  <AppContainer>
    <section class="section about">
      <SectionHeader :eyebrow="t.about.eyebrow" :title="t.about.title" :level="1" />
      <p class="about__intro">{{ t.about.intro }}</p>
    </section>

    <section class="section about__block" :aria-label="t.about.whyTitle">
      <SectionHeader :eyebrow="t.about.whyEyebrow" :title="t.about.whyTitle" />
      <div class="about__prose">
        <p>{{ t.about.whyP1 }}</p>
        <p>{{ t.about.whyP2 }}</p>
      </div>
    </section>

    <section class="section about__block" :aria-label="t.about.philosophyTitle">
      <SectionHeader
        :eyebrow="t.about.philosophyEyebrow"
        :title="t.about.philosophyTitle"
      />
      <ul class="about__principles">
        <li v-for="item in t.about.philosophy" :key="item.label">
          <span class="mono-label about__principle-label">{{ item.label }}</span>
          <p>{{ item.desc }}</p>
        </li>
      </ul>
    </section>

    <section class="section about__block" :aria-label="t.about.engineeringTitle">
      <SectionHeader
        :eyebrow="t.about.engineeringEyebrow"
        :title="t.about.engineeringTitle"
      />
      <ul class="about__principles">
        <li v-for="item in t.about.engineering" :key="item.label">
          <span class="mono-label about__principle-label">{{ item.label }}</span>
          <p>{{ item.desc }}</p>
        </li>
      </ul>
      <p class="mono-label about__stack-note">{{ t.about.stackNote }}</p>
    </section>

    <section class="section about__block" :aria-label="t.about.directionTitle">
      <SectionHeader
        :eyebrow="t.about.directionEyebrow"
        :title="t.about.directionTitle"
        :description="t.about.directionDesc"
      />
      <ol class="about__directions">
        <li v-for="item in t.about.directions" :key="item.label">
          <span class="about__direction-label">{{ item.label }}</span>
          <p>{{ item.desc }}</p>
        </li>
      </ol>
    </section>

    <section class="section about__block" :aria-label="t.about.contactTitle">
      <SectionHeader
        :eyebrow="t.about.contactEyebrow"
        :title="t.about.contactTitle"
        :description="t.about.contactDesc"
      />
      <!-- 真实 GitHub org 尚未建立 —— 不虚构链接；建立后经 site.ts socials 登记 -->
      <p class="about__contact-pending mono-label">{{ t.about.contactPending }}</p>
    </section>
  </AppContainer>
</template>

<style scoped>
.about__intro {
  max-width: 68ch;
  font-size: var(--fs-body-l);
  line-height: var(--lh-relaxed);
  color: var(--text-primary);
}

.about__block {
  border-top: 1px solid var(--border);
}

.about__prose {
  display: grid;
  gap: var(--space-4);
  max-width: 68ch;
}

.about__prose p {
  color: var(--text-secondary);
}

.about__principles {
  display: grid;
  gap: var(--space-5);
}

.about__principles li {
  display: grid;
  gap: var(--space-1);
}

.about__principle-label {
  color: var(--accent);
}

.about__principles p {
  max-width: 64ch;
  color: var(--text-secondary);
  font-size: var(--fs-body-s);
}

.about__stack-note {
  margin-top: var(--space-6);
  padding-top: var(--space-4);
  border-top: 1px dashed var(--border);
  color: var(--text-tertiary);
}

.about__directions {
  display: grid;
  gap: var(--space-4);
}

.about__directions li {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: var(--space-3);
  align-items: baseline;
  padding-block: var(--space-3);
  border-top: 1px solid var(--border);
}

.about__direction-label {
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  letter-spacing: 0.06em;
  color: var(--text-primary);
}

.about__directions p {
  color: var(--text-secondary);
  font-size: var(--fs-body-s);
}

.about__contact-pending {
  color: var(--text-tertiary);
}

@media (min-width: 1024px) {
  .about__principles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-8);
  }
}

@media (max-width: 640px) {
  .about__directions li {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }
}
</style>

<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'

import AppContainer from '@/components/layout/AppContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { socials } from '@/config/site'
import { useI18n } from '@/locales'

const { t } = useI18n()

const ECOSYSTEM = [
  { domain: 'digitalscopelab.com', noteIndex: 0 },
  { domain: 'diagram.digitalscopelab.com', noteIndex: 1 },
  { domain: 'dev.digitalscopelab.com', noteIndex: 2 },
  { domain: 'blog.digitalscopelab.com', noteIndex: 3 },
  { domain: 'nav.digitalscopelab.com', noteIndex: 4 },
  { domain: 'tools.digitalscopelab.com', noteIndex: 5 },
  { domain: 'status.digitalscopelab.com', noteIndex: 6 },
] as const

const noteOf = (index: number): string => t.value.about.domainNotes[index] ?? ''
</script>

<template>
  <AppContainer>
    <section class="section about">
      <SectionHeader :eyebrow="t.about.eyebrow" :title="t.about.title" :level="1" />

      <div class="about__grid">
        <div class="about__block">
          <h3>{{ t.about.whatTitle }}</h3>
          <p>{{ t.about.whatP1 }}</p>
          <p>{{ t.about.whatP2 }}</p>
        </div>

        <div class="about__block">
          <h3>{{ t.about.principlesTitle }}</h3>
          <ul class="about__principles">
            <li v-for="principle in t.about.principles" :key="principle.label">
              <span class="mono-label">{{ principle.label }}</span>
              {{ principle.desc }}
            </li>
          </ul>
        </div>

        <div class="about__block">
          <h3>{{ t.about.stackTitle }}</h3>
          <ul class="about__stack">
            <li v-for="item in t.about.stack" :key="item">
              <span class="mono-label">+</span>
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section about__eco" aria-label="Ecosystem">
      <SectionHeader
        :eyebrow="t.about.ecoEyebrow"
        :title="t.about.ecoTitle"
        :description="t.about.ecoDesc"
      />
      <ul class="about__domains">
        <li v-for="item in ECOSYSTEM" :key="item.domain" class="about__domain">
          <span class="mono-label about__domain-name">{{ item.domain }}</span>
          <span class="about__domain-note">{{ noteOf(item.noteIndex) }}</span>
        </li>
      </ul>
    </section>

    <section class="section about__contact" aria-label="Contact">
      <SectionHeader
        :eyebrow="t.about.contactEyebrow"
        :title="t.about.contactTitle"
        :description="t.about.contactDesc"
      />
      <a :href="socials.github" class="about__github" target="_blank" rel="noopener noreferrer">
        github.com/digitalscopelab
        <ArrowUpRight :size="16" aria-hidden="true" />
      </a>
    </section>
  </AppContainer>
</template>

<style scoped>
.about__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

.about__block {
  display: grid;
  gap: var(--space-3);
  align-content: start;
}

.about__block p {
  color: var(--text-secondary);
  font-size: var(--fs-body-s);
}

.about__principles {
  display: grid;
  gap: var(--space-3);
}

.about__principles li {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.about__principles .mono-label {
  color: var(--accent);
  flex-shrink: 0;
}

.about__stack {
  display: grid;
  gap: var(--space-2);
}

.about__stack li {
  display: flex;
  gap: var(--space-2);
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.about__stack .mono-label {
  color: var(--accent);
}

.about__domains {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-2);
}

.about__domain {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
}

.about__domain-name {
  color: var(--accent);
}

.about__domain-note {
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.about__github {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  font-family: var(--font-mono);
  font-size: var(--fs-body-s);
  color: var(--text-primary);
  transition:
    border-color var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease);
}

.about__github:hover {
  border-color: var(--accent);
  color: var(--accent);
}

@media (min-width: 1024px) {
  .about__grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .about__domains {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>

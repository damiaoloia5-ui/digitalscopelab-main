<script setup lang="ts">
import { onMounted, ref } from 'vue'

import AppContainer from '@/components/layout/AppContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { getServices } from '@/services/provider'
import { useI18n } from '@/locales'

/**
 * Phase 8C：生态域名列表收编到数据层 —— 经 provider（local config / CMS
 * 双源）从 PUBLIC 服务派生；不再在视图里维护第二份产品清单。
 */
const { t } = useI18n()

interface EcosystemEntry {
  domain: string
  note: string | undefined
}

const ecosystem = ref<EcosystemEntry[]>([])

onMounted(async () => {
  const services = await getServices()
  const entries: EcosystemEntry[] = [
    { domain: 'digitalscopelab.com', note: t.value.about.domainNotes.apex },
  ]
  for (const service of services) {
    if (service.url === undefined) continue
    const domain = new URL(service.url).hostname
    const note = t.value.about.domainNotes[service.id]
    if (note !== undefined) entries.push({ domain, note })
  }
  ecosystem.value = entries
})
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
        <li v-for="item in ecosystem" :key="item.domain" class="about__domain">
          <span class="mono-label about__domain-name">{{ item.domain }}</span>
          <span class="about__domain-note">{{ item.note }}</span>
        </li>
      </ul>
    </section>

    <section class="section about__contact" aria-label="Contact">
      <SectionHeader
        :eyebrow="t.about.contactEyebrow"
        :title="t.about.contactTitle"
        :description="t.about.contactDesc"
      />
      <!-- Phase 8C：真实 GitHub org 尚未建立 —— 不虚构链接；建立后经 site.ts socials 登记 -->
      <p class="about__contact-pending mono-label">{{ t.about.contactPending }}</p>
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

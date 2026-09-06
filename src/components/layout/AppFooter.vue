<script setup lang="ts">
import { RouterLink } from 'vue-router'

import LogoMark from '@/components/common/LogoMark.vue'
import { navLinks, siteConfig, socials } from '@/config/site'

// Phase 8C：socials 为空时不渲染任何外链（不虚构占位）
const socialEntries = Object.entries(socials).map(([label, url]) => ({ label, url }))
import { useI18n } from '@/locales'

// Ecosystem column switches to provider data in Phase 4/5 (config-driven).
const ecosystem = [
  { label: 'Diagram', href: 'https://diagram.digitalscopelab.com' },
  { label: 'Blog', href: 'https://blog.digitalscopelab.com' },
  { label: 'Navigation', href: 'https://nav.digitalscopelab.com' },
] as const

const { t, lp } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <div class="container">
      <div class="app-footer__grid">
        <div class="app-footer__brand">
          <RouterLink :to="lp('/')" class="app-footer__logo">
            <LogoMark :size="22" />
            <span>{{ siteConfig.name }}</span>
          </RouterLink>
          <p class="app-footer__tagline">{{ t.footer.tagline }}</p>
        </div>

        <nav class="app-footer__col" :aria-label="t.footer.sitemap">
          <p class="mono-label app-footer__heading">{{ t.footer.sitemap }}</p>
          <ul>
            <li v-for="link in navLinks" :key="link.key">
              <RouterLink :to="lp(link.path)" class="app-footer__link">
                {{ t.nav[link.key] }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <div class="app-footer__col">
          <p class="mono-label app-footer__heading">{{ t.footer.ecosystem }}</p>
          <ul>
            <li v-for="item in ecosystem" :key="item.label">
              <a
                :href="item.href"
                class="app-footer__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ item.label }} ↗
              </a>
            </li>
            <li>
              <!-- Planned platform — plain text only, no fake link (PRODUCT_PLAN §6.3) -->
              <span class="app-footer__planned">{{ t.footer.planned }}</span>
            </li>
          </ul>
        </div>

        <div class="app-footer__col">
          <p class="mono-label app-footer__heading">{{ t.footer.connect }}</p>
          <ul v-if="socialEntries.length > 0">
            <li v-for="entry in socialEntries" :key="entry.label">
              <a
                :href="entry.url"
                class="app-footer__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ entry.label }} ↗
              </a>
            </li>
          </ul>
          <p v-else class="app-footer__planned">{{ t.footer.connectPending }}</p>
        </div>
      </div>

      <div class="app-footer__bottom">
        <p class="mono-label">© {{ year }} {{ siteConfig.name }} · {{ t.footer.copyright }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  border-top: 1px solid var(--border);
  background: var(--bg-subtle);
  padding-block: var(--space-12) var(--space-6);
}

.app-footer__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

.app-footer__logo {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-weight: 650;
  color: var(--text-primary);
}

.app-footer__tagline {
  margin-top: var(--space-2);
  max-width: 32ch;
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.app-footer__heading {
  margin-bottom: var(--space-3);
}

.app-footer__col ul {
  display: grid;
  gap: var(--space-2);
}

.app-footer__link {
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
  transition: color var(--dur-fast) var(--ease);
}

.app-footer__link:hover {
  color: var(--accent);
}

.app-footer__planned {
  font-size: var(--fs-body-s);
  color: var(--text-tertiary);
}

.app-footer__bottom {
  margin-top: var(--space-8);
  padding-top: var(--space-4);
  border-top: 1px solid var(--border);
}

@media (min-width: 768px) {
  .app-footer__grid {
    grid-template-columns: 2fr 1fr 1fr 1fr;
  }
}
</style>

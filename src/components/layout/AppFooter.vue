<script setup lang="ts">
import { RouterLink } from 'vue-router'

import LogoMark from '@/components/common/LogoMark.vue'
import { toLocalEcoUrl } from '@/config/eco-local'
import { ecoFooterGroups, ecoFooterLabel } from '@/config/eco-footer'
import { navLinks, siteConfig, socials } from '@/config/site'
import { computed } from 'vue'

// Phase 8C：socials 为空时不渲染任何外链（不虚构占位）
const socialEntries = Object.entries(socials).map(([label, url]) => ({ label, url }))
import { useI18n } from '@/locales'

// W1.1/Task B：生态列改由统一 Footer 契约驱动（四分组；本地评审经
// eco-local 重写为 localhost 端口，跨站跳转统一新标签——Task A4 规则）。
const { t, lp, locale } = useI18n()
const ecoFooterView = computed(() => {
  const loc = locale.value === 'en-US' ? 'en' : 'zh'
  const hostname = typeof window !== 'undefined' ? window.location.hostname : ''
  return ecoFooterGroups.map((group) => ({
    id: group.id,
    label: ecoFooterLabel(group, loc),
    links: group.links.map((link) => ({
      id: link.id,
      label: ecoFooterLabel(link, loc),
      href: hostname ? toLocalEcoUrl(link.url, hostname) : link.url,
    })),
  }))
})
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

        <div class="app-footer__col app-footer__col--eco">
          <p class="mono-label app-footer__heading">{{ t.footer.ecosystem }}</p>
          <!-- W1.1/Task B：统一生态 Footer 契约正本渲染（Products/Resources/Learning/About 四组） -->
          <div v-for="group in ecoFooterView" :key="group.id" class="app-footer__group">
            <p class="app-footer__group-label">{{ group.label }}</p>
            <ul>
              <li v-for="link in group.links" :key="link.id">
                <a
                  :href="link.href"
                  class="app-footer__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ link.label }} ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <!-- D5（0.13）：无真实联系渠道——联系列整块省略；socials 登记后恢复 -->
        <div v-if="socialEntries.length > 0" class="app-footer__col">
          <p class="mono-label app-footer__heading">{{ t.footer.connect }}</p>
          <ul>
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

/* W1.1/Task B：生态分组（组标签 + 链接列） */
.app-footer__group + .app-footer__group {
  margin-top: var(--space-4);
}

.app-footer__group-label {
  font-size: var(--fs-caption, 13px);
  color: var(--text-tertiary);
  margin-bottom: var(--space-1);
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

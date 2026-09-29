<script setup lang="ts">
import { ref } from 'vue'
import { computed } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import { useWindowScroll } from '@vueuse/core'

import LocaleToggle from '@/components/common/LocaleToggle.vue'
import LogoMark from '@/components/common/LogoMark.vue'
import ThemeToggle from '@/components/common/ThemeToggle.vue'
import MobileDrawer from '@/components/layout/MobileDrawer.vue'
import { navLinks, siteConfig, socials } from '@/config/site'
import { useI18n } from '@/locales'

const { y } = useWindowScroll()
const scrolled = computed(() => y.value > 8)

const { t, lp } = useI18n()

const drawerOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

function openDrawer(): void {
  drawerOpen.value = true
}

function closeDrawer(): void {
  drawerOpen.value = false
  // return focus to the trigger for keyboard users
  menuButton.value?.focus()
}
</script>

<template>
  <header class="app-header" :class="{ 'app-header--scrolled': scrolled }">
    <div class="container app-header__inner">
      <RouterLink
        :to="lp('/')"
        class="app-header__brand"
        :aria-label="`${siteConfig.name} ${t.a11y.home}`"
      >
        <LogoMark :size="26" />
        <span class="app-header__wordmark">{{ siteConfig.name }}</span>
      </RouterLink>

      <nav class="app-header__nav" :aria-label="t.a11y.primaryNav">
        <RouterLink
          v-for="link in navLinks"
          :key="link.key"
          :to="lp(link.path)"
          class="app-header__nav-link"
        >
          {{ t.nav[link.key] }}
        </RouterLink>
      </nav>

      <div class="app-header__actions">
        <LocaleToggle />
        <a
          v-if="socials.github !== undefined"
          :href="socials.github"
          class="app-header__icon-link"
          :aria-label="t.a11y.github"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path
              d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
            />
          </svg>
        </a>
        <ThemeToggle />
        <button
          ref="menuButton"
          type="button"
          class="app-header__menu"
          :aria-expanded="drawerOpen"
          aria-controls="mobile-nav"
          :aria-label="drawerOpen ? t.a11y.closeMenu : t.a11y.openMenu"
          @click="drawerOpen ? closeDrawer() : openDrawer()"
        >
          <X v-if="drawerOpen" :size="20" aria-hidden="true" />
          <Menu v-else :size="20" aria-hidden="true" />
        </button>
      </div>
    </div>

    <MobileDrawer :open="drawerOpen" @close="closeDrawer" />
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  border-bottom: 1px solid transparent;
  transition:
    background-color var(--dur-base) var(--ease),
    border-color var(--dur-base) var(--ease);
}

.app-header--scrolled {
  background: color-mix(in srgb, var(--bg) 85%, transparent);
  backdrop-filter: blur(8px);
  border-bottom-color: var(--border);
}

.app-header__inner {
  display: flex;
  align-items: center;
  gap: var(--space-6);
  height: 64px;
}

/* QA-B4：375px 档头部溢出 3px（品牌 + 4 个 44px 操作件 + 24px gap 放不下）。
 * 导航隐藏档（<1024px）收紧主轴 gap，保证汉堡按钮不超出视口；
 * ≤380px 再收起品牌文字（保留 Logo），容纳 320px 档（iPhone SE 级）。 */
@media (max-width: 1023px) {
  .app-header__inner {
    gap: var(--space-2);
  }
}

@media (max-width: 380px) {
  .app-header__wordmark {
    display: none;
  }
}

.app-header__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--text-primary);
}

.app-header__wordmark {
  font-weight: 650;
  letter-spacing: -0.01em;
}

.app-header__nav {
  display: none;
  gap: var(--space-1);
  margin-inline: auto;
}

.app-header__nav-link {
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  font-size: var(--fs-body);
  font-weight: 500;
  color: var(--text-secondary);
  transition:
    color var(--dur-fast) var(--ease),
    background-color var(--dur-fast) var(--ease);
}

.app-header__nav-link:hover {
  color: var(--text-primary);
  background: var(--bg-subtle);
}

.app-header__nav-link.router-link-exact-active {
  color: var(--accent);
}

.app-header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-left: auto;
}

.app-header__icon-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  transition:
    color var(--dur-fast) var(--ease),
    background-color var(--dur-fast) var(--ease);
}

.app-header__icon-link:hover {
  color: var(--text-primary);
  background: var(--bg-subtle);
}

.app-header__menu {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  cursor: pointer;
}

@media (min-width: 1024px) {
  .app-header__nav {
    display: flex;
  }

  .app-header__menu {
    display: none;
  }
}
</style>

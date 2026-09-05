<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

import { LOCALE_STORAGE_KEY, alternatePath, useI18n } from '@/locales'

const { locale, t } = useI18n()
const route = useRoute()
const router = useRouter()

function switchTo(target: 'zh-CN' | 'en-US'): void {
  if (locale.value === target) return
  // Persisted as a recorded preference only — URLs always win, never redirect.
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, target)
  } catch {
    /* storage unavailable */
  }
  void router.push(alternatePath(route.path, target))
}
</script>

<template>
  <div class="locale-toggle" role="group" :aria-label="t.a11y.switchLanguage">
    <button
      type="button"
      class="locale-toggle__btn"
      :class="{ 'is-active': locale === 'zh-CN' }"
      :aria-current="locale === 'zh-CN' ? 'true' : undefined"
      :title="t.a11y.switchLanguage"
      @click="switchTo('zh-CN')"
    >
      中
    </button>
    <button
      type="button"
      class="locale-toggle__btn"
      :class="{ 'is-active': locale === 'en-US' }"
      :aria-current="locale === 'en-US' ? 'true' : undefined"
      :title="t.a11y.switchLanguage"
      @click="switchTo('en-US')"
    >
      EN
    </button>
  </div>
</template>

<style scoped>
.locale-toggle {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  gap: 2px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.locale-toggle__btn {
  min-width: 36px;
  height: 32px;
  padding: 0 var(--space-2);
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  letter-spacing: 0.04em;
  color: var(--text-tertiary);
  cursor: pointer;
  transition:
    background-color var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease);
}

.locale-toggle__btn:hover {
  color: var(--text-primary);
}

.locale-toggle__btn.is-active {
  background: var(--accent-subtle);
  color: var(--accent);
}
</style>

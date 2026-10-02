<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { useI18n } from '@/locales'
import { toLocalEcoUrl } from '@/config/eco-local'

/**
 * 平台站点公告横幅（生态级）：
 * 读取平台管理→设置 的「站点公告」（siteNotice ≤200 字），非空时全站顶部展示。
 * 本地评审自动改写 API 地址（eco-local，生产行为零变化）；
 * 访客可关闭——localStorage 记忆公告文案，文案变更后重新出现。
 * API 不可达时静默不渲染（非关键功能）。
 */
const { t } = useI18n()

const DISMISS_KEY = 'dsl-platform-notice-dismissed'
const notice = ref<string | null>(null)
const dismissed = ref(false)

onMounted(() => {
  const url = toLocalEcoUrl(
    'https://api.digitalscopelab.com/api/v1/site-config',
    window.location.hostname,
  )
  fetch(url)
    .then(async (res) => {
      const json = (await res.json()) as { data?: { siteNotice?: string } }
      const text = json.data?.siteNotice?.trim()
      if (text !== undefined && text.length > 0) {
        notice.value = text
        dismissed.value = localStorage.getItem(DISMISS_KEY) === text
      }
    })
    .catch(() => {
      /* API 不可达时不展示（非关键功能） */
    })
})

function dismiss(): void {
  if (notice.value !== null) localStorage.setItem(DISMISS_KEY, notice.value)
  dismissed.value = true
}
</script>

<template>
  <div v-if="notice !== null && !dismissed" class="site-notice" role="status">
    <div class="site-notice__inner">
      <span class="site-notice__icon" aria-hidden="true">📣</span>
      <p class="site-notice__text">{{ notice }}</p>
      <button
        type="button"
        class="site-notice__close"
        :aria-label="t.notice.close"
        @click="dismiss"
      >
        ✕
      </button>
    </div>
  </div>
</template>

<style scoped>
.site-notice {
  background-color: var(--accent-subtle);
  border-bottom: 1px solid rgb(232 163 61 / 0.35);
  color: var(--accent-strong);
  font-size: var(--fs-body-s);
}

.site-notice__inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 8px 24px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.site-notice__icon {
  flex: none;
}

.site-notice__text {
  flex: 1;
  min-width: 0;
  margin: 0;
  line-height: var(--lh-normal);
}

.site-notice__close {
  flex: none;
  border: none;
  background: none;
  color: inherit;
  opacity: 0.7;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 6px;
}

.site-notice__close:hover {
  opacity: 1;
  background: rgb(232 163 61 / 0.15);
}
</style>

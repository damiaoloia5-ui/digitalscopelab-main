<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import SiteNoticeBar from '@/components/layout/SiteNoticeBar.vue'
import { useSiteHead } from '@/head'
import { useI18n } from '@/locales'

useSiteHead()
const { t } = useI18n()
</script>

<template>
  <a class="skip-link" href="#main">{{ t.a11y.skipToContent }}</a>
  <SiteNoticeBar />
  <AppHeader />
  <main id="main">
    <RouterView v-slot="{ Component, route }">
      <!-- 白屏锁死修复（人工查验）：mode="out-in" 与后台同病——首跳懒加载路由时
           离场链失效，新页永不进场（实测 main 只剩空注释、页面高度=视口即"锁死"）。
           改为进场动画模式：旧页瞬时卸载，新页上移淡入，死锁面归零 -->
      <Transition name="route">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>
  <AppFooter />
</template>

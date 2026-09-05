<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import { useSiteHead } from '@/head'
import { useI18n } from '@/locales'

useSiteHead()
const { t } = useI18n()
</script>

<template>
  <a class="skip-link" href="#main">{{ t.a11y.skipToContent }}</a>
  <AppHeader />
  <main id="main">
    <RouterView />
  </main>
  <AppFooter />
</template>

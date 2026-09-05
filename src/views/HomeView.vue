<script setup lang="ts">
import { siteConfig } from '@/config/site'
</script>

<template>
  <main class="scaffold">
    <p class="scaffold__eyebrow">{{ siteConfig.tagline }}</p>
    <h1 class="scaffold__title">{{ siteConfig.name }}</h1>
    <p class="scaffold__slogan">{{ siteConfig.slogan }}</p>
    <p class="scaffold__note">Phase 1 scaffold · engineering verification page</p>
  </main>
</template>

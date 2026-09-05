<script setup lang="ts">
import HomeContent from '@/components/home/HomeContent.vue'
</script>

<template>
  <Suspense>
    <HomeContent />
    <template #fallback>
      <div class="home-fallback" aria-label="Loading" />
    </template>
  </Suspense>
</template>

<style scoped>
.home-fallback {
  min-height: 60vh;
}
</style>

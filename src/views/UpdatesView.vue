<script setup lang="ts">
import AppContainer from '@/components/layout/AppContainer.vue'
import UpdatesContent from '@/components/updates/UpdatesContent.vue'
</script>

<template>
  <AppContainer>
    <Suspense>
      <UpdatesContent />
      <template #fallback>
        <div class="page-fallback" />
      </template>
    </Suspense>
  </AppContainer>
</template>

<style scoped>
.page-fallback {
  min-height: 50vh;
}
</style>

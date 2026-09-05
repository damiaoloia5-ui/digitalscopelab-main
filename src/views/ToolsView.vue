<script setup lang="ts">
import AppContainer from '@/components/layout/AppContainer.vue'
import ToolsContent from '@/components/tools/ToolsContent.vue'
</script>

<template>
  <AppContainer>
    <Suspense>
      <ToolsContent />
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

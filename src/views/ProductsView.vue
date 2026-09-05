<script setup lang="ts">
import AppContainer from '@/components/layout/AppContainer.vue'
import ProductsContent from '@/components/products/ProductsContent.vue'
</script>

<template>
  <AppContainer>
    <Suspense>
      <ProductsContent />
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

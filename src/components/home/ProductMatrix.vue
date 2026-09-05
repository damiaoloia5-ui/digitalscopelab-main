<script setup lang="ts">
import SectionHeader from '@/components/common/SectionHeader.vue'
import ProductCard from '@/components/products/ProductCard.vue'
import type { ServiceItem } from '@/types'

const props = defineProps<{
  services: readonly ServiceItem[]
}>()

// Non-uniform grid (UI_UX_PLAN §5.3): products & platform entries render as
// feature cards; supporting services render compact.
function tierOf(service: ServiceItem): 'feature' | 'compact' {
  return service.category === 'service' ? 'compact' : 'feature'
}

const featured = () => props.services.filter((s) => tierOf(s) === 'feature')
const compact = () => props.services.filter((s) => tierOf(s) === 'compact')
</script>

<template>
  <section class="matrix reveal">
    <SectionHeader
      eyebrow="Products & Services"
      title="The ecosystem, at a glance"
      description="产品与生态服务矩阵 —— 每个服务独立部署、独立演进，主站负责发现与连接。"
    >
      <template #action>
        <BaseButton variant="link" to="/products">View all →</BaseButton>
      </template>
    </SectionHeader>

    <div class="matrix__featured">
      <ProductCard
        v-for="service in featured()"
        :key="service.id"
        :service="service"
        tier="feature"
      />
    </div>

    <div class="matrix__compact">
      <ProductCard
        v-for="service in compact()"
        :key="service.id"
        :service="service"
        tier="compact"
      />
    </div>
  </section>
</template>

<style scoped>
.matrix__featured {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}

.matrix__compact {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

@media (min-width: 768px) {
  .matrix__featured {
    grid-template-columns: repeat(2, 1fr);
  }

  .matrix__compact {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

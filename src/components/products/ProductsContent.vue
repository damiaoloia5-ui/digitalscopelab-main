<script setup lang="ts">
import { useHead } from '@unhead/vue'

import SectionHeader from '@/components/common/SectionHeader.vue'
import ProductCard from '@/components/products/ProductCard.vue'
import StatusSummary from '@/components/products/StatusSummary.vue'
import { getServices } from '@/services/provider'
import type { ServiceCategory, ServiceItem } from '@/types'
import { countByStatus, groupServicesByCategory } from '@/utils/collection'

const services = await getServices()

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  product: 'Products',
  tool: 'Platform & Tools',
  service: 'Supporting Services',
  project: 'Projects',
}

const groups = groupServicesByCategory(services)
const counts = countByStatus(services)

function tierOf(service: ServiceItem): 'feature' | 'compact' {
  return service.category === 'service' ? 'compact' : 'feature'
}

// Structured data: SoftwareApplication for real, live products only.
const appsJsonLd = JSON.stringify(
  services
    .filter((service) => service.url && service.category !== 'service')
    .map((service) => ({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: service.name,
      url: service.url,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      ...(service.version ? { softwareVersion: service.version.replace(/^v/, '') } : {}),
      ...(service.description ? { description: service.description } : {}),
    })),
)

useHead({
  script: [{ type: 'application/ld+json', innerHTML: appsJsonLd }],
})
</script>

<template>
  <div class="products">
    <section class="section products__intro">
      <SectionHeader
        eyebrow="Product Matrix"
        :level="1"
        title="Products & Services"
        description="实验室的全部产品与生态服务。每个条目独立部署在二级域名，独立升级、独立故障隔离；主站只负责发现与连接。"
      />
      <StatusSummary :counts="counts" />
    </section>

    <section
      v-for="group in groups"
      :key="group.category"
      class="section products__group"
      :aria-label="CATEGORY_LABELS[group.category]"
    >
      <SectionHeader
        :eyebrow="'Matrix · ' + String(groups.indexOf(group) + 1).padStart(2, '0')"
        :title="CATEGORY_LABELS[group.category]"
      />
      <div class="products__grid">
        <ProductCard
          v-for="service in group.items"
          :key="service.id"
          :service="service"
          :tier="tierOf(service)"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.products__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

@media (min-width: 768px) {
  .products__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1280px) {
  .products__grid :deep(.product-card--compact) {
    grid-column: span 1;
  }
}
</style>

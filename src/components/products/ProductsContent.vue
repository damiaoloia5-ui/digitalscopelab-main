<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '@unhead/vue'

import SectionHeader from '@/components/common/SectionHeader.vue'
import ProductCard from '@/components/products/ProductCard.vue'
import StatusSummary from '@/components/products/StatusSummary.vue'
import { useI18n } from '@/locales'
import { getServices } from '@/services/provider'
import type { ServiceCategory, ServiceItem } from '@/types'
import { countByStatus, groupServicesByCategory } from '@/utils/collection'

const services = await getServices()

const { t, lt, locale } = useI18n()

const categoryLabels = computed<Record<ServiceCategory, string>>(() => t.value.products.categories)

const groups = groupServicesByCategory(services)
const counts = countByStatus(services)

function tierOf(service: ServiceItem): 'feature' | 'compact' {
  return service.category === 'service' ? 'compact' : 'feature'
}

// Structured data: SoftwareApplication for real, live products only,
// with the description in the page's language.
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
      inLanguage: locale.value,
      ...(service.version ? { softwareVersion: service.version.replace(/^v/, '') } : {}),
      ...(service.description ? { description: lt(service.description) } : {}),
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
        :eyebrow="t.products.eyebrow"
        :title="t.products.title"
        :description="t.products.desc"
        :level="1"
      />
      <StatusSummary :counts="counts" />
    </section>

    <section
      v-for="(group, index) in groups"
      :key="group.category"
      class="section products__group"
      :aria-label="categoryLabels[group.category]"
    >
      <SectionHeader
        :eyebrow="String(index + 1).padStart(2, '0')"
        :title="categoryLabels[group.category]"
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
</style>

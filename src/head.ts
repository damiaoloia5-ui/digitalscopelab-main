import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'

import { siteConfig } from '@/config/site'

/**
 * Site-level head, reactive to the active route.
 * Phase 1 scope: title + description. Phase 8 extends this single entry
 * point with canonical / OG / Twitter / JSON-LD.
 */
export function useSiteHead(): void {
  const route = useRoute()

  const siteTitle = `${siteConfig.name} — ${siteConfig.tagline}`
  const pageTitle = computed(() => {
    const metaTitle = route.meta.title
    return typeof metaTitle === 'string' ? metaTitle : ''
  })
  const description = computed(() => {
    const metaDescription = route.meta.description
    return typeof metaDescription === 'string' ? metaDescription : siteConfig.description
  })

  useHead({
    title: pageTitle,
    titleTemplate: (chunk) => (chunk ? `${chunk} · ${siteConfig.name}` : siteTitle),
    meta: [{ name: 'description', content: description }],
  })
}

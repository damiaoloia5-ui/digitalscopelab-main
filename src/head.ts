import { useHead } from '@unhead/vue'

import { siteConfig } from '@/config/site'

/**
 * Site-level default head: title + description.
 * Route-level meta overrides this in each view; canonical / OG / Twitter /
 * JSON-LD are added in Phase 8 on top of this single entry point.
 */
export function useSiteHead(): void {
  useHead({
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    meta: [{ name: 'description', content: siteConfig.description }],
  })
}

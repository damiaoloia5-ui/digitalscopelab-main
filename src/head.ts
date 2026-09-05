import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'

import { siteConfig, socials } from '@/config/site'

const SITE_URL: string = import.meta.env.VITE_SITE_URL || siteConfig.url

/**
 * Site-level head, reactive to the active route — the single SEO entry point
 * (ARCHITECTURE §8): title, description, canonical, Open Graph, Twitter card
 * and Organization/WebSite structured data. Route-specific JSON-LD is added
 * by the views that own the data (e.g. SoftwareApplication on /products).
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
  const socialTitle = computed(() =>
    pageTitle.value ? `${pageTitle.value} · ${siteConfig.name}` : siteTitle,
  )
  const canonical = computed(() => `${SITE_URL}${route.path}`)

  const jsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: siteConfig.name,
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.svg`,
      sameAs: [socials.github],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteConfig.name,
      url: SITE_URL,
    },
  ])

  useHead({
    title: pageTitle,
    titleTemplate: (chunk) => (chunk ? `${chunk} · ${siteConfig.name}` : siteTitle),
    meta: [
      { name: 'description', content: description },
      { property: 'og:site_name', content: siteConfig.name },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: socialTitle },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: `${SITE_URL}/og.png` },
      { property: 'og:locale', content: 'zh_CN' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: socialTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: `${SITE_URL}/og.png` },
    ],
    link: [{ rel: 'canonical', href: canonical }],
    script: [{ type: 'application/ld+json', innerHTML: jsonLd }],
  })
}

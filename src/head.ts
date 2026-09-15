import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'

import { siteConfig, socials } from '@/config/site'
import { alternatePath, localeKeyOf, messagesOf, resolveLocale } from '@/locales'

const SITE_URL: string = import.meta.env.VITE_SITE_URL || siteConfig.url

/**
 * Site-level head, reactive to the active route AND its language — the single
 * SEO entry point (ARCHITECTURE §8): localized title/description, canonical,
 * Open Graph (with locale alternates), Twitter card, hreflang alternates
 * (zh-CN / en / x-default), dynamic <html lang>, and structured data.
 */
export function useSiteHead(): void {
  const route = useRoute()

  const locale = computed(() => resolveLocale(route.path))
  const key = computed(() => localeKeyOf(locale.value))

  const siteTitle = `${siteConfig.name} — ${siteConfig.tagline}`
  const pageTitle = computed(() => route.meta.title?.[key.value] ?? '')
  const description = computed(
    () => route.meta.description?.[key.value] ?? messagesOf(locale.value).hero.sub,
  )
  const socialTitle = computed(() =>
    pageTitle.value ? `${pageTitle.value} · ${siteConfig.name}` : siteTitle,
  )
  const canonical = computed(() => `${SITE_URL}${route.path}`)
  const zhUrl = computed(() => `${SITE_URL}${alternatePath(route.path, 'zh-CN')}`)
  const enUrl = computed(() => `${SITE_URL}${alternatePath(route.path, 'en-US')}`)
  const ogLocale = computed(() => (locale.value === 'en-US' ? 'en_US' : 'zh_CN'))
  const ogLocaleAlt = computed(() => (locale.value === 'en-US' ? 'zh_CN' : 'en_US'))
  // Phase 6.2.3：OG 分语种分享图（1200×630，由 assets:brand 生成）
  const ogImage = computed(() =>
    locale.value === 'en-US' ? `${SITE_URL}/og-en.png` : `${SITE_URL}/og-zh.png`,
  )
  const ogImageAlt = computed(() =>
    locale.value === 'en-US'
      ? 'DigitalScopeLab — Built independently. Evolving for the long run.'
      : 'DigitalScopeLab — 独立构建，长期演进的技术生态',
  )

  const jsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: siteConfig.name,
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.svg`,
      sameAs: socials.github !== undefined ? [socials.github] : undefined,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteConfig.name,
      url: SITE_URL,
      inLanguage: ['zh-CN', 'en-US'],
    },
  ])

  useHead({
    title: pageTitle,
    titleTemplate: (chunk) => (chunk ? `${chunk} · ${siteConfig.name}` : siteTitle),
    htmlAttrs: { lang: locale },
    meta: [
      { name: 'description', content: description },
      { property: 'og:site_name', content: siteConfig.name },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: socialTitle },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: ogImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: ogImageAlt },
      { property: 'og:locale', content: ogLocale },
      { property: 'og:locale:alternate', content: ogLocaleAlt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: socialTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage },
    ],
    link: [
      { rel: 'canonical', href: canonical },
      { rel: 'alternate', hreflang: 'zh-CN', href: zhUrl },
      { rel: 'alternate', hreflang: 'en', href: enUrl },
      { rel: 'alternate', hreflang: 'x-default', href: zhUrl },
    ],
    script: [{ type: 'application/ld+json', innerHTML: jsonLd }],
  })
}

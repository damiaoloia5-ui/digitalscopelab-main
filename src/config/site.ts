/**
 * Site brand configuration.
 * Language policy (PRODUCT_PLAN §4.4): brand layer is English-only;
 * content layer (descriptions) is Chinese-first with English terms kept as-is.
 */
export const siteConfig = {
  name: 'DigitalScopeLab',
  slogan: 'See clearly. Build precisely.',
  tagline: 'Independent Software Lab & Digital Workspace',
  description: '独立软件实验室：打造制图平台、开发者工具与在线实用工具，从构想到生产。',
  url: 'https://digitalscopelab.com',
} as const

export type SiteConfig = typeof siteConfig

export interface NavLink {
  label: string
  to: string
}

/** Primary navigation — brand layer, English only. */
export const navLinks: readonly NavLink[] = Object.freeze([
  { label: 'Products', to: '/products' },
  { label: 'Tools', to: '/tools' },
  { label: 'Updates', to: '/updates' },
  { label: 'About', to: '/about' },
])

/** Social / external profiles. TODO: confirm the real GitHub org URL. */
export const socials = Object.freeze({
  github: 'https://github.com/digitalscopelab',
})

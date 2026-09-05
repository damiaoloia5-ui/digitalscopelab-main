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

/**
 * Site brand configuration — brand identity stays English by design.
 * All user-facing copy lives in src/locales/{zh-CN,en-US}.ts.
 */
export const siteConfig = {
  name: 'DigitalScopeLab',
  slogan: 'See clearly. Build precisely.',
  tagline: 'Independent Software Lab & Digital Workspace',
  url: 'https://digitalscopelab.com',
} as const

export type SiteConfig = typeof siteConfig

export interface NavLink {
  /** key into locale dictionary `nav` */
  key: 'products' | 'tools' | 'updates' | 'about'
  /** canonical (zh) path — resolve per language via useI18n().lp() */
  path: string
}

/** Primary navigation — labels resolved from the active locale. */
export const navLinks: readonly NavLink[] = Object.freeze([
  { key: 'products', path: '/products' },
  { key: 'tools', path: '/tools' },
  { key: 'updates', path: '/updates' },
  { key: 'about', path: '/about' },
])

/** Social / external profiles（Phase 8C）：真实 org 尚未建立 —— 不虚构占位链接；
 * 空对象时 Footer 隐藏 Connect 栏。建立后在此登记真实 URL。 */
export const socials: Readonly<Record<string, string>> = Object.freeze({})

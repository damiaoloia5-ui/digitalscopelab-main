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

/** Social / external profiles. TODO: confirm the real GitHub org URL. */
export const socials = Object.freeze({
  github: 'https://github.com/digitalscopelab',
})

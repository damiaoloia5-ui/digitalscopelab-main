import { computed } from 'vue'
import type { ComputedRef } from 'vue'
import { useRoute } from 'vue-router'

import { enUS } from './en-US'
import { zhCN } from './zh-CN'
import type { LocaleSchema } from './zh-CN'
import type { LocalizedText } from '@/types'

export type Locale = 'zh-CN' | 'en-US'
export type LocaleKey = keyof LocalizedText

/** Stored purely as a recorded preference — URLs always win, no redirects. */
export const LOCALE_STORAGE_KEY = 'dsl-locale'

const EN_PREFIX = '/en'

/**
 * Locale is a pure function of the URL path (SSG-safe: no mutable global).
 * Anything under /en is English; everything else (including the 404 catch-all
 * without the prefix) is Chinese, the default tree.
 */
export function resolveLocale(path: string): Locale {
  return path === EN_PREFIX || path.startsWith(`${EN_PREFIX}/`) ? 'en-US' : 'zh-CN'
}

export function localeKeyOf(locale: Locale): LocaleKey {
  return locale === 'en-US' ? 'enUS' : 'zhCN'
}

/** Map a path to the equivalent path in the other language tree. */
export function alternatePath(path: string, target: Locale): string {
  const isEn = resolveLocale(path) === 'en-US'
  const stripped = isEn ? path.slice(EN_PREFIX.length) || '/' : path
  if (target === 'en-US') return stripped === '/' ? EN_PREFIX : `${EN_PREFIX}${stripped}`
  return stripped
}

export function pick(text: LocalizedText, locale: Locale): string {
  return text[localeKeyOf(locale)]
}

/** Messages for a locale, fully typed. */
export function messagesOf(locale: Locale): LocaleSchema {
  return locale === 'en-US' ? enUS : zhCN
}

/** Locale-aware date/number formatting (UI_UX_PLAN language rules). */
export function formatDate(isoDate: string, locale: Locale): string {
  const date = new Date(`${isoDate}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return isoDate
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale).format(value)
}

/**
 * The i18n composable — locale derives from the current route path, so the
 * same component tree serves both languages under SSG without leakage.
 */
export function useI18n() {
  const route = useRoute()

  const locale: ComputedRef<Locale> = computed(() => resolveLocale(route.path))
  const t: ComputedRef<LocaleSchema> = computed(() => messagesOf(locale.value))

  /** Locale-aware internal path builder: lp('/products') → '/en/products'. */
  const lp = (path: string): string => alternatePath(path, locale.value)

  return {
    locale,
    t,
    lp,
    /** Pick the current locale from a LocalizedText value. */
    lt: (text: LocalizedText): string => pick(text, locale.value),
    formatDate: (isoDate: string): string => formatDate(isoDate, locale.value),
    formatNumber: (value: number): string => formatNumber(value, locale.value),
  }
}

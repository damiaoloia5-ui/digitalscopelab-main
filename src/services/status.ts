import type { ServiceStatus } from '@/types'

/**
 * Canonical status iteration order. Presentation labels live in the locale
 * dictionaries (locales/*.ts → status); this module remains the seam for the
 * v0.3 Status API (ServiceStatusInfo).
 */
export const STATUS_ORDER: readonly ServiceStatus[] = Object.freeze([
  'online',
  'beta',
  'development',
  'maintenance',
  'offline',
])

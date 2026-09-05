import type { ServiceStatus } from '@/types'

/**
 * Status presentation metadata — the ONLY place status labels live.
 * Labels are English (brand layer, PRODUCT_PLAN §4.4); colors are applied
 * via CSS custom properties per status in StatusBadge.
 */
export const STATUS_META: Readonly<Record<ServiceStatus, { label: string }>> = Object.freeze({
  online: { label: 'Operational' },
  beta: { label: 'Beta' },
  development: { label: 'In Development' },
  maintenance: { label: 'Maintenance' },
  offline: { label: 'Offline' },
})

/** Update type presentation metadata (labels are brand-layer English). */
export const UPDATE_TYPE_META: Readonly<Record<string, { label: string }>> = Object.freeze({
  release: { label: 'Release' },
  milestone: { label: 'Milestone' },
  post: { label: 'Post' },
  announcement: { label: 'Announcement' },
})

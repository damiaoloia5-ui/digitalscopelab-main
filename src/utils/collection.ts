import type { UpdateEntry } from '@/types'

/**
 * Phase 6.2.5：services 模型收编后，本模块只保留 updates 工具；
 * 产品生态统计与查询统一走 config/ecosystem.ts（唯一事实源）。
 */

/** Newest-first updates (defensive: sorts regardless of config order). */
export function latestUpdates(list: readonly UpdateEntry[], take: number): UpdateEntry[] {
  return [...list]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, take)
}

import { computed } from 'vue'

import { useEcosystem } from '@/services/provider'
import { useI18n } from '@/locales'
import type { EcosystemStatus } from '@/types'

/**
 * 生态状态汇总（Phase 6.2.5 唯一口径）：
 * 首页 Hero 与产品目录页共用同一行统计——数据只来自 ecosystem 配置，
 * 旧 services 模型的双口径已收编（services.ts 删除）。
 */
export function useEcosystemSummary() {
  const ecosystem = useEcosystem()
  const { t, formatNumber } = useI18n()

  const counts = computed(() => {
    const by = new Map<EcosystemStatus, number>()
    for (const entry of ecosystem) {
      by.set(entry.status, (by.get(entry.status) ?? 0) + 1)
    }
    return by
  })

  /** zh：5 个成员 · 1 已上线 · 2 测试版 · 1 内测版 · 1 规划中（只列非零状态） */
  const line = computed(() => {
    const parts = [`${formatNumber(ecosystem.length)} ${t.value.products.memberUnit}`]
    for (const status of ['live', 'beta', 'alpha', 'planned', 'maintenance', 'offline'] as const) {
      const count = counts.value.get(status) ?? 0
      if (count > 0) parts.push(`${formatNumber(count)} ${t.value.ecosystemStatus[status]}`)
    }
    return parts.join(' · ')
  })

  return { counts, line }
}

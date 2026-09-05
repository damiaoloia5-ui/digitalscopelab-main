import type { ServiceCategory, ServiceItem, ServiceStatus, UpdateEntry } from '@/types'

/** Sort services by their order weight (stable fallback: id). */
export function sortServices(list: readonly ServiceItem[]): ServiceItem[] {
  return [...list].sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.id.localeCompare(b.id))
}

/** Group services by category, preserving the given category order. */
export function groupServicesByCategory(
  list: readonly ServiceItem[],
  order: readonly ServiceCategory[] = ['product', 'tool', 'service', 'project'],
): { category: ServiceCategory; items: ServiceItem[] }[] {
  return order
    .map((category) => ({
      category,
      items: sortServices(list.filter((service) => service.category === category)),
    }))
    .filter((group) => group.items.length > 0)
}

/** Count services per status (missing statuses count as 0). */
export function countByStatus(list: readonly ServiceItem[]): Record<ServiceStatus, number> {
  const counts: Record<ServiceStatus, number> = {
    online: 0,
    beta: 0,
    development: 0,
    maintenance: 0,
    offline: 0,
  }
  for (const service of list) {
    counts[service.status] += 1
  }
  return counts
}

/** Newest-first updates (defensive: sorts regardless of config order). */
export function latestUpdates(list: readonly UpdateEntry[], take: number): UpdateEntry[] {
  return [...list]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, take)
}

export function findService(list: readonly ServiceItem[], id: string): ServiceItem | undefined {
  return list.find((service) => service.id === id)
}

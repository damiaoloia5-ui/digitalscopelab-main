import { services } from '@/config/services'
import { toolGroups, tools } from '@/config/tools'
import { updates } from '@/config/updates'
import type { ServiceItem, ToolGroup, ToolItem, UpdateEntry } from '@/types'

/**
 * Data-source boundary layer (ARCHITECTURE §3).
 *
 * Every API here is async BY DESIGN from day one: V0.1 resolves local
 * configuration snapshots, v0.3+ may swap the internals for HTTP + caching
 * without touching a single call site — that is the config → API migration
 * seam. Callers must never import config files directly.
 */

export async function getServices(): Promise<readonly ServiceItem[]> {
  return services
}

export async function getServiceById(id: string): Promise<ServiceItem | undefined> {
  return services.find((service) => service.id === id)
}

export async function getTools(): Promise<readonly ToolItem[]> {
  return tools
}

export async function getToolGroups(): Promise<readonly ToolGroup[]> {
  return toolGroups
}

export async function getUpdates(): Promise<readonly UpdateEntry[]> {
  return updates
}

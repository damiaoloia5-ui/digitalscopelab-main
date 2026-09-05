/**
 * Domain types — single source of truth for the whole app.
 * Extended in Phase 4 with the full service/tool/update models.
 */

export type ThemeMode = 'light' | 'dark' | 'system'

export type ServiceStatus = 'online' | 'beta' | 'development' | 'maintenance' | 'offline'

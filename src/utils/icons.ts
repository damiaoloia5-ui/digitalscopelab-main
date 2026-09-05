import type { Component } from 'vue'
import { BookOpen, Compass, Newspaper, Terminal, Workflow, Wrench } from 'lucide-vue-next'

/**
 * Icon keys used by config files → lucide components.
 * Explicit map (not dynamic import) keeps tree-shaking effective.
 */
const ICON_MAP: Readonly<Record<string, Component>> = Object.freeze({
  workflow: Workflow,
  terminal: Terminal,
  wrench: Wrench,
  newspaper: Newspaper,
  compass: Compass,
  'book-open': BookOpen,
})

export const FALLBACK_ICON: Component = Wrench

export function resolveIcon(name?: string): Component {
  if (!name) return FALLBACK_ICON
  return ICON_MAP[name] ?? FALLBACK_ICON
}

import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import { useIntersectionObserver, usePreferredReducedMotion } from '@vueuse/core'

/**
 * One-shot scroll reveal for `.reveal` descendants (UI_UX_PLAN §8).
 * - Client-only (onMounted) → SSG safe.
 * - Honors prefers-reduced-motion: content renders immediately.
 * - Elements only start hidden when JS is present (html.js gate in
 *   utilities.css), so non-JS visitors and crawlers always see content.
 */
export function useScrollReveal(root: Ref<HTMLElement | null>): void {
  const reduced = usePreferredReducedMotion()

  onMounted(() => {
    if (reduced.value === 'reduce') return
    const targets = root.value?.querySelectorAll<HTMLElement>('.reveal')
    targets?.forEach((element) => {
      const { stop } = useIntersectionObserver(
        element,
        ([entry]) => {
          if (entry?.isIntersecting) {
            element.classList.add('is-revealed')
            stop()
          }
        },
        { threshold: 0.15 },
      )
    })
  })
}

/** Convenience ref wrapper for template usage. */
export function useRevealRoot(): Ref<HTMLElement | null> {
  return ref(null)
}

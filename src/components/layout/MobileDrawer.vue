<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'

import LocaleToggle from '@/components/common/LocaleToggle.vue'
import { navLinks, socials } from '@/config/site'
import { useI18n } from '@/locales'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const { t, lp } = useI18n()

const panel = ref<HTMLElement | null>(null)

watch(
  () => props.open,
  async (open) => {
    // SSG 预渲染每页都会以 immediate 触发一次本回调，Node 侧无 document
    if (typeof document === 'undefined') return
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) {
      await nextTick()
      const first = panel.value?.querySelector<HTMLElement>('a[href], button')
      first?.focus()
    }
  },
  { immediate: true },
)

onUnmounted(() => {
  document.body.style.overflow = ''
})

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    emit('close')
    return
  }
  if (event.key !== 'Tab') return

  const focusables = panel.value?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
  if (!focusables || focusables.length === 0) return

  const first = focusables[0]!
  const last = focusables[focusables.length - 1]!

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="open" class="mobile-drawer__overlay" @click="emit('close')">
        <nav
          id="mobile-nav"
          ref="panel"
          class="mobile-drawer"
          :aria-label="t.a11y.mobileNav"
          @click.stop
          @keydown="onKeydown"
        >
          <ul class="mobile-drawer__list">
            <li v-for="link in navLinks" :key="link.key">
              <RouterLink :to="lp(link.path)" class="mobile-drawer__link" @click="emit('close')">
                {{ t.nav[link.key] }}
              </RouterLink>
            </li>
          </ul>
          <div class="mobile-drawer__footer">
            <LocaleToggle />
            <a
              v-if="socials.github !== undefined"
              :href="socials.github"
              class="mobile-drawer__link"
              target="_blank"
              rel="noopener noreferrer"
              @click="emit('close')"
            >
              GitHub ↗
            </a>
          </div>
        </nav>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.mobile-drawer__overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-overlay);
  background: rgb(0 0 0 / 0.4);
}

.mobile-drawer {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(320px, 85vw);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: var(--space-8) var(--space-6);
  background: var(--bg-elevated);
  border-left: 1px solid var(--border);
  box-shadow: var(--shadow-lg);
}

.mobile-drawer__list {
  display: grid;
  gap: var(--space-1);
}

.mobile-drawer__link {
  display: block;
  padding: var(--space-3) var(--space-3);
  border-radius: var(--radius-md);
  font-size: var(--fs-body-l);
  font-weight: 500;
  color: var(--text-primary);
}

.mobile-drawer__link:hover {
  background: var(--bg-subtle);
}

.mobile-drawer__footer {
  display: grid;
  gap: var(--space-4);
  justify-items: start;
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity var(--dur-base) var(--ease);
}

.drawer-enter-active .mobile-drawer,
.drawer-leave-active .mobile-drawer {
  transition: transform var(--dur-base) var(--ease);
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-from .mobile-drawer,
.drawer-leave-to .mobile-drawer {
  transform: translateX(100%);
}
</style>

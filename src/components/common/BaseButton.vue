<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'link'
    size?: 'sm' | 'md' | 'lg'
    to?: string
    href?: string
    type?: 'button' | 'submit'
  }>(),
  { variant: 'secondary', size: 'md', to: undefined, href: undefined, type: 'button' },
)

const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'))

const bindings = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href, target: '_blank', rel: 'noopener noreferrer' }
  return { type: props.type }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="bindings"
    class="base-button"
    :class="[`base-button--${variant}`, `base-button--${size}`]"
  >
    <slot />
  </component>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-family: var(--font-sans);
  font-weight: 550;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--dur-fast) var(--ease),
    border-color var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease),
    transform var(--dur-fast) var(--ease);
}

.base-button:active {
  transform: translateY(1px);
}

/* sizes */
.base-button--sm {
  min-height: 32px;
  padding: var(--space-2) var(--space-3);
  font-size: var(--fs-body-s);
  border-radius: var(--radius-sm);
}

.base-button--md {
  min-height: 40px;
  padding: var(--space-3) var(--space-4);
  font-size: var(--fs-body);
  border-radius: var(--radius-md);
}

.base-button--lg {
  min-height: 44px;
  padding: var(--space-3) var(--space-6);
  font-size: var(--fs-body-l);
  border-radius: var(--radius-md);
}

/* variants */
.base-button--primary {
  background: var(--accent-fill);
  color: var(--accent-contrast);
  border: 1px solid transparent;
}

.base-button--primary:hover {
  background: var(--accent-strong);
}

.base-button--secondary {
  background: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
}

.base-button--secondary:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.base-button--ghost {
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid transparent;
}

.base-button--ghost:hover {
  background: var(--bg-subtle);
  color: var(--text-primary);
}

.base-button--link {
  min-height: auto;
  padding: 0;
  background: none;
  border: none;
  color: var(--accent);
  border-radius: 0;
}

.base-button--link:hover {
  color: var(--accent-strong);
}
</style>

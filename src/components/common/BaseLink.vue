<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = withDefaults(
  defineProps<{
    to?: string
    href?: string
  }>(),
  { to: undefined, href: undefined },
)

const tag = computed(() => (props.to ? RouterLink : 'a'))

const bindings = computed(() => {
  if (props.to) return { to: props.to }
  return { href: props.href, target: '_blank', rel: 'noopener noreferrer' }
})
</script>

<template>
  <component :is="tag" v-bind="bindings" class="base-link">
    <slot />
  </component>
</template>

<style scoped>
.base-link {
  color: var(--accent);
  font-weight: 500;
  text-decoration: none;
  transition: color var(--dur-fast) var(--ease);
}

.base-link:hover {
  color: var(--accent-strong);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>

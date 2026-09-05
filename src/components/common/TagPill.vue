<template>
  <span class="tag-pill">
    <slot />
  </span>
</template>

<style scoped>
.tag-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px var(--space-2);
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  font-family: var(--font-mono);
  font-size: var(--fs-label);
  color: var(--text-secondary);
  white-space: nowrap;
}
</style>

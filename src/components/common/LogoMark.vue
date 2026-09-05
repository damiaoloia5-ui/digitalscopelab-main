<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number
  }>(),
  { size: 28 },
)
</script>

<template>
  <!-- Reticle mark: focus ring + crosshair ticks + signal arc (UI_UX_PLAN §2.2) -->
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    class="logo-mark"
  >
    <circle cx="16" cy="16" r="11.5" stroke="currentColor" stroke-width="1.5" />
    <path d="M16 1.5v5M16 25.5v5M1.5 16h5M25.5 16h5" stroke="currentColor" stroke-width="1.5" />
    <path
      d="M23.2 6.4a11.5 11.5 0 0 1 4.3 9.6"
      stroke="var(--accent)"
      stroke-width="2.4"
      stroke-linecap="round"
    />
    <circle cx="16" cy="16" r="1.8" fill="var(--accent)" />
  </svg>
</template>

<style scoped>
.logo-mark {
  flex-shrink: 0;
  color: var(--text-primary);
}
</style>

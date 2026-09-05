<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    eyebrow: string
    title: string
    description?: string
    center?: boolean
    /** heading level: pass 1 for the page's single h1 (intro sections) */
    level?: 1 | 2
  }>(),
  { description: undefined, center: false, level: 2 },
)

const headingTag = () => `h${props.level}`
</script>

<template>
  <header class="section-header" :class="{ 'section-header--center': center }">
    <p class="mono-label section-header__eyebrow">{{ eyebrow }}</p>
    <div class="section-header__row">
      <component :is="headingTag()" class="section-header__title">{{ title }}</component>
      <span class="trace-line" aria-hidden="true" />
      <div v-if="$slots.action" class="section-header__action">
        <slot name="action" />
      </div>
    </div>
    <p v-if="description" class="section-header__desc">{{ description }}</p>
  </header>
</template>

<style scoped>
.section-header {
  display: grid;
  gap: var(--space-3);
  margin-bottom: var(--space-8);
}

.section-header__eyebrow::before {
  content: '◆';
  margin-right: var(--space-2);
  font-size: 0.6em;
  color: var(--accent);
  vertical-align: 1px;
}

.section-header__row {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.section-header__title {
  font-size: var(--fs-heading-2);
}

.section-header__action {
  flex-shrink: 0;
}

.section-header__desc {
  max-width: 62ch;
  color: var(--text-secondary);
}

.section-header--center {
  justify-items: center;
  text-align: center;
}

.section-header--center .section-header__row {
  flex-direction: column;
  gap: var(--space-2);
}

.section-header--center .trace-line {
  width: 96px;
  background: linear-gradient(to right, transparent, var(--border-strong), transparent);
}

.section-header--center .section-header__desc {
  margin-inline: auto;
}
</style>

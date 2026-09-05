<script setup lang="ts">
import { computed } from 'vue'

import { resolveIcon } from '@/utils/icons'

const props = withDefaults(
  defineProps<{
    icon?: string
    size?: number
  }>(),
  { icon: undefined, size: 18 },
)

const iconComponent = computed(() => resolveIcon(props.icon))
</script>

<template>
  <component :is="iconComponent" :size="size" aria-hidden="true" class="service-icon" />
</template>

<style scoped>
.service-icon {
  flex-shrink: 0;
}
</style>

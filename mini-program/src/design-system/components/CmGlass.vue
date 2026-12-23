<script setup lang="ts">
import type { CmGlassLevel, CmGlassMode } from '../types'

const props = withDefaults(defineProps<{
  level?: CmGlassLevel
  mode?: CmGlassMode
  padded?: boolean
}>(), {
  level: 'subtle',
  mode: 'auto',
  padded: false,
})
</script>

<template>
  <view
    class="cm-glass"
    :class="[
      `cm-glass--${props.level}`,
      props.mode === 'fallback' ? 'cm-glass--fallback' : '',
      props.mode === 'low' ? 'cm-glass--low' : '',
      props.padded ? 'cm-glass--padded' : '',
    ]"
  >
    <view class="cm-glass__highlight" aria-hidden="true" />
    <slot />
  </view>
</template>

<style scoped lang="scss">
@use '../styles/glass';

.cm-glass--padded {
  padding: 16px;
}
</style>

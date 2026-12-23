<script setup lang="ts">
const props = withDefaults(defineProps<{
  gap?: number
}>(), {
  gap: 12,
})
</script>

<template>
  <view class="cm-bento" :style="{ gap: `${props.gap}px` }">
    <slot />
  </view>
</template>

<style scoped lang="scss">
.cm-bento {
  display: flex;
  flex-wrap: wrap;
}
</style>

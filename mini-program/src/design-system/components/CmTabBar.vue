<script setup lang="ts">
import CmGlass from './CmGlass.vue'
import type { CmGlassMode, CmTabItem } from '../types'

const props = withDefaults(defineProps<{
  items: CmTabItem[]
  modelValue: string
  mode?: CmGlassMode
  safeBottom?: number
}>(), {
  mode: 'auto',
  safeBottom: 0,
})

const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void
  (event: 'change', value: string): void
}>()

function select(id: string) {
  if (id === props.modelValue) return
  emit('update:modelValue', id)
  emit('change', id)
}
</script>

<template>
  <view class="cm-tabbar-wrap" :style="{ paddingBottom: `${props.safeBottom}px` }">
    <CmGlass class="cm-tabbar" level="floating" :mode="props.mode">
      <view class="cm-tabbar__inner">
        <button
          v-for="item in props.items"
          :key="item.id"
          class="cm-tabbar__item cm-pressable"
          :class="{ 'is-selected': item.id === props.modelValue }"
          hover-class="is-pressed"
          :aria-label="item.label"
          @tap="select(item.id)"
        >
          <image
            class="cm-tabbar__icon"
            :src="item.id === props.modelValue ? item.selectedIcon : item.icon"
            mode="aspectFit"
            aria-hidden="true"
          />
          <text class="cm-tabbar__label">{{ item.label }}</text>
        </button>
      </view>
    </CmGlass>
  </view>
</template>

<style scoped lang="scss">
@use '../styles/animations';

.cm-tabbar-wrap {
  position: fixed;
  right: 16px;
  bottom: 12px;
  left: 16px;
  z-index: 20;
}

.cm-tabbar__inner {
  display: flex;
  min-height: 64px;
  align-items: center;
  padding: 6px;
}

.cm-tabbar__item {
  display: flex;
  flex: 1;
  min-width: 44px;
  min-height: 52px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: #153b75;
}

.cm-tabbar__item::after { border: 0; }
.cm-tabbar__item.is-selected { color: #2563eb; }

.cm-tabbar__icon {
  width: 24px;
  height: 24px;
}

.cm-tabbar__label {
  margin-top: 2px;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
}
</style>

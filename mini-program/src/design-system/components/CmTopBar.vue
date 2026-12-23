<script setup lang="ts">
import CmGlass from './CmGlass.vue'
import type { CmGlassMode } from '../types'

const props = withDefaults(defineProps<{
  title: string
  showBack?: boolean
  mode?: CmGlassMode
  topInset?: number
  capsuleRight?: number
}>(), {
  showBack: false,
  mode: 'auto',
  topInset: 64,
  capsuleRight: 96,
})

const emit = defineEmits<{
  (event: 'back'): void
}>()
</script>

<template>
  <view class="cm-topbar" :style="{ paddingTop: `${Math.max(props.topInset - 44, 20)}px` }">
    <CmGlass class="cm-topbar__bar" level="floating" :mode="props.mode">
      <view class="cm-topbar__inner" :style="{ paddingRight: `${props.capsuleRight}px` }">
        <button
          v-if="props.showBack"
          class="cm-topbar__back"
          hover-class="is-pressed"
          aria-label="返回"
          @tap="emit('back')"
        >
          <image class="cm-topbar__icon" src="/static/cm-icons/chevron-left.svg" mode="aspectFit" aria-hidden="true" />
        </button>
        <text class="cm-topbar__title">{{ props.title }}</text>
        <view class="cm-topbar__extra">
          <slot name="extra" />
        </view>
      </view>
    </CmGlass>
  </view>
</template>

<style scoped lang="scss">
.cm-topbar {
  position: sticky;
  top: 0;
  z-index: 15;
  padding: 8px 16px 0;
}

.cm-topbar__inner {
  display: flex;
  min-height: 44px;
  align-items: center;
  padding-left: 4px;
}

.cm-topbar__back {
  display: flex;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
}

.cm-topbar__back::after { border: 0; }

.cm-topbar__icon {
  width: 20px;
  height: 20px;
}

.cm-topbar__title {
  flex: 1;
  overflow: hidden;
  color: #153b75;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cm-topbar__extra {
  display: flex;
  align-items: center;
}
</style>

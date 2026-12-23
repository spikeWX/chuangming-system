<script setup lang="ts">
import CmGlass from './CmGlass.vue'
import type { CmCardVariant, CmGlassMode } from '../types'

const props = withDefaults(defineProps<{
  variant?: CmCardVariant
  mode?: CmGlassMode
  title?: string
  meta?: string
}>(), {
  variant: 'plain',
  mode: 'auto',
  title: '',
  meta: '',
})
</script>

<template>
  <CmGlass v-if="props.variant === 'glass'" level="subtle" :mode="props.mode" class="cm-card cm-card--glass">
    <view class="cm-card__body">
      <text v-if="props.title" class="cm-card__title">{{ props.title }}</text>
      <text v-if="props.meta" class="cm-card__meta">{{ props.meta }}</text>
      <slot />
      <view v-if="$slots.footer" class="cm-card__footer">
        <slot name="footer" />
      </view>
    </view>
  </CmGlass>

  <view v-else class="cm-card" :class="`cm-card--${props.variant}`">
    <text v-if="props.title" class="cm-card__title">{{ props.title }}</text>
    <text v-if="props.meta" class="cm-card__meta">{{ props.meta }}</text>
    <slot />
    <view v-if="$slots.footer" class="cm-card__footer">
      <slot name="footer" />
    </view>
  </view>
</template>

<style scoped lang="scss">
.cm-card {
  box-sizing: border-box;
  padding: 16px;
  border: 1px solid #d8e2ef;
  border-radius: 16px;
  background: #fff;
}

.cm-card--glass {
  padding: 0;
  border: 0;
  background: transparent;
}

.cm-card--bento {
  min-height: 112px;
  background: #f7fafd;
}

.cm-card__body { padding: 16px; }
.cm-card__title {
  display: block;
  color: #153b75;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
}
.cm-card__meta {
  display: block;
  margin-top: 4px;
  color: #52657b;
  font-size: 13px;
  line-height: 20px;
}
.cm-card__footer { margin-top: 12px; }
</style>

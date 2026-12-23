<script setup lang="ts">
import type { CmButtonVariant } from '../types'

const props = withDefaults(defineProps<{
  variant?: CmButtonVariant
  loading?: boolean
  disabled?: boolean
  compact?: boolean
  block?: boolean
}>(), {
  variant: 'primary',
  loading: false,
  disabled: false,
  compact: false,
  block: false,
})

const emit = defineEmits<{
  (event: 'press'): void
}>()

function onPress() {
  if (!props.disabled && !props.loading) emit('press')
}
</script>

<template>
  <button
    class="cm-button cm-pressable"
    :class="[
      `cm-button--${props.variant}`,
      props.compact ? 'cm-button--compact' : '',
      props.block ? 'cm-button--block' : '',
      props.loading ? 'is-loading' : '',
      props.disabled ? 'is-disabled' : '',
    ]"
    :disabled="props.disabled || props.loading"
    :hover-class="props.disabled || props.loading ? 'none' : 'is-pressed'"
    @tap="onPress"
  >
    <view v-if="props.loading" class="cm-button__spinner" aria-hidden="true" />
    <text>{{ props.loading ? '处理中' : '' }}</text>
    <slot v-if="!props.loading" />
  </button>
</template>

<style scoped lang="scss">
@use '../styles/animations';

.cm-button {
  box-sizing: border-box;
  display: flex;
  min-width: 44px;
  min-height: 48px;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0 16px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: #2563eb;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.cm-button::after { border: 0; }
.cm-button--compact { min-height: 44px; }
.cm-button--block { width: 100%; }
.cm-button--secondary,
.cm-button--ghost {
  background: #fff;
  color: #2563eb;
}
.cm-button--secondary { border-color: #2563eb; }
.cm-button--danger { background: #b91c1c; }
.cm-button.is-pressed.cm-button--primary { background: #1d4ed8; }
.cm-button.is-pressed.cm-button--secondary,
.cm-button.is-pressed.cm-button--ghost { background: #eaf1ff; }
.cm-button.is-pressed.cm-button--danger { background: #991b1b; }
.cm-button.is-disabled,
.cm-button[disabled] {
  background: #e6ecf4;
  border-color: #d8e2ef;
  color: #52657b;
}

.cm-button__spinner {
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  margin-right: 8px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: cm-spin 800ms linear infinite;
}
</style>

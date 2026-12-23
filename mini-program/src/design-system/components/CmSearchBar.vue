<script setup lang="ts">
import { shallowRef } from 'vue'
import CmGlass from './CmGlass.vue'
import type { CmGlassMode } from '../types'

const props = withDefaults(defineProps<{
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  mode?: CmGlassMode
}>(), {
  modelValue: '',
  placeholder: '搜索项目或活动',
  disabled: false,
  mode: 'auto',
})

const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void
  (event: 'search', value: string): void
  (event: 'clear'): void
  (event: 'focus'): void
  (event: 'blur'): void
}>()

const focused = shallowRef(false)

function onInput(event: Event) {
  const detail = (event as Event & { detail?: { value?: string } }).detail
  emit('update:modelValue', detail?.value ?? '')
}

function onFocus() {
  focused.value = true
  emit('focus')
}

function onBlur() {
  focused.value = false
  emit('blur')
}

function clear() {
  if (props.disabled) return
  emit('update:modelValue', '')
  emit('clear')
}

function search() {
  emit('search', props.modelValue)
}
</script>

<template>
  <CmGlass
    class="cm-search"
    :class="{ 'is-focused': focused, 'is-disabled': props.disabled }"
    level="subtle"
    :mode="props.mode"
  >
    <view class="cm-search__inner">
      <image class="cm-search__icon" src="/static/cm-icons/search.svg" mode="aspectFit" aria-hidden="true" />
      <input
        class="cm-search__input"
        :value="props.modelValue"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        confirm-type="search"
        placeholder-class="cm-search__placeholder"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
        @confirm="search"
      />
      <button
        v-if="props.modelValue"
        class="cm-search__clear"
        :disabled="props.disabled"
        hover-class="none"
        aria-label="清除搜索"
        @tap="clear"
      >
        <image class="cm-search__icon" src="/static/cm-icons/close.svg" mode="aspectFit" aria-hidden="true" />
      </button>
    </view>
  </CmGlass>
</template>

<style scoped lang="scss">
.cm-search { width: 100%; }
.cm-search.is-focused { border-color: #2563eb; }
.cm-search.is-disabled { opacity: 0.56; }

.cm-search__inner {
  display: flex;
  min-height: 44px;
  align-items: center;
  padding: 0 8px 0 12px;
}

.cm-search__icon {
  width: 20px;
  height: 20px;
}

.cm-search__input {
  flex: 1;
  min-width: 0;
  height: 44px;
  margin: 0 8px;
  color: #263d57;
  font-size: 16px;
}

.cm-search__placeholder { color: #52657b; }

.cm-search__clear {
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

.cm-search__clear::after { border: 0; }
</style>

<script setup lang="ts">
import tokens from '../../../Chuangming-Brand-Assets/04-UI-Design-System/design-tokens.json'

const props = withDefaults(defineProps<{
  sloganSrc: string
  logoSrc: string
  agreed?: boolean
  loading?: boolean
  disabled?: boolean
  agreementError?: string
  errorMessage?: string
  topInset?: number
  bottomInset?: number
}>(), { agreed: false, loading: false, disabled: false, topInset: 0, bottomInset: 0 })

const emit = defineEmits<{
  (event: 'login'): void
  (event: 'update:agreed', value: boolean): void
  (event: 'open-terms'): void
  (event: 'open-privacy'): void
}>()

const copy = tokens.components.loginScreen.copy

function login() {
  if (!props.disabled && !props.loading) emit('login')
}

function toggleAgreement() {
  if (!props.loading) emit('update:agreed', !props.agreed)
}
</script>

<template>
  <view
    class="cm-login-screen"
    :style="{ paddingTop: props.topInset + 'px', paddingBottom: props.bottomInset + 'px' }"
  >
    <view class="cm-login-screen__brand">
      <image class="cm-login-screen__slogan" :src="props.sloganSrc" mode="aspectFit" :aria-label="copy.slogan" />
      <view class="cm-login-screen__logo-plate">
        <image class="cm-login-screen__logo" :src="props.logoSrc" mode="aspectFit" aria-label="CM" />
      </view>
      <text class="cm-login-screen__name">{{ copy.chinese }}</text>
    </view>

    <view class="cm-login-screen__actions">
      <view class="cm-login-screen__feedback" aria-live="polite">
        <text v-if="props.errorMessage" class="cm-login-screen__error">{{ props.errorMessage }}</text>
      </view>
      <button
        class="cm-login-screen__submit"
        :class="{ 'is-disabled': props.disabled && !props.loading }"
        :disabled="props.disabled || props.loading"
        :hover-class="props.disabled || props.loading ? 'none' : 'is-pressed'"
        @tap="login"
      >
        <view v-if="props.loading" class="cm-login-screen__spinner" aria-hidden="true" />
        <text>{{ props.loading ? '登录中…' : props.errorMessage ? '重新登录' : '微信一键登录' }}</text>
      </button>

      <view class="cm-login-screen__consent">
        <button
          class="cm-login-screen__check-hit"
          role="checkbox"
          aria-label="同意用户协议和隐私政策"
          :aria-checked="props.agreed"
          :disabled="props.loading"
          hover-class="none"
          @tap="toggleAgreement"
        >
          <view
            class="cm-login-screen__check-box"
            :class="{ 'is-checked': props.agreed, 'is-invalid': !props.agreed && props.agreementError }"
          />
        </button>
        <view class="cm-login-screen__consent-copy">
          <text>我已阅读并同意</text>
          <text class="cm-login-screen__link" @tap.stop="emit('open-terms')">《用户协议》</text>
          <text>与</text>
          <text class="cm-login-screen__link" @tap.stop="emit('open-privacy')">《隐私政策》</text>
        </view>
      </view>
      <view class="cm-login-screen__hint" aria-live="polite">
        <text v-if="!props.agreed && props.agreementError">{{ props.agreementError }}</text>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
@use '../../../Chuangming-Brand-Assets/04-UI-Design-System/login-screen';
</style>

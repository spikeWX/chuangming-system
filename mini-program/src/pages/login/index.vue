<script setup lang="ts">
import { shallowRef } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import LoginScreen from '../../components/LoginScreen.vue'
import { fetchMeta, loginWithTestRole, loginWithWeChat, ApiError } from '../../services/api'
import { setSession } from '../../services/session'

const agreed = shallowRef(false)
const loading = shallowRef(false)
const agreementError = shallowRef('')
const loginError = shallowRef('')
const redirect = shallowRef('/pages/projects/index')
const statusBarHeight = shallowRef(20)
const topInset = shallowRef(64)
const bottomInset = shallowRef(0)
const testLoginEnabled = shallowRef(true)
const wechatConfigured = shallowRef(false)
const showTestIdentities = shallowRef(false)

onLoad(async (query) => {
  if (query?.redirect) redirect.value = decodeURIComponent(String(query.redirect))
  const windowInfo = uni.getWindowInfo()
  const capsule = uni.getMenuButtonBoundingClientRect()
  statusBarHeight.value = windowInfo.statusBarHeight || 20
  topInset.value = Math.max(capsule.bottom + 8, statusBarHeight.value + 44)
  bottomInset.value = windowInfo.safeAreaInsets?.bottom ?? 0

  try {
    const meta = await fetchMeta()
    testLoginEnabled.value = meta.testLoginEnabled
    wechatConfigured.value = meta.wechatConfigured
  } catch {
    testLoginEnabled.value = true
    wechatConfigured.value = false
  }
})

function openLegal(kind: 'terms' | 'privacy') {
  uni.navigateTo({ url: `/pages/legal/document?kind=${kind}` })
}

function finishLogin() {
  const target = redirect.value || '/pages/projects/index'
  if (target.startsWith('/pages/projects/index')) {
    uni.reLaunch({ url: '/pages/projects/index' })
    return
  }
  uni.redirectTo({ url: target })
}

async function completeTestLogin(role: 'member' | 'owner') {
  loading.value = true
  loginError.value = ''
  try {
    const session = await loginWithTestRole(role)
    setSession(session.token, session.user)
    finishLogin()
  } catch (error) {
    loginError.value = error instanceof Error ? error.message : '测试登录失败'
    showTestIdentities.value = false
  } finally {
    loading.value = false
  }
}

async function handleLogin() {
  if (!agreed.value) {
    agreementError.value = '请先阅读并同意用户协议和隐私政策'
    return
  }
  agreementError.value = ''
  loginError.value = ''
  loading.value = true

  try {
    if (wechatConfigured.value) {
      const loginResult = await new Promise<UniApp.LoginRes>((resolve, reject) => {
        uni.login({ provider: 'weixin', success: resolve, fail: reject })
      })
      if (!loginResult.code) throw new Error('未取得微信登录凭证')
      const session = await loginWithWeChat(loginResult.code)
      setSession(session.token, session.user)
      finishLogin()
      return
    }

    if (testLoginEnabled.value) {
      showTestIdentities.value = true
      return
    }

    loginError.value = '正式微信登录尚未接通，请联系管理员配置服务端凭据'
  } catch (error) {
    if (error instanceof ApiError && error.code === 'WECHAT_NOT_CONFIGURED' && testLoginEnabled.value) {
      showTestIdentities.value = true
      return
    }
    loginError.value = error instanceof Error ? error.message : '登录失败，请重试'
  } finally {
    loading.value = false
  }
}

function goBack() {
  uni.navigateBack({
    fail: () => uni.reLaunch({ url: '/pages/projects/index' }),
  })
}
</script>

<template>
  <view class="cm-login-page">
    <view class="cm-login-nav" :style="{ paddingTop: `${statusBarHeight}px` }">
      <button class="cm-login-back" hover-class="is-pressed" @tap="goBack">返回</button>
    </view>

    <view v-if="showTestIdentities" class="cm-container cm-project-page" :style="{ paddingTop: `${topInset}px` }">
      <view class="cm-card">
        <text class="cm-project-tag">测试登录</text>
        <text class="cm-section-title cm-project-text cm-block-title">选择测试身份</text>
        <text class="cm-detail cm-project-note">正式微信登录尚未接通。以下身份仅用于本地验证申请流程，不代表真实成员。</text>
        <button class="cm-btn cm-block-action" :disabled="loading" hover-class="is-pressed" @tap="completeTestLogin('member')">
          以测试成员登录
        </button>
        <button class="cm-btn cm-btn--secondary cm-block-action" :disabled="loading" hover-class="is-pressed" @tap="completeTestLogin('owner')">
          以测试负责人登录
        </button>
        <button class="cm-btn cm-btn--ghost cm-block-action" hover-class="is-pressed" @tap="showTestIdentities = false">
          返回登录页
        </button>
      </view>
    </view>

    <LoginScreen
      v-else
      v-model:agreed="agreed"
      slogan-src="/static/branding/cm-slogan-art.png"
      logo-src="/static/branding/cm-logo-transparent.png"
      :top-inset="topInset"
      :bottom-inset="bottomInset"
      :loading="loading"
      :agreement-error="agreementError"
      :error-message="loginError"
      @login="handleLogin"
      @open-terms="openLegal('terms')"
      @open-privacy="openLegal('privacy')"
    />
  </view>
</template>

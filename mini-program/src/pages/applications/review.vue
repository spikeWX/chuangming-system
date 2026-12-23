<script setup lang="ts">
import { shallowRef } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { fetchOwnerApplications, reviewApplication } from '../../services/api'
import { getUser } from '../../services/session'
import { applicationStatusText, type Application, type SessionUser } from '../../types'

const user = shallowRef<SessionUser | null>(null)
const applications = shallowRef<Application[]>([])
const loadError = shallowRef('')
const actionError = shallowRef('')
const loading = shallowRef(false)
const reviewingId = shallowRef('')

async function load() {
  user.value = getUser()
  actionError.value = ''
  if (!user.value) {
    applications.value = []
    return
  }
  loading.value = true
  loadError.value = ''
  try {
    const result = await fetchOwnerApplications('test-iot-lab-onboarding')
    applications.value = result.applications
  } catch (error) {
    loadError.value = error instanceof Error ? error.message : '无法读取待处理申请'
  } finally {
    loading.value = false
  }
}

onShow(() => {
  void load()
})

function goLogin() {
  const redirect = encodeURIComponent('/pages/applications/review')
  uni.navigateTo({ url: `/pages/login/index?redirect=${redirect}` })
}

async function decide(item: Application, decision: 'accepted' | 'rejected') {
  if (reviewingId.value) return
  reviewingId.value = item.id
  actionError.value = ''
  try {
    await reviewApplication(
      item.id,
      decision,
      decision === 'accepted' ? '测试通过，可按申请方向参与。' : '测试未通过，可在了解项目后再次沟通。',
    )
    await load()
  } catch (error) {
    actionError.value = error instanceof Error ? error.message : '处理失败，请重试'
  } finally {
    reviewingId.value = ''
  }
}
</script>

<template>
  <view class="cm-container cm-project-page">
    <view class="cm-card">
      <text class="cm-page-title cm-project-text">处理申请</text>
      <text class="cm-detail cm-project-note">仅项目负责人可处理自己负责的测试项目申请。</text>
      <text v-if="user" class="cm-detail cm-project-note">当前身份 · {{ user.displayName }}{{ user.source === 'test' ? '（测试）' : '' }}</text>
      <button v-if="!user" class="cm-btn cm-block-action" hover-class="is-pressed" @tap="goLogin">去登录</button>
    </view>

    <view v-if="user && user.role !== 'owner'" class="cm-card">
      <text class="cm-section-title cm-project-text">当前身份不能处理申请</text>
      <text class="cm-detail cm-project-note">请退出后使用测试负责人登录，或等待正式负责人权限配置。</text>
    </view>

    <view v-else-if="user && loading" class="cm-card">
      <text class="cm-detail cm-project-note">正在读取申请</text>
    </view>

    <view v-else-if="user && loadError" class="cm-card">
      <text class="cm-section-title cm-project-text">读取失败</text>
      <text class="cm-detail cm-project-note">{{ loadError }}</text>
      <button class="cm-btn cm-block-action" hover-class="is-pressed" @tap="load">重试</button>
    </view>

    <view v-else-if="user && applications.length === 0" class="cm-card">
      <text class="cm-section-title cm-project-text">暂无申请</text>
      <text class="cm-detail cm-project-note">测试成员提交申请后，会显示在这里。</text>
    </view>

    <text v-if="actionError" class="cm-form-error">{{ actionError }}</text>

    <view v-for="item in applications" :key="item.id" class="cm-card">
      <view class="cm-project-meta">
        <text class="cm-project-tag">测试申请</text>
        <text class="cm-project-tag" :class="{ 'cm-project-tag--active': item.status === 'pending' }">
          {{ applicationStatusText[item.status] }}
        </text>
      </view>
      <text class="cm-section-title cm-project-text cm-block-title">{{ item.displayName }}</text>
      <text class="cm-detail cm-project-note">{{ item.applicantLabel }} · {{ item.direction }}</text>
      <text class="cm-project-text cm-legal-paragraph">{{ item.statement }}</text>
      <text v-if="item.reviewNote" class="cm-detail cm-project-note">处理说明 · {{ item.reviewNote }}</text>
      <view v-if="item.status === 'pending'" class="cm-review-actions">
        <button class="cm-btn" :disabled="Boolean(reviewingId)" hover-class="is-pressed" @tap="decide(item, 'accepted')">通过</button>
        <button class="cm-btn cm-btn--danger" :disabled="Boolean(reviewingId)" hover-class="is-pressed" @tap="decide(item, 'rejected')">未通过</button>
      </view>
    </view>
  </view>
</template>

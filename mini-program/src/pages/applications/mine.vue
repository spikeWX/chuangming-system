<script setup lang="ts">
import { shallowRef } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { fetchMyApplications } from '../../services/api'
import { clearSession, getUser } from '../../services/session'
import { applicationStatusText, type Application, type SessionUser } from '../../types'

const user = shallowRef<SessionUser | null>(null)
const applications = shallowRef<Application[]>([])
const loadError = shallowRef('')
const loading = shallowRef(false)

async function load() {
  user.value = getUser()
  if (!user.value) {
    applications.value = []
    return
  }
  loading.value = true
  loadError.value = ''
  try {
    const result = await fetchMyApplications()
    applications.value = result.applications
  } catch (error) {
    loadError.value = error instanceof Error ? error.message : '无法读取申请记录'
  } finally {
    loading.value = false
  }
}

onShow(() => {
  void load()
})

function goLogin() {
  const redirect = encodeURIComponent('/pages/applications/mine')
  uni.navigateTo({ url: `/pages/login/index?redirect=${redirect}` })
}

function logout() {
  clearSession()
  user.value = null
  applications.value = []
}
</script>

<template>
  <view class="cm-container cm-project-page">
    <view class="cm-card">
      <text class="cm-page-title cm-project-text">我的申请</text>
      <text v-if="user" class="cm-detail cm-project-note">当前身份 · {{ user.displayName }}{{ user.source === 'test' ? '（测试）' : '' }}</text>
      <text v-else class="cm-detail cm-project-note">登录后可查看自己的申请状态和处理结果。</text>
      <button v-if="!user" class="cm-btn cm-block-action" hover-class="is-pressed" @tap="goLogin">去登录</button>
      <button v-else class="cm-btn cm-btn--secondary cm-block-action" hover-class="is-pressed" @tap="logout">退出登录</button>
    </view>

    <view v-if="user && loading" class="cm-card">
      <text class="cm-detail cm-project-note">正在读取申请记录</text>
    </view>

    <view v-else-if="user && loadError" class="cm-card">
      <text class="cm-section-title cm-project-text">读取失败</text>
      <text class="cm-detail cm-project-note">{{ loadError }}</text>
      <button class="cm-btn cm-block-action" hover-class="is-pressed" @tap="load">重试</button>
    </view>

    <view v-else-if="user && applications.length === 0" class="cm-card">
      <text class="cm-section-title cm-project-text">还没有申请</text>
      <text class="cm-detail cm-project-note">可从测试项目详情提交参与申请。</text>
      <navigator class="cm-btn cm-project-return" url="/pages/projects/detail?id=test-iot-lab-onboarding" open-type="navigate" hover-class="is-pressed">
        查看测试项目
      </navigator>
    </view>

    <view v-for="item in applications" :key="item.id" class="cm-card">
      <view class="cm-project-meta">
        <text class="cm-project-tag">测试申请</text>
        <text
          class="cm-project-tag"
          :class="{
            'cm-project-tag--active': item.status === 'pending',
            'cm-project-tag--done': item.status === 'accepted',
            'cm-project-tag--reject': item.status === 'rejected',
          }"
        >{{ applicationStatusText[item.status] }}</text>
      </view>
      <text class="cm-section-title cm-project-text cm-block-title">{{ item.projectTitle }}</text>
      <text class="cm-detail cm-project-note">称呼 · {{ item.displayName }}</text>
      <text class="cm-detail cm-project-note">方向 · {{ item.direction }}</text>
      <text class="cm-project-text cm-legal-paragraph">{{ item.statement }}</text>
      <text v-if="item.reviewNote" class="cm-detail cm-project-note">处理说明 · {{ item.reviewNote }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { projects, type Project } from './projects'
import { getUser } from '../../services/session'

const project = shallowRef<Project | null | undefined>(undefined)
const loggedIn = shallowRef(false)

onLoad((query) => {
  project.value = projects.find((item) => item.id === query?.id) ?? null
})

onShow(() => {
  loggedIn.value = Boolean(getUser())
})

const applyUrl = computed(() => {
  if (!project.value) return ''
  return `/pages/applications/apply?id=${project.value.id}`
})

function apply() {
  if (!project.value) return
  if (!loggedIn.value) {
    const redirect = encodeURIComponent(applyUrl.value)
    uni.navigateTo({ url: `/pages/login/index?redirect=${redirect}` })
    return
  }
  uni.navigateTo({ url: applyUrl.value })
}
</script>

<template>
  <view class="cm-container cm-project-page">
    <template v-if="project">
      <view class="cm-card cm-project-overview">
        <view class="cm-project-meta">
          <text class="cm-project-tag" :class="{ 'cm-project-tag--test': project.kind === 'test' }">{{ project.label }}</text>
          <text class="cm-caption">{{ project.category }}</text>
        </view>
        <text class="cm-page-title cm-project-text cm-project-overview-title">{{ project.title }}</text>
        <text class="cm-project-text">{{ project.description }}</text>
        <text class="cm-project-overview-stage">当前阶段 · {{ project.stage }}</text>
      </view>

      <view class="cm-card">
        <text class="cm-section-title cm-project-text">项目里程碑</text>
        <view v-for="milestone in project.milestones" :key="milestone.title" class="cm-project-milestone">
          <view class="cm-project-milestone-header">
            <text class="cm-card-title">{{ milestone.title }}</text>
            <text
              class="cm-project-tag"
              :class="{
                'cm-project-tag--done': milestone.state === '已完成',
                'cm-project-tag--active': milestone.state === '进行中',
              }"
            >{{ milestone.state }}</text>
          </view>
          <text class="cm-detail cm-project-note">{{ milestone.description }}</text>
        </view>
      </view>

      <view class="cm-card">
        <text class="cm-section-title cm-project-text">参与方向</text>
        <text class="cm-detail cm-project-note">{{ project.participation }}</text>
        <text v-if="project.ownerName" class="cm-detail cm-project-note">受理人 · {{ project.ownerName }}</text>
        <button
          v-if="project.acceptsApplications"
          class="cm-btn cm-block-action"
          hover-class="is-pressed"
          @tap="apply"
        >
          {{ loggedIn ? '申请参与' : '登录后申请参与' }}
        </button>
        <text v-else class="cm-detail cm-project-note">示例项目用于浏览演示，当前不开放申请。</text>
      </view>
    </template>

    <view v-else-if="project === null" class="cm-card">
      <text class="cm-section-title cm-project-text">项目不存在</text>
      <text class="cm-detail cm-project-note">请从项目列表选择一个项目。</text>
      <navigator class="cm-btn cm-project-return" url="/pages/projects/index" open-type="reLaunch" hover-class="is-pressed">
        返回项目列表
      </navigator>
    </view>
  </view>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { projects } from './projects'
import { getUser } from '../../services/session'
import type { SessionUser } from '../../types'

const user = shallowRef<SessionUser | null>(null)

onShow(() => {
  user.value = getUser()
})
</script>

<template>
  <view class="cm-container cm-project-page">
    <view class="cm-card cm-project-brand">
      <image class="cm-project-brand-logo" src="/static/cm-logo-transparent.png" mode="aspectFit" aria-hidden="true" />
      <view>
        <text class="cm-project-brand-name">创明工作室</text>
        <text class="cm-caption cm-project-text">智慧物联创新协会</text>
      </view>
    </view>

    <view class="cm-project-list-header">
      <text class="cm-page-title cm-project-text">实践项目</text>
      <text class="cm-detail cm-project-note">访客可直接浏览。示例项目和测试项目均已标明，不含真实成员信息。</text>
    </view>

    <view>
      <navigator
        v-for="project in projects"
        :key="project.id"
        class="cm-card cm-project-link"
        :url="`/pages/projects/detail?id=${project.id}`"
        open-type="navigate"
        hover-class="cm-project-link--pressed"
        :aria-label="`查看${project.title}，${project.label}，${project.stage}`"
      >
        <view class="cm-project-meta">
          <text class="cm-project-tag" :class="{ 'cm-project-tag--test': project.kind === 'test' }">{{ project.label }}</text>
          <text class="cm-caption">{{ project.category }}</text>
        </view>
        <text class="cm-section-title cm-project-text cm-project-link-title">{{ project.title }}</text>
        <text class="cm-detail cm-project-note">{{ project.summary }}</text>
        <view class="cm-project-link-footer">
          <text class="cm-caption">当前阶段 · {{ project.stage }}</text>
          <text class="cm-project-link-action">查看详情</text>
        </view>
      </navigator>
    </view>

    <view class="cm-card cm-account-card">
      <text class="cm-section-title cm-project-text">参与与处理</text>
      <text class="cm-detail cm-project-note">
        {{ user ? `当前身份 · ${user.displayName}${user.source === 'test' ? '（测试）' : ''}` : '申请参与前需要登录。访客仍可继续浏览项目。' }}
      </text>
      <navigator class="cm-btn cm-btn--secondary cm-block-action" url="/pages/applications/mine" open-type="navigate" hover-class="is-pressed">
        我的申请
      </navigator>
      <navigator class="cm-btn cm-btn--secondary cm-block-action" url="/pages/applications/review" open-type="navigate" hover-class="is-pressed">
        处理申请
      </navigator>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { projects } from '../projects/projects'
import { ApiError, submitApplication } from '../../services/api'
import { getUser } from '../../services/session'
import type { Project } from '../../types'

const project = shallowRef<Project | null>(null)
const displayName = shallowRef('')
const direction = shallowRef('')
const statement = shallowRef('')
const formError = shallowRef('')
const submitting = shallowRef(false)
const currentUser = computed(() => getUser())

onLoad((query) => {
  project.value = projects.find((item) => item.id === query?.id) ?? null
})

onShow(() => {
  if (!project.value) return
  if (!getUser()) {
    const redirect = encodeURIComponent(`/pages/applications/apply?id=${project.value.id}`)
    uni.redirectTo({ url: `/pages/login/index?redirect=${redirect}` })
  }
})

function chooseDirection(value: string) {
  direction.value = value
}

async function submit() {
  if (!project.value || submitting.value) return
  formError.value = ''
  if (!displayName.value.trim() || !direction.value || !statement.value.trim()) {
    formError.value = '请填写测试称呼、参与方向和申请说明'
    return
  }

  submitting.value = true
  try {
    await submitApplication(project.value.id, {
      displayName: displayName.value.trim(),
      direction: direction.value,
      statement: statement.value.trim(),
    })
    uni.redirectTo({ url: '/pages/applications/mine' })
  } catch (error) {
    if (error instanceof ApiError && error.status === 409) {
      formError.value = '你已申请过该项目，可在我的申请中查看状态'
      return
    }
    formError.value = error instanceof Error ? error.message : '提交失败，请重试'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <view class="cm-container cm-project-page">
    <view v-if="!project" class="cm-card">
      <text class="cm-section-title cm-project-text">项目不存在</text>
      <navigator class="cm-btn cm-project-return" url="/pages/projects/index" open-type="reLaunch" hover-class="is-pressed">
        返回项目列表
      </navigator>
    </view>

    <template v-else>
      <view class="cm-card">
        <text class="cm-project-tag">{{ project.label }}</text>
        <text class="cm-section-title cm-project-text cm-block-title">申请参与</text>
        <text class="cm-project-text">{{ project.title }}</text>
        <text class="cm-detail cm-project-note">受理人 · {{ project.ownerName }}。以下字段为测试字段，待协会确认正式申请信息后替换。</text>
        <text v-if="currentUser" class="cm-detail cm-project-note">当前身份 · {{ currentUser.displayName }}</text>
      </view>

      <view class="cm-card">
        <view class="cm-field">
          <text class="cm-field-label">测试称呼</text>
          <view class="cm-field-control">
            <input v-model="displayName" class="cm-input" maxlength="20" placeholder="例如：测试同学甲" placeholder-class="cm-field-placeholder" />
          </view>
        </view>

        <view class="cm-field">
          <text class="cm-field-label">参与方向</text>
          <view class="cm-direction-list">
            <button
              v-for="item in project.directions"
              :key="item"
              class="cm-btn cm-btn--compact"
              :class="direction === item ? '' : 'cm-btn--secondary'"
              hover-class="is-pressed"
              @tap="chooseDirection(item)"
            >
              {{ item }}
            </button>
          </view>
        </view>

        <view class="cm-field">
          <text class="cm-field-label">申请说明</text>
          <view class="cm-field-control cm-field-control--textarea">
            <textarea
              v-model="statement"
              class="cm-textarea"
              maxlength="200"
              placeholder="说明你希望参与的测试任务"
              placeholder-class="cm-field-placeholder"
            />
          </view>
        </view>

        <text v-if="formError" class="cm-form-error">{{ formError }}</text>
        <button class="cm-btn cm-block-action" :disabled="submitting" hover-class="is-pressed" @tap="submit">
          {{ submitting ? '提交中' : '提交申请' }}
        </button>
        <navigator
          v-if="formError.includes('已申请')"
          class="cm-btn cm-btn--secondary cm-block-action"
          url="/pages/applications/mine"
          open-type="navigate"
          hover-class="is-pressed"
        >
          查看我的申请
        </navigator>
      </view>
    </template>
  </view>
</template>

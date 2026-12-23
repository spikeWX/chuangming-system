<script setup lang="ts">
import { shallowRef } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { fetchLegal } from '../../services/api'

const title = shallowRef('协议文本')
const notice = shallowRef('本文本为测试占位，待协会确认正式文本后替换。')
const paragraphs = shallowRef<string[]>([
  '创明工作室（智慧物联创新协会）小程序目前处于内部开发与测试阶段。',
  '正式运营主体、服务协议和隐私政策以协会确认后的文本为准。',
])
const loadError = shallowRef('')

onLoad(async (query) => {
  const kind = query?.kind === 'privacy' ? 'privacy' : 'terms'
  title.value = kind === 'privacy' ? '隐私政策' : '用户协议'
  uni.setNavigationBarTitle({ title: title.value })
  try {
    const document = await fetchLegal(kind)
    title.value = document.title
    notice.value = document.notice
    paragraphs.value = document.body
  } catch (error) {
    loadError.value = error instanceof Error ? error.message : '暂时无法读取服务端文本，已显示本地测试占位。'
  }
})
</script>

<template>
  <view class="cm-container cm-project-page">
    <view class="cm-card">
      <text class="cm-project-tag">测试占位</text>
      <text class="cm-page-title cm-project-text cm-block-title">{{ title }}</text>
      <text class="cm-detail cm-project-note">{{ notice }}</text>
      <text v-if="loadError" class="cm-detail cm-project-note">{{ loadError }}</text>
      <text v-for="paragraph in paragraphs" :key="paragraph" class="cm-project-text cm-legal-paragraph">{{ paragraph }}</text>
    </view>
  </view>
</template>

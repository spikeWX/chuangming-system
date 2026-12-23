<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import CmTopBar from '../../design-system/components/CmTopBar.vue'
import CmSearchBar from '../../design-system/components/CmSearchBar.vue'
import CmGlass from '../../design-system/components/CmGlass.vue'
import CmButton from '../../design-system/components/CmButton.vue'
import CmCard from '../../design-system/components/CmCard.vue'
import CmBentoGrid from '../../design-system/components/CmBentoGrid.vue'
import CmBadge from '../../design-system/components/CmBadge.vue'
import CmTabBar from '../../design-system/components/CmTabBar.vue'
import { cmBrandColors } from '../../design-system/tokens/colors'
import { detectGlassRuntime, readSafeArea } from '../../design-system/compatibility/runtime'
import type { CmGlassMode, CmTabItem } from '../../design-system/types'

const query = shallowRef('')
const tab = shallowRef('home')
const mode = shallowRef<CmGlassMode>('auto')
const reducedMotion = shallowRef(false)
const loadingDemo = shallowRef(false)
const buttonLog = shallowRef('尚未点击按钮')
const topInset = shallowRef(64)
const capsuleRight = shallowRef(96)
const safeBottom = shallowRef(0)
const viewport = shallowRef('375')

const tabs: CmTabItem[] = [
  { id: 'home', label: '首页', icon: '/static/cm-icons/tabbar/home-default.png', selectedIcon: '/static/cm-icons/tabbar/home-selected.png' },
  { id: 'project', label: '项目', icon: '/static/cm-icons/tabbar/project-default.png', selectedIcon: '/static/cm-icons/tabbar/project-selected.png' },
  { id: 'calendar', label: '活动', icon: '/static/cm-icons/tabbar/calendar-default.png', selectedIcon: '/static/cm-icons/tabbar/calendar-selected.png' },
  { id: 'user', label: '我的', icon: '/static/cm-icons/tabbar/user-default.png', selectedIcon: '/static/cm-icons/tabbar/user-selected.png' },
]

const filteredCards = computed(() => {
  const keyword = query.value.trim()
  const cards = [
    { title: '智慧教室环境监测', meta: '示例项目 · 原型验证' },
    { title: '校园科创展品导览', meta: '示例项目 · 方案设计' },
    { title: '实验室物联网入门协作', meta: '测试项目 · 招募协作' },
  ]
  if (!keyword) return cards
  return cards.filter((item) => item.title.includes(keyword) || item.meta.includes(keyword))
})

onLoad(() => {
  const safeArea = readSafeArea()
  const runtime = detectGlassRuntime()
  topInset.value = safeArea.top
  capsuleRight.value = safeArea.capsuleRight
  safeBottom.value = safeArea.bottom
  if (runtime.lowPerformance) mode.value = 'low'
  try {
    viewport.value = String(uni.getWindowInfo().windowWidth)
  } catch {
    viewport.value = 'unknown'
  }
})

function setMode(next: CmGlassMode) {
  mode.value = next
}

function previewPress(label: string) {
  buttonLog.value = `已点击：${label}`
}

function runLoading() {
  loadingDemo.value = true
  setTimeout(() => {
    loadingDemo.value = false
  }, 1200)
}

function goBack() {
  uni.navigateBack({
    fail: () => uni.reLaunch({ url: '/pages/projects/index' }),
  })
}
</script>

<template>
  <view
    class="cm-ds showcase"
    :class="{
      'cm-ds--fallback': mode === 'fallback',
      'cm-ds--low': mode === 'low',
      'cm-ds--reduce-motion': reducedMotion,
    }"
  >
    <CmTopBar
      title="CM Glass Showcase"
      show-back
      :mode="mode"
      :top-inset="topInset"
      :capsule-right="capsuleRight"
      @back="goBack"
    />

    <view class="showcase__body">
      <view class="showcase__hero cm-fade-enter">
        <image class="showcase__logo" src="/static/cm-logo-transparent.png" mode="aspectFit" aria-hidden="true" />
        <text class="showcase__title">CM Glass Design System 2.0</text>
        <text class="showcase__note">创明工作室（智慧物联创新协会）。当前视口 {{ viewport }} px。玻璃只用于导航和控制，正文保持实底阅读。</text>
      </view>

      <CmSearchBar v-model="query" :mode="mode" placeholder="搜索示例项目" />

      <view class="showcase__section">
        <text class="showcase__heading">兼容模式</text>
        <view class="showcase__row">
          <CmButton compact :variant="mode === 'auto' ? 'primary' : 'secondary'" @press="setMode('auto')">默认玻璃</CmButton>
          <CmButton compact :variant="mode === 'fallback' ? 'primary' : 'secondary'" @press="setMode('fallback')">降级</CmButton>
          <CmButton compact :variant="mode === 'low' ? 'primary' : 'secondary'" @press="setMode('low')">低性能</CmButton>
        </view>
        <CmButton compact variant="ghost" @press="reducedMotion = !reducedMotion">
          {{ reducedMotion ? '已开启减少动画' : '开启减少动画' }}
        </CmButton>
      </view>

      <view class="showcase__section">
        <text class="showcase__heading">品牌色</text>
        <view class="showcase__swatches">
          <view v-for="(value, name) in cmBrandColors" :key="name" class="showcase__swatch">
            <view class="showcase__swatch-color" :style="{ background: value }" />
            <text class="showcase__caption">{{ name }}</text>
            <text class="showcase__caption">{{ value }}</text>
          </view>
        </view>
      </view>

      <view class="showcase__section">
        <text class="showcase__heading">三种玻璃材质</text>
        <CmGlass class="showcase__glass" level="subtle" :mode="mode" padded>
          <text class="showcase__card-title">Subtle Glass</text>
          <text class="showcase__note">搜索框、轻量控制</text>
        </CmGlass>
        <CmGlass class="showcase__glass" level="floating" :mode="mode" padded>
          <text class="showcase__card-title">Floating Glass</text>
          <text class="showcase__note">悬浮导航与顶部栏</text>
        </CmGlass>
        <CmGlass class="showcase__glass" level="focus" :mode="mode" padded>
          <text class="showcase__card-title">Focus Glass</text>
          <text class="showcase__note">聚焦控制和强调区域</text>
        </CmGlass>
      </view>

      <view class="showcase__section">
        <text class="showcase__heading">按钮状态</text>
        <view class="showcase__stack">
          <CmButton block @press="previewPress('主按钮')">主按钮</CmButton>
          <CmButton block variant="secondary" @press="previewPress('次按钮')">次按钮</CmButton>
          <CmButton block variant="ghost" @press="previewPress('幽灵按钮')">幽灵按钮</CmButton>
          <CmButton block variant="danger" @press="previewPress('危险按钮')">危险按钮</CmButton>
          <CmButton block :loading="loadingDemo" @press="runLoading">加载演示</CmButton>
          <CmButton block disabled>禁用按钮</CmButton>
        </view>
        <text class="showcase__note">{{ buttonLog }}</text>
      </view>

      <view class="showcase__section">
        <text class="showcase__heading">卡片与 Bento</text>
        <CmBentoGrid>
          <view class="showcase__bento-item">
            <CmCard variant="bento" title="项目" meta="内容优先" />
          </view>
          <view class="showcase__bento-item">
            <CmCard variant="glass" :mode="mode" title="玻璃卡片" meta="轻量材质" />
          </view>
          <view class="showcase__bento-item showcase__bento-item--wide">
            <CmCard title="普通卡片" meta="正文使用实底，保证阅读对比度。">
              <text class="showcase__note">Bento 只负责分组，不把玻璃铺满业务正文。</text>
            </CmCard>
          </view>
        </CmBentoGrid>
      </view>

      <view class="showcase__section">
        <text class="showcase__heading">搜索结果</text>
        <CmCard v-for="item in filteredCards" :key="item.title" :title="item.title" :meta="item.meta" />
        <CmCard v-if="filteredCards.length === 0" title="没有匹配结果" meta="试试其他关键词，或清空搜索框。" />
      </view>

      <view class="showcase__section">
        <text class="showcase__heading">状态标签</text>
        <view class="showcase__row">
          <CmBadge>未开始</CmBadge>
          <CmBadge tone="info">进行中</CmBadge>
          <CmBadge tone="success">已完成</CmBadge>
          <CmBadge tone="warning">待审核</CmBadge>
          <CmBadge tone="error">未通过</CmBadge>
          <CmBadge tone="processing">处理中</CmBadge>
        </view>
      </view>

      <view class="showcase__section">
        <text class="showcase__heading">页面状态</text>
        <CmCard title="加载中" meta="首次请求未完成时显示。" />
        <CmCard title="空数据" meta="只有成功返回且结果为空时显示。" />
        <CmCard title="加载失败" meta="保留重试入口，不清空已有内容。" />
      </view>
    </view>

    <CmTabBar v-model="tab" :items="tabs" :mode="mode" :safe-bottom="safeBottom" />
  </view>
</template>

<style lang="scss">
@use '../../design-system/styles/tokens';
@use '../../design-system/styles/glass';
@use '../../design-system/styles/animations';

.showcase {
  min-height: 100vh;
  background:
    radial-gradient(circle at 12% 8%, rgba(37, 99, 235, 0.16), transparent 32%),
    radial-gradient(circle at 88% 0%, rgba(6, 182, 212, 0.16), transparent 28%),
    #e7eef8;
}

.showcase__body {
  padding: 16px 20px 120px;
}

.showcase__hero,
.showcase__section {
  margin-bottom: 24px;
}

.showcase__logo {
  width: 48px;
  height: 48px;
}

.showcase__title,
.showcase__heading,
.showcase__card-title {
  display: block;
  color: #153b75;
  font-weight: 700;
}

.showcase__title { margin-top: 8px; font-size: 24px; line-height: 34px; }
.showcase__heading { margin-bottom: 12px; font-size: 20px; line-height: 28px; }
.showcase__card-title { font-size: 16px; line-height: 24px; }

.showcase__note,
.showcase__caption {
  display: block;
  margin-top: 4px;
  color: #52657b;
  font-size: 13px;
  line-height: 20px;
}

.showcase__row,
.showcase__swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.showcase__stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.showcase__glass,
.showcase .cm-card {
  margin-top: 12px;
}

.showcase__swatch {
  width: calc(50% - 4px);
}

.showcase__swatch-color {
  height: 44px;
  border: 1px solid #d8e2ef;
  border-radius: 12px;
}

.showcase__bento-item {
  box-sizing: border-box;
  width: calc(50% - 6px);
}

.showcase__bento-item--wide {
  width: 100%;
}
</style>

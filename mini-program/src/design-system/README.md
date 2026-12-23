# CM Glass Design System 2.0

创明工作室（智慧物联创新协会）的原创玻璃设计系统。它吸收了层级、材质和移动导航的通用原则，但保留创明品牌色、Logo 和现有字体规范，不复刻 Apple 或其他产品界面。

玻璃只用于导航和控制层。业务正文继续使用实底卡片，保证阅读对比度。

## 设计原则

- 内容层和导航层分开。顶部栏、搜索和悬浮 TabBar 使用玻璃，正文卡片保持清晰。
- 三种材质对应三种强度：Subtle、Floating、Focus。
- 微信小程序只使用 WXSS 可实现的半透明、模糊、高光边和单层阴影。
- `backdrop-filter` 不可用、低性能或用户主动降级时，回退到高不透明或实色表面。
- 减少动画时关闭位移和缩放。

## 使用

Showcase 通过独立页面访问：`/pages/showcase/index`。

```vue
<script setup lang="ts">
import CmButton from '@/design-system/components/CmButton.vue'
</script>

<template>
  <view class="cm-ds">
    <CmButton @press="onPress">申请参与</CmButton>
  </view>
</template>
```

组件依赖 `cm-ds` 提供的设计变量。不要把这些样式写入现有业务全局样式。

## Tokens V2.0

- 颜色：`tokens/colors.ts`，品牌标准色保持 `#2563EB`、`#153B75`、`#06B6D4`、`#F3F6FA`、`#FFFFFF`
- 字体：`tokens/typography.ts`
- 间距、圆角、阴影、模糊：`tokens/spacing.ts`
- 动效：`tokens/motion.ts`

## 组件

| 组件 | 用途 |
| --- | --- |
| `CmGlass` | 三种玻璃材质及降级 |
| `CmButton` | 主、次、幽灵、危险、加载、禁用 |
| `CmCard` | 普通、玻璃、Bento 卡片 |
| `CmBentoGrid` | 模块化分组 |
| `CmSearchBar` | 搜索、聚焦、清除 |
| `CmBadge` | 状态标签 |
| `CmTabBar` | 悬浮玻璃底栏 |
| `CmTopBar` | 自定义顶部导航，适配胶囊和安全区 |

## 兼容与降级

| 模式 | 表现 |
| --- | --- |
| `auto` | 使用半透明背景和 `blur()` |
| `fallback` | 关闭模糊，改为高不透明白色 |
| `low` | 关闭模糊和阴影，使用实色浅底 |

微信 Skyline 的 `backdrop-filter` 不支持多函数组合，因此材质只使用单独的 `blur()`。Android 或部分基础库不支持模糊时，边框、底色和文字对比仍然成立。

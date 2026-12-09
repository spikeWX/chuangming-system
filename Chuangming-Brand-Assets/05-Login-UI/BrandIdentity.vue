<script setup lang="ts">
import tokens from '../04-UI-Design-System/design-tokens.json'

const { chinese, primary, descriptor, tagline } = tokens.components.brandIdentity.copy
</script>

<template>
  <view class="cm-brand-identity">
    <text class="cm-brand-identity__chinese">{{ chinese }}</text>
    <text class="cm-brand-identity__primary">{{ primary }}</text>
    <view class="cm-brand-identity__studio">
      <view class="cm-brand-identity__rule" aria-hidden="true" />
      <text class="cm-brand-identity__descriptor">{{ descriptor }}</text>
      <view class="cm-brand-identity__rule" aria-hidden="true" />
    </view>
    <text class="cm-brand-identity__tagline">{{ tagline }}</text>
  </view>
</template>

<style scoped lang="scss">
@use '../04-UI-Design-System/brand-identity';
</style>

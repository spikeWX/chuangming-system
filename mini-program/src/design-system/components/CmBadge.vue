<script setup lang="ts">
import type { CmBadgeTone } from '../types'

const props = withDefaults(defineProps<{
  tone?: CmBadgeTone
}>(), {
  tone: 'neutral',
})
</script>

<template>
  <text class="cm-badge" :class="`cm-badge--${props.tone}`">
    <slot />
  </text>
</template>

<style scoped lang="scss">
.cm-badge {
  display: inline-block;
  min-height: 24px;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
}

.cm-badge--neutral { color: #465b74; background: #edf2f8; }
.cm-badge--info { color: #1d4ed8; background: #eaf1ff; }
.cm-badge--success { color: #166534; background: #eaf7ee; }
.cm-badge--warning { color: #854d0e; background: #fff3d6; }
.cm-badge--error { color: #991b1b; background: #fdebec; }
.cm-badge--processing { color: #0f6c8c; background: #e6f7fb; }
</style>

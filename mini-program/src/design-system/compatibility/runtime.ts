import type { CmGlassRuntime, CmSafeArea } from '../types'

export function detectGlassRuntime(): CmGlassRuntime {
  let lowPerformance = false
  try {
    const info = uni.getSystemInfoSync()
    lowPerformance = info.platform === 'android' && Number(info.benchmarkLevel || 0) > 0 && Number(info.benchmarkLevel) < 20
  } catch {
    lowPerformance = false
  }

  return {
    backdropSupported: true,
    lowPerformance,
    reducedMotion: false,
  }
}

export function readSafeArea(): CmSafeArea {
  const fallback: CmSafeArea = {
    top: 20,
    right: 0,
    bottom: 0,
    left: 0,
    capsuleRight: 96,
    navHeight: 64,
  }

  try {
    const windowInfo = uni.getWindowInfo()
    const capsule = uni.getMenuButtonBoundingClientRect()
    const statusBar = windowInfo.statusBarHeight || 20
    const top = Math.max(capsule.bottom + 8, statusBar + 44)
    return {
      top,
      right: windowInfo.safeAreaInsets?.right ?? 0,
      bottom: windowInfo.safeAreaInsets?.bottom ?? 0,
      left: windowInfo.safeAreaInsets?.left ?? 0,
      capsuleRight: Math.max(windowInfo.windowWidth - capsule.left + 8, 96),
      navHeight: top,
    }
  } catch {
    return fallback
  }
}

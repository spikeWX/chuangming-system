export type CmGlassLevel = 'subtle' | 'floating' | 'focus'
export type CmGlassMode = 'auto' | 'fallback' | 'low'
export type CmButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type CmCardVariant = 'plain' | 'glass' | 'bento'
export type CmBadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'error' | 'processing'

export type CmTabItem = {
  id: string
  label: string
  icon: string
  selectedIcon: string
}

export type CmSafeArea = {
  top: number
  right: number
  bottom: number
  left: number
  capsuleRight: number
  navHeight: number
}

export type CmGlassRuntime = {
  backdropSupported: boolean
  lowPerformance: boolean
  reducedMotion: boolean
}

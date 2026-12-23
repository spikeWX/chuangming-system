export const cmSpacing = {
  space: { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40 },
  radius: { label: 6, control: 12, card: 16, glass: 20, dialog: 20, pill: 999 },
  layout: {
    gutter: 20,
    top: 16,
    bottom: 24,
    sectionGap: 24,
    contentMaxWidth: 480,
    touchTargetMin: 44,
    tabBarHeight: 64,
    topBarContentHeight: 44,
  },
  border: { hairline: 1 },
  shadow: {
    floating: '0 10px 28px rgba(21, 59, 117, 0.12)',
    focus: '0 16px 36px rgba(21, 59, 117, 0.16)',
  },
  opacity: {
    subtle: 0.62,
    floating: 0.74,
    focus: 0.86,
    disabled: 0.48,
  },
  blur: {
    subtle: 8,
    floating: 16,
    focus: 20,
  },
} as const

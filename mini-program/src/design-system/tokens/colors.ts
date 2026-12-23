export const cmBrandColors = {
  technologyBlue: '#2563EB',
  deepBlue: '#153B75',
  cyanBlue: '#06B6D4',
  mistWhite: '#F3F6FA',
  white: '#FFFFFF',
} as const

export const cmColors = {
  brand: cmBrandColors,
  background: {
    page: '#F3F6FA',
    surface: '#FFFFFF',
    section: '#EDF2F8',
    showcase: '#E7EEF8',
  },
  text: {
    heading: '#153B75',
    body: '#263D57',
    secondary: '#52657B',
    inverse: '#FFFFFF',
  },
  border: {
    divider: '#D8E2EF',
    control: '#788CA4',
    focus: '#2563EB',
    glass: 'rgba(255, 255, 255, 0.72)',
  },
  action: {
    primary: '#2563EB',
    pressed: '#1D4ED8',
    secondaryPressed: '#EAF1FF',
    disabledBackground: '#E6ECF4',
    disabledForeground: '#52657B',
    danger: '#B91C1C',
    dangerPressed: '#991B1B',
  },
  status: {
    neutral: { fg: '#465B74', bg: '#EDF2F8' },
    info: { fg: '#1D4ED8', bg: '#EAF1FF' },
    success: { fg: '#166534', bg: '#EAF7EE' },
    warning: { fg: '#854D0E', bg: '#FFF3D6' },
    error: { fg: '#991B1B', bg: '#FDEBEC' },
    processing: { fg: '#0F6C8C', bg: '#E6F7FB' },
  },
  glass: {
    highlight: 'rgba(255, 255, 255, 0.78)',
    shadow: 'rgba(21, 59, 117, 0.12)',
    subtleFill: 'rgba(255, 255, 255, 0.62)',
    floatingFill: 'rgba(255, 255, 255, 0.74)',
    focusFill: 'rgba(255, 255, 255, 0.86)',
    fallbackFill: 'rgba(255, 255, 255, 0.94)',
    lowFill: '#F7FAFD',
  },
} as const

export type CmBrandColor = keyof typeof cmBrandColors

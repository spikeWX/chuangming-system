export const cmMotion = {
  duration: {
    instant: 0,
    fast: 120,
    base: 200,
    slow: 320,
  },
  easing: {
    standard: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    emphasized: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  pressScale: 0.98,
} as const

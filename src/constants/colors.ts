/**
 * colors.ts — source of truth for every color used across wonder_land.
 * Change a value here and it propagates through the entire site.
 */
export const colors = {
  // Backgrounds
  bg: '#0a0a0a',
  bgAlt: '#0f0f0e',
  surface: '#161615',
  surfaceHover: '#1d1d1b',

  // Lines & borders
  border: '#2a2a27',
  borderStrong: '#3d3d38',

  // Text
  textPrimary: '#f5f4ef',
  textSecondary: '#b7b5ab',
  textMuted: '#7c7a70',

  // The single, extremely restrained warm accent — used only for
  // micro-moments: active dot, "Signature" label, the underscore motif.
  accent: '#c9bd9c',
  accentMuted: 'rgba(201, 189, 156, 0.14)',

  // Overlays for images
  overlayDark: 'rgba(10, 10, 10, 0.55)',
  overlayStrong: 'rgba(10, 10, 10, 0.78)',
} as const

export type ColorToken = keyof typeof colors

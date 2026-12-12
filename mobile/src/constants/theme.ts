/**
 * Ci sto design tokens. Source: docs/design-system.md (values from styles/tokens.css).
 * Only Max changes these values.
 */

export const Colors = {
  blue: '#2347FF',
  blueDark: '#1A33C2',
  blueTint: '#E3E8FF',
  lime: '#CBEF4A',
  limeTint: '#EEF9C8',
  limeInk: '#3F5200',
  ciStoRed: '#D63A24',
  ink: '#16131D',
  cream: '#FFF7F0',
  white: '#FFFFFF',
  muted: '#5E5866',
  line: '#E4DCE6',
  surface2: '#F1ECF3',
  fieldBorder: '#8C8294',
  success: '#3F7A1F',
} as const;

export const Avatars = ['#F7B9A8', '#FFD27A', '#B9AEFF', '#D9F27F', '#9ED9C9'] as const;

/** Font family names, as loaded in src/app/_layout.tsx. */
export const Fonts = {
  display: 'BricolageGrotesque_800ExtraBold',
  displaySemi: 'BricolageGrotesque_600SemiBold',
  body: 'Figtree_400Regular',
  bodySemi: 'Figtree_600SemiBold',
  bodyBold: 'Figtree_700Bold',
  bodyExtraBold: 'Figtree_800ExtraBold',
} as const;

export const Radius = {
  pill: 999,
  lg: 22,
  md: 20,
  sm: 16,
} as const;

export const Spacing = {
  screen: 20,
  chat: 16,
} as const;

/** Minimum touch target for every control. */
export const TouchTarget = 44;

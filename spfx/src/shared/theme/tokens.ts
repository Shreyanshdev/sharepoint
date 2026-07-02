/*
 * Typed re-export of the single design-token source (design-tokens.json) for JS consumers:
 * charts (@fluentui/react-charting), inline SVG fills, and the Fluent theme.
 * DS-1: do NOT hard-code hex elsewhere — import from here (or use kh- utility classes in markup).
 */
import tokens from './design-tokens.json';

export const colors = tokens.colors;
export const fileTypeColors = tokens.fileTypeColors;
export const chartCategorical = tokens.chartCategorical;
export const chartBarGradient = tokens.chartBarGradient;
export const radius = tokens.radius;
export const shadow = tokens.shadow;
export const screens = tokens.screens;
export const fontFamily = tokens.font.sans.join(', ');

// Convenience semantic aliases (mirror tailwind.preset.js)
export const brand = {
  primary: tokens.colors.navy['900'],
  primaryDark: tokens.colors.navy['950'],
  accent: tokens.colors.gold['500'],
  accentLight: tokens.colors.gold['400'],
  info: tokens.colors.cyan['400'],
} as const;

export default tokens;

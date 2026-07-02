/*
 * Fluent theme built from BAT tokens (planning D-2/D-3). Applied to the thin retained Fluent
 * surface (people/date/dialog + @fluentui/react-charting) so it matches the brand palette.
 * Fluent renders via portals OUTSIDE .kh-root, so it can't be styled by kh- utilities — it's
 * themed here instead.
 */
import { createTheme, type IPartialTheme } from '@fluentui/react';
import { brand, colors } from './tokens';

export const batFluentPartialTheme: IPartialTheme = {
  palette: {
    themePrimary: brand.primary,
    themeDark: brand.primaryDark,
    themeSecondary: colors.blue['600'],
    neutralPrimary: colors.ink['900'],
    neutralSecondary: colors.ink['500'],
    neutralTertiary: colors.slate['400'],
    neutralLight: colors.border['200'],
    white: colors.white,
  },
  defaultFontStyle: { fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" },
};

export const batFluentTheme = createTheme(batFluentPartialTheme);

export default batFluentTheme;

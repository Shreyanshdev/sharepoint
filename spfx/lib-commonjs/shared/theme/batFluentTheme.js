"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.batFluentTheme = exports.batFluentPartialTheme = void 0;
/*
 * Fluent theme built from BAT tokens (planning D-2/D-3). Applied to the thin retained Fluent
 * surface (people/date/dialog + @fluentui/react-charting) so it matches the brand palette.
 * Fluent renders via portals OUTSIDE .kh-root, so it can't be styled by kh- utilities — it's
 * themed here instead.
 */
const react_1 = require("@fluentui/react");
const tokens_1 = require("./tokens");
exports.batFluentPartialTheme = {
    palette: {
        themePrimary: tokens_1.brand.primary,
        themeDark: tokens_1.brand.primaryDark,
        themeSecondary: tokens_1.colors.blue['600'],
        neutralPrimary: tokens_1.colors.ink['900'],
        neutralSecondary: tokens_1.colors.ink['500'],
        neutralTertiary: tokens_1.colors.slate['400'],
        neutralLight: tokens_1.colors.border['200'],
        white: tokens_1.colors.white,
    },
    defaultFontStyle: { fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" },
};
exports.batFluentTheme = (0, react_1.createTheme)(exports.batFluentPartialTheme);
exports.default = exports.batFluentTheme;
//# sourceMappingURL=batFluentTheme.js.map
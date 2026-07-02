"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MOBILE_NAV_BREAKPOINT_PX = exports.DEFAULT_CHROME_CONFIG = exports.DEFAULT_FOOTER_LINKS = exports.DEFAULT_NAV_ITEMS = void 0;
/** Bundled fallback nav (doc 00 canonical labels/casing) — overridden by KhChromeConfig.navItems. */
exports.DEFAULT_NAV_ITEMS = [
    { id: 'home', label: 'HOME', url: '/' },
    { id: 'library', label: 'LIBRARY', url: '/library' },
    { id: 'sme-finder', label: 'SME FINDER', url: '/sme-finder' },
    { id: 'insight', label: 'INSIGHT', url: '/insight' },
];
exports.DEFAULT_FOOTER_LINKS = [];
exports.DEFAULT_CHROME_CONFIG = {
    siteTitle: 'BAT Knowledge Hub',
    classificationLabel: 'Confidential',
    footerCopyright: '© 2026 Knowledge Hub. All rights reserved.',
    navItems: exports.DEFAULT_NAV_ITEMS,
    footerLinks: exports.DEFAULT_FOOTER_LINKS,
};
exports.MOBILE_NAV_BREAKPOINT_PX = 768;
//# sourceMappingURL=navigation.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HOME_MAX_WIDTH_CLASS = exports.MAX_LIBRARY_PREVIEW_DOCS = exports.MAX_MOST_VIEWED = exports.MAX_TRENDING_TAGS = exports.MAX_TOP_EXPERTS = exports.MAX_UPCOMING_EVENTS = exports.MAX_QUICK_LINKS = exports.DEFAULT_HOME_CONFIG = exports.DEFAULT_QUICK_LINKS = void 0;
/** Bundled fallback QuickLinks (Figma Homepage/QuickLinks.svg — 218×154 tiles). */
exports.DEFAULT_QUICK_LINKS = [
    { id: 'launch-plans', label: 'Launch Plans', color: 'purple', fileCount: 6100, url: '/library?category=launch-plans' },
    { id: 'best-practices', label: 'Best Practices', color: 'blue', fileCount: 3000, url: '/library?category=best-practices' },
    { id: 'strategic-guidance', label: 'Strategic Guidance', color: 'magenta', fileCount: 3000, url: '/library?category=strategic-guidance' },
    { id: 'case-study', label: 'Case Study', color: 'orange', fileCount: 3000, url: '/library?category=case-study' },
];
/** Figma Homepage composite — two intro paragraphs under the hero headline. */
const DEFAULT_HERO_DESCRIPTION = 'Connect with colleagues across regions, share wins, and stay ahead of deadlines — all in one place.\n\n' +
    'Whether you are preparing for a launch, looking for best practices, or finding the right expert, the Knowledge Hub brings everything together.';
exports.DEFAULT_HOME_CONFIG = {
    heroHighlightText: 'Welcome to',
    heroTitle: 'BAT Knowledge Hub',
    heroDescription: DEFAULT_HERO_DESCRIPTION,
    execSignatureName: 'Regional Executive Director,',
    execSignatureTitle: 'XXX',
    featuredVideoTitle: 'Q2 2026 Hub Orientation',
    featuredVideoMeta: 'Q2 2026 · MP4',
    quickLinks: exports.DEFAULT_QUICK_LINKS,
    smeFinderCtaLabel: 'FIND AN EXPERT',
};
exports.MAX_QUICK_LINKS = 4;
exports.MAX_UPCOMING_EVENTS = 6;
exports.MAX_TOP_EXPERTS = 8;
exports.MAX_TRENDING_TAGS = 8;
exports.MAX_MOST_VIEWED = 5;
exports.MAX_LIBRARY_PREVIEW_DOCS = 6;
/** Max content width matching Figma artboard (~1440px). */
exports.HOME_MAX_WIDTH_CLASS = 'kh-max-w-[1440px]';
//# sourceMappingURL=home.js.map
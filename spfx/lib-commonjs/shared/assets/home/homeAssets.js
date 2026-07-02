"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EVENT_CARD_PHOTO_URL = exports.QUICK_LINK_TILE_URLS = exports.FEATURED_VIDEO_SLIDES = exports.EXEC_SIGNATURE_URL = exports.EXEC_PHOTO_URL = exports.HERO_BACKGROUND_URL = void 0;
/**
 * Bundled Home page design assets (FR-HOM-*). CMS URLs override at runtime.
 * Run `npm run sync:home-assets` after updating repo-root assets/.
 */
exports.HERO_BACKGROUND_URL = require('./herobg.svg');
exports.EXEC_PHOTO_URL = require('./exec-photo.png');
/** Figma CDL handwritten signature (image6_1858_69378, mask5) — rendered white on hero. */
exports.EXEC_SIGNATURE_URL = require('./exec-signature.png');
exports.FEATURED_VIDEO_SLIDES = [
    require('./hero-slide-1.svg'),
    require('./hero-slide-2.svg'),
    require('./hero-slide-3.svg'),
];
exports.QUICK_LINK_TILE_URLS = {
    purple: require('./quick-link-1.svg'),
    blue: require('./quick-link-2.svg'),
    magenta: require('./quick-link-3.png'),
    orange: require('./quick-link-4.svg'),
};
exports.EVENT_CARD_PHOTO_URL = require('./event-card-photo-1.png');
//# sourceMappingURL=homeAssets.js.map
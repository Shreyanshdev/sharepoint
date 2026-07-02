/**
 * Bundled Home page design assets (FR-HOM-*). CMS URLs override at runtime.
 * Run `npm run sync:home-assets` after updating repo-root assets/.
 */
export const HERO_BACKGROUND_URL: string = require('./herobg.svg');

export const EXEC_PHOTO_URL: string = require('./exec-photo.png');

/** Figma CDL handwritten signature (image6_1858_69378, mask5) — rendered white on hero. */
export const EXEC_SIGNATURE_URL: string = require('./exec-signature.png');

export const FEATURED_VIDEO_SLIDES: string[] = [
  require('./hero-slide-1.svg'),
  require('./hero-slide-2.svg'),
  require('./hero-slide-3.svg'),
];

export const QUICK_LINK_TILE_URLS: Record<string, string> = {
  purple: require('./quick-link-1.svg'),
  blue: require('./quick-link-2.svg'),
  magenta: require('./quick-link-3.png'),
  orange: require('./quick-link-4.svg'),
};

export const EVENT_CARD_PHOTO_URL: string = require('./event-card-photo-1.png');

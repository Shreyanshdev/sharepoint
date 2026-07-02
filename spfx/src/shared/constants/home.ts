import type { IHomeConfig } from '../models/IHomeConfig';
import type { IQuickLink } from '../models/IQuickLink';

/** Bundled fallback QuickLinks (Figma Homepage/QuickLinks.svg — 218×154 tiles). */
export const DEFAULT_QUICK_LINKS: IQuickLink[] = [
  { id: 'launch-plans', label: 'Launch Plans', color: 'purple', fileCount: 6100, url: '/library?category=launch-plans' },
  { id: 'best-practices', label: 'Best Practices', color: 'blue', fileCount: 3000, url: '/library?category=best-practices' },
  { id: 'strategic-guidance', label: 'Strategic Guidance', color: 'magenta', fileCount: 3000, url: '/library?category=strategic-guidance' },
  { id: 'case-study', label: 'Case Study', color: 'orange', fileCount: 3000, url: '/library?category=case-study' },
];

/** Figma Homepage composite — two intro paragraphs under the hero headline. */
const DEFAULT_HERO_DESCRIPTION =
  'Connect with colleagues across regions, share wins, and stay ahead of deadlines — all in one place.\n\n' +
  'Whether you are preparing for a launch, looking for best practices, or finding the right expert, the Knowledge Hub brings everything together.';

export const DEFAULT_HOME_CONFIG: IHomeConfig = {
  heroHighlightText: 'Welcome to',
  heroTitle: 'BAT Knowledge Hub',
  heroDescription: DEFAULT_HERO_DESCRIPTION,
  execSignatureName: 'Regional Executive Director,',
  execSignatureTitle: 'XXX',
  featuredVideoTitle: 'Q2 2026 Hub Orientation',
  featuredVideoMeta: 'Q2 2026 · MP4',
  quickLinks: DEFAULT_QUICK_LINKS,
  smeFinderCtaLabel: 'FIND AN EXPERT',
};

export const MAX_QUICK_LINKS = 4;
export const MAX_UPCOMING_EVENTS = 6;
export const MAX_TOP_EXPERTS = 8;
export const MAX_TRENDING_TAGS = 8;
export const MAX_MOST_VIEWED = 5;
export const MAX_LIBRARY_PREVIEW_DOCS = 6;

/** Max content width matching Figma artboard (~1440px). */
export const HOME_MAX_WIDTH_CLASS = 'kh-max-w-[1440px]';

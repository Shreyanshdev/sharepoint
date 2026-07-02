import type { INavItem, IFooterLink } from '../models/INavItem';
import type { IChromeConfig } from '../models/IChromeConfig';

/** Bundled fallback nav (doc 00 canonical labels/casing) — overridden by KhChromeConfig.navItems. */
export const DEFAULT_NAV_ITEMS: INavItem[] = [
  { id: 'home', label: 'HOME', url: '/' },
  { id: 'library', label: 'LIBRARY', url: '/library' },
  { id: 'sme-finder', label: 'SME FINDER', url: '/sme-finder' },
  { id: 'insight', label: 'INSIGHT', url: '/insight' },
];

export const DEFAULT_FOOTER_LINKS: IFooterLink[] = [];

export const DEFAULT_CHROME_CONFIG: IChromeConfig = {
  siteTitle: 'BAT Knowledge Hub',
  classificationLabel: 'Confidential',
  footerCopyright: '© 2026 Knowledge Hub. All rights reserved.',
  navItems: DEFAULT_NAV_ITEMS,
  footerLinks: DEFAULT_FOOTER_LINKS,
};

export const MOBILE_NAV_BREAKPOINT_PX = 768;

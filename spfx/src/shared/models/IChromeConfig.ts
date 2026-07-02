import type { INavItem, IFooterLink } from './INavItem';

/** Backing shape of the KhChromeConfig list's ConfigJson column (doc 07/05). */
export interface IChromeConfig {
  logoUrl?: string;
  headerBackgroundUrl?: string;
  siteTitle: string;
  classificationLabel: string;
  footerCopyright: string;
  navItems: INavItem[];
  footerLinks: IFooterLink[];
}

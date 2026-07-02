export interface INavItem {
  id: string;
  label: string;
  /** Full URL, tenant-root-relative, or web-relative — resolved by resolveNavUrl (FR-CHR-9). */
  url: string;
  /** True for the currently active page; resolved at render time, not stored in config. */
  isActive?: boolean;
}

export interface IFooterLink {
  id: string;
  label: string;
  url: string;
}

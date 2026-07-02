import * as React from 'react';
import { cn } from '@utils/cn';
import type { INavItem } from '@models/INavItem';

export interface IPrimaryNavProps {
  navItems: INavItem[];
  showEdit: boolean;
  onEditClick: () => void;
  /** Hides the item list on narrow viewports — MobileNavDrawer takes over (FR-CHR-7). */
  className?: string;
}

/**
 * Desktop nav row (FR-CHR-1/7/9). Active item = white underline on the navy banner
 * (Figma `Header.svg` / CDL line 39). Hidden below md — MobileNavDrawer for ≤768 px.
 */
export const PrimaryNav: React.FC<IPrimaryNavProps> = ({ navItems, showEdit, onEditClick, className }) => (
  <nav aria-label="Primary" className={cn('kh-hidden kh-items-center kh-gap-6 md:kh-flex', className)}>
    {navItems.map((item) => (
      <a
        key={item.id}
        href={item.url}
        aria-current={item.isActive ? 'page' : undefined}
        className={cn(
          'kh-border-b-2 kh-pb-0.5 kh-text-xs kh-font-semibold kh-uppercase kh-tracking-wide kh-text-white kh-transition-colors hover:kh-text-cyan-400',
          item.isActive ? 'kh-border-white' : 'kh-border-transparent'
        )}
      >
        {item.label}
      </a>
    ))}
    {showEdit && (
      <button
        type="button"
        onClick={onEditClick}
        className="kh-border-b-2 kh-border-transparent kh-pb-0.5 kh-text-xs kh-font-medium kh-normal-case kh-text-white kh-underline kh-underline-offset-4 hover:kh-text-cyan-400"
      >
        Edit
      </button>
    )}
  </nav>
);

export default PrimaryNav;

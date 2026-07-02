import * as React from 'react';
import { cn } from '@utils/cn';
import { BatLogo } from '@shared/icons/BatLogo';
import { HEADER_BACKGROUND_URL } from '@shared/assets/headerBackground';
import { PrimaryNav } from '../PrimaryNav';
import { Utilities } from '../Utilities';
import type { INavItem } from '@models/INavItem';

export interface IHeaderBannerProps {
  siteTitle: string;
  logoUrl?: string;
  headerBackgroundUrl?: string;
  navItems: INavItem[];
  showEdit: boolean;
  onEditClick: () => void;
  webAbsoluteUrl: string;
  onHamburgerClick: () => void;
}

/** Figma header banner — 140 px (`Homepage/Header.svg`, CDL y=0–140). */
const HEADER_GRADIENT =
  'linear-gradient(90deg, #161B3B 40.6%, rgba(14, 43, 99, 0) 63.25%)';

/**
 * FR-CHR-1/8: navy banner — logo centered, background image + gradient overlay,
 * nav + utilities pinned to the bottom edge. Logo/background are CMS-overridable.
 * Fallback background is a webpack-bundled JPG (not a data: URI) so it loads on
 * SharePoint tenants that block inline data URLs under CSP img-src.
 */
export const HeaderBanner: React.FC<IHeaderBannerProps> = ({
  siteTitle,
  logoUrl,
  headerBackgroundUrl,
  navItems,
  showEdit,
  onEditClick,
  webAbsoluteUrl,
  onHamburgerClick,
}) => {
  const bgUrl = headerBackgroundUrl?.trim() || HEADER_BACKGROUND_URL;

  return (
  <header
    className={cn('kh-relative kh-flex kh-min-h-[140px] kh-flex-col kh-bg-navy-900')}
    style={{
      backgroundImage: `${HEADER_GRADIENT}, url("${bgUrl}")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}
  >
    <div className="kh-relative kh-z-10 kh-flex kh-flex-1 kh-items-center kh-justify-center kh-px-10 kh-pt-4">
      {logoUrl ? (
        <img src={logoUrl} alt={siteTitle} className="kh-h-10 kh-w-auto" />
      ) : (
        <BatLogo className="kh-h-10 kh-w-auto kh-text-white" />
      )}
    </div>

    <div className="kh-relative kh-z-10 kh-flex kh-items-end kh-justify-between kh-gap-4 kh-px-10 kh-pb-3">
      <button
        type="button"
        onClick={onHamburgerClick}
        aria-label="Open navigation menu"
        className="kh-inline-flex kh-h-8 kh-w-8 kh-shrink-0 kh-items-center kh-justify-center kh-text-white md:kh-hidden"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
        </svg>
      </button>

      <PrimaryNav
        navItems={navItems}
        showEdit={showEdit}
        onEditClick={onEditClick}
        className="kh-flex-1 md:kh-justify-start"
      />
      <Utilities webAbsoluteUrl={webAbsoluteUrl} />
    </div>
  </header>
  );
};

export default HeaderBanner;

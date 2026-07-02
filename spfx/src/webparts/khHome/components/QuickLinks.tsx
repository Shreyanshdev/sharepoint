import * as React from 'react';
import { formatCount } from '@utils/formatCount';
import { resolveNavUrl } from '@utils/resolveNavUrl';
import { QUICK_LINK_TILE_URLS } from '@shared/assets/home/homeAssets';
import type { IQuickLink, QuickLinkColor } from '@models/IQuickLink';

export interface IQuickLinksProps {
  quickLinks: IQuickLink[];
  webAbsoluteUrl: string;
}

/** Fallback gradients when no SVG tile is bundled. */
const GRADIENT_CLASSES: Record<QuickLinkColor, string> = {
  purple: 'kh-bg-gradient-to-br kh-from-purple-700 kh-via-purple-700 kh-to-purple-500',
  blue: 'kh-bg-gradient-to-br kh-from-blue-700 kh-via-blue-700 kh-to-cyan-400',
  magenta: 'kh-bg-gradient-to-br kh-from-magenta-500 kh-via-magenta-500 kh-to-purple-500',
  orange: 'kh-bg-gradient-to-br kh-from-orange-600 kh-via-orange-600 kh-to-orange-500',
};

const ExternalLinkIcon: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="kh-opacity-90"
  >
    <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function tileBackground(link: IQuickLink): React.CSSProperties | undefined {
  const url = link.imageUrl?.trim() || QUICK_LINK_TILE_URLS[link.color];
  if (!url) return undefined;
  return {
    backgroundImage: `url("${url}")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };
}

/** FR-HOM-3 — 2×2 grid (Figma Homepage/QuickLinks.svg — 218×154 tiles). */
export const QuickLinks: React.FC<IQuickLinksProps> = ({ quickLinks, webAbsoluteUrl }) => (
  <section className="kh-flex kh-flex-col kh-gap-5">
    <h2 className="kh-text-[22px] kh-font-semibold kh-text-navy-900">Quick Links</h2>
    <div className="kh-grid kh-grid-cols-2 kh-gap-[14px]">
      {quickLinks.slice(0, 4).map((link) => {
        const bgStyle = tileBackground(link);
        const hasSvgTile = Boolean(bgStyle);

        return (
          <a
            key={link.id}
            href={resolveNavUrl(link.url, webAbsoluteUrl)}
            style={bgStyle}
            className={`kh-group kh-relative kh-flex kh-h-[154px] kh-min-h-[154px] kh-flex-col kh-justify-between kh-overflow-hidden kh-rounded-xl kh-p-4 kh-text-white kh-shadow-card kh-transition-shadow hover:kh-shadow-elevated ${
              hasSvgTile ? '' : GRADIENT_CLASSES[link.color]
            }`}
          >
            <span className="kh-relative kh-z-10 kh-text-lg kh-font-semibold kh-leading-snug">{link.label}</span>
            <span className="kh-relative kh-z-10 kh-flex kh-items-end kh-justify-between">
              <span className="kh-text-sm kh-font-medium">{formatCount(link.fileCount)} files</span>
              <ExternalLinkIcon />
            </span>
          </a>
        );
      })}
    </div>
  </section>
);

export default QuickLinks;

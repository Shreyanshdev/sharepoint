import * as React from 'react';
import type { IFooterLink } from '@models/INavItem';

export interface IBottomChromeProps {
  footerCopyright: string;
  footerLinks: IFooterLink[];
}

/**
 * FR-CHR-5/6: in-flow footer (not viewport-fixed). Figma `Footer.svg` / CDL y=3545–3610
 * — 65 px navy bar, centred copyright.
 */
export const BottomChrome: React.FC<IBottomChromeProps> = ({ footerCopyright, footerLinks }) => (
  <footer className="kh-flex kh-min-h-[65px] kh-flex-col kh-items-center kh-justify-center kh-bg-navy-900 kh-px-6 kh-shadow-[0_3px_24px_rgba(0,0,0,0.16)]">
    <span className="kh-text-xs kh-font-normal kh-text-white">{footerCopyright}</span>
    {footerLinks.length > 0 && (
      <nav aria-label="Footer" className="kh-mt-2 kh-flex kh-gap-4">
        {footerLinks.map((link) => (
          <a key={link.id} href={link.url} className="kh-text-xs kh-text-white hover:kh-text-cyan-400">
            {link.label}
          </a>
        ))}
      </nav>
    )}
  </footer>
);

export default BottomChrome;

import * as React from 'react';
import { cn } from '@utils/cn';

export interface IUtilitiesProps {
  /** Current web absolute URL — utility links resolve to real _layouts pages, not stubs (FR-CHR-4). */
  webAbsoluteUrl: string;
  className?: string;
}

/** Follow / Site access utility links (FR-CHR-4) — right side of the header nav row. */
export const Utilities: React.FC<IUtilitiesProps> = ({ webAbsoluteUrl, className }) => (
  <div className={cn('kh-hidden kh-shrink-0 kh-items-center kh-gap-5 md:kh-flex', className)}>
    <a
      href={`${webAbsoluteUrl}/_layouts/15/following.aspx`}
      className="kh-inline-flex kh-items-center kh-gap-1.5 kh-text-xs kh-font-normal kh-text-white hover:kh-text-cyan-400"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path
          d="M12 3.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L12 16.9l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85L12 3.5z"
          strokeLinejoin="round"
        />
      </svg>
      Not following
    </a>
    <a
      href={`${webAbsoluteUrl}/_layouts/15/user.aspx`}
      className="kh-inline-flex kh-items-center kh-gap-1.5 kh-text-xs kh-font-normal kh-text-white hover:kh-text-cyan-400"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="9" cy="8" r="2.75" />
        <circle cx="17" cy="9" r="2.25" />
        <path d="M4 19c0-2.9 2.35-5 5-5s5 2.1 5 5" strokeLinecap="round" />
        <path d="M14.5 14.3c2.15.3 3.5 2.05 3.5 4.2" strokeLinecap="round" />
      </svg>
      Site access
    </a>
  </div>
);

export default Utilities;

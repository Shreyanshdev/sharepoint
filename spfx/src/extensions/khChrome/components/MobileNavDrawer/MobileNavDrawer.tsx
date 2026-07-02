import * as React from 'react';
import { SlideOverPanel } from '@shared/components/ui/overlays/SlideOverPanel';
import type { INavItem } from '@models/INavItem';

export interface IMobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: INavItem[];
  showEdit: boolean;
  onEditClick: () => void;
}

/** ≤768px nav (FR-CHR-7) — same items + Edit as PrimaryNav, in a slide-over drawer. */
export const MobileNavDrawer: React.FC<IMobileNavDrawerProps> = ({
  isOpen,
  onClose,
  navItems,
  showEdit,
  onEditClick,
}) => (
  <SlideOverPanel isOpen={isOpen} onClose={onClose} title="Menu">
    <nav aria-label="Primary" className="kh-flex kh-flex-col kh-gap-4">
      {navItems.map((item) => (
        <a
          key={item.id}
          href={item.url}
          aria-current={item.isActive ? 'page' : undefined}
          onClick={onClose}
          className={
            item.isActive
              ? 'kh-text-base kh-font-semibold kh-text-cyan-400'
              : 'kh-text-base kh-font-semibold kh-text-navy-900'
          }
        >
          {item.label}
        </a>
      ))}
      {showEdit && (
        <button
          type="button"
          onClick={() => {
            onEditClick();
            onClose();
          }}
          className="kh-text-left kh-text-base kh-font-medium kh-text-navy-900 kh-underline kh-underline-offset-4"
        >
          Edit
        </button>
      )}
    </nav>
  </SlideOverPanel>
);

export default MobileNavDrawer;

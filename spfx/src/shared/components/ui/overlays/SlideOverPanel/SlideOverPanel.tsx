import * as React from 'react';
import { cn } from '@utils/cn';

export interface ISlideOverPanelProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
  className?: string;
  'aria-label'?: string;
}

export const SlideOverPanel: React.FC<ISlideOverPanelProps> = ({
  isOpen,
  onClose,
  title,
  children,
  className,
  'aria-label': ariaLabel,
}) => {
  const panelRef = React.useRef<HTMLDivElement>(null);
  const titleId = React.useRef(`kh-slideover-title-${Math.random().toString(36).slice(2)}`).current;

  React.useEffect(() => {
    if (!isOpen) {
      return;
    }
    panelRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="kh-fixed kh-inset-0 kh-z-50 kh-flex kh-justify-end">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="kh-absolute kh-inset-0 kh-bg-navy-950/60"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title ? undefined : ariaLabel}
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={cn(
          'kh-relative kh-z-10 kh-h-full kh-w-full kh-max-w-md kh-overflow-auto kh-bg-white kh-p-6 kh-shadow-elevated kh-outline-none',
          className
        )}
      >
        {title ? (
          <h2 id={titleId} className="kh-mb-4 kh-text-lg kh-font-semibold kh-text-navy-900">
            {title}
          </h2>
        ) : null}
        {children}
      </div>
    </div>
  );
};

export default SlideOverPanel;

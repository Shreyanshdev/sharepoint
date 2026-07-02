import * as React from 'react';
import { cn } from '@utils/cn';

export type ChipVariant = 'filter-chip' | 'expertise-chip';

export interface IChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: ChipVariant;
  label: string;
  onRemove?: () => void;
}

const VARIANT_CLASSES: Record<ChipVariant, string> = {
  'filter-chip': 'kh-bg-navy-900 kh-text-white',
  'expertise-chip': 'kh-bg-surface-50 kh-text-navy-900 kh-border kh-border-border-300',
};

export const Chip = React.forwardRef<HTMLSpanElement, IChipProps>(
  ({ variant = 'expertise-chip', label, onRemove, className, ...rest }, ref) => (
    <span
      ref={ref}
      className={cn(
        'kh-inline-flex kh-items-center kh-gap-1.5 kh-rounded-pill kh-px-3 kh-py-1 kh-text-xs kh-font-medium',
        VARIANT_CLASSES[variant],
        className
      )}
      {...rest}
    >
      {label}
      {variant === 'filter-chip' && onRemove ? (
        <button
          type="button"
          aria-label={`Remove ${label}`}
          onClick={onRemove}
          className="kh-inline-flex kh-h-4 kh-w-4 kh-items-center kh-justify-center kh-rounded-pill kh-bg-transparent kh-text-white hover:kh-bg-blue-700"
        >
          ✕
        </button>
      ) : null}
    </span>
  )
);
Chip.displayName = 'Chip';

export default Chip;

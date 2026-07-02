import * as React from 'react';
import { cn } from '@utils/cn';

export interface IToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export const Toggle = React.forwardRef<HTMLButtonElement, IToggleProps>(
  ({ checked, onChange, label, disabled, className }, ref) => (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'kh-relative kh-inline-flex kh-h-6 kh-w-11 kh-items-center kh-rounded-pill kh-transition-colors',
        'kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600',
        'disabled:kh-cursor-not-allowed disabled:kh-opacity-60',
        checked ? 'kh-bg-navy-900' : 'kh-bg-border-300',
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'kh-inline-block kh-h-4 kh-w-4 kh-transform kh-rounded-pill kh-bg-white kh-transition-transform',
          checked ? 'kh-translate-x-6' : 'kh-translate-x-1'
        )}
      />
    </button>
  )
);
Toggle.displayName = 'Toggle';

export default Toggle;

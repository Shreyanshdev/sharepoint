import * as React from 'react';
import { cn } from '@utils/cn';

export type SpinnerSize = 'small' | 'default' | 'large';

export interface ISpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: SpinnerSize;
  label?: string;
}

const SIZE_CLASSES: Record<SpinnerSize, string> = {
  small: 'kh-h-4 kh-w-4 kh-border-2',
  default: 'kh-h-6 kh-w-6 kh-border-2',
  large: 'kh-h-10 kh-w-10 kh-border-4',
};

export const Spinner = React.forwardRef<HTMLDivElement, ISpinnerProps>(
  ({ size = 'default', label = 'Loading…', className, ...rest }, ref) => (
    <div ref={ref} role="status" className={cn('kh-inline-flex kh-items-center', className)} {...rest}>
      <span
        aria-hidden="true"
        className={cn(
          'kh-animate-spin kh-rounded-pill kh-border-border-300 kh-border-t-navy-900',
          SIZE_CLASSES[size]
        )}
      />
      <span className="kh-sr-only">{label}</span>
    </div>
  )
);
Spinner.displayName = 'Spinner';

export default Spinner;

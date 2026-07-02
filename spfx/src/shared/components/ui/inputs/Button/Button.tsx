import * as React from 'react';
import { cn } from '../../../../utils/cn';

export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'default' | 'small' | 'icon';

export interface IButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Required when size="icon" so screen readers get a label (no visible text). */
  'aria-label'?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'kh-bg-navy-900 kh-text-white hover:kh-bg-blue-700 disabled:kh-bg-slate-400',
  outline: 'kh-border kh-border-border-300 kh-text-navy-900 kh-bg-white hover:kh-bg-surface-50',
  ghost: 'kh-text-navy-900 hover:kh-bg-surface-50',
  danger: 'kh-bg-magenta-500 kh-text-white hover:kh-bg-orange-600',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  default: 'kh-h-10 kh-px-4 kh-text-sm',
  small: 'kh-h-8 kh-px-3 kh-text-xs',
  icon: 'kh-h-10 kh-w-10 kh-p-0',
};

export const Button = React.forwardRef<HTMLButtonElement, IButtonProps>(
  ({ variant = 'primary', size = 'default', className, type = 'button', children, ...rest }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        'kh-inline-flex kh-items-center kh-justify-center kh-gap-2 kh-rounded-pill kh-font-medium',
        'kh-transition-colors kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600',
        'disabled:kh-cursor-not-allowed disabled:kh-opacity-60',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  )
);
Button.displayName = 'Button';

export default Button;

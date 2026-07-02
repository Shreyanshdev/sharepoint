import * as React from 'react';
import { cn } from '@utils/cn';

export type ToastVariant = 'success' | 'error';

export interface IToastProps extends React.HTMLAttributes<HTMLDivElement> {
  variant: ToastVariant;
  title: string;
  description?: string;
}

const VARIANT_CLASSES: Record<ToastVariant, string> = {
  success: 'kh-border-green-500 kh-text-green-500',
  error: 'kh-border-magenta-500 kh-text-magenta-500',
};

const VARIANT_ICON: Record<ToastVariant, string> = {
  success: '✓',
  error: '✕',
};

export const Toast = React.forwardRef<HTMLDivElement, IToastProps>(
  ({ variant, title, description, className, ...rest }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
      className={cn(
        'kh-flex kh-w-80 kh-items-start kh-gap-3 kh-rounded-lg kh-border-l-4 kh-bg-white kh-p-4 kh-shadow-elevated',
        VARIANT_CLASSES[variant],
        className
      )}
      {...rest}
    >
      <span aria-hidden="true" className="kh-text-base kh-font-semibold">
        {VARIANT_ICON[variant]}
      </span>
      <div className="kh-flex kh-flex-col kh-gap-0.5">
        <span className="kh-text-sm kh-font-medium kh-text-ink-900">{title}</span>
        {description ? <span className="kh-text-xs kh-text-ink-500">{description}</span> : null}
      </div>
    </div>
  )
);
Toast.displayName = 'Toast';

export default Toast;

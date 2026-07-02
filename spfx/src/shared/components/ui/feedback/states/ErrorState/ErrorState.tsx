import * as React from 'react';
import { cn } from '@utils/cn';

export interface IErrorStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const ErrorState = React.forwardRef<HTMLDivElement, IErrorStateProps>(
  ({ icon, title, description, action, className, ...rest }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn(
        'kh-flex kh-flex-col kh-items-center kh-gap-3 kh-p-8 kh-text-center',
        className
      )}
      {...rest}
    >
      {icon ? (
        <div aria-hidden="true" className="kh-text-magenta-500">
          {icon}
        </div>
      ) : null}
      <h3 className="kh-text-base kh-font-semibold kh-text-magenta-500">{title}</h3>
      {description ? <p className="kh-text-sm kh-text-ink-500">{description}</p> : null}
      {action ? <div className="kh-mt-2">{action}</div> : null}
    </div>
  )
);
ErrorState.displayName = 'ErrorState';

export default ErrorState;

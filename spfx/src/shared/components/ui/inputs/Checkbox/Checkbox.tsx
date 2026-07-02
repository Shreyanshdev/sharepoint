import * as React from 'react';
import { cn } from '@utils/cn';

export interface ICheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

let idCounter = 0;

export const Checkbox = React.forwardRef<HTMLInputElement, ICheckboxProps>(
  ({ label, className, id, ...rest }, ref) => {
    const generatedId = React.useRef<string>();
    if (!generatedId.current) {
      idCounter += 1;
      generatedId.current = id ?? `kh-checkbox-${idCounter}`;
    }
    const inputId = id ?? generatedId.current;

    return (
      <div className="kh-inline-flex kh-items-center kh-gap-2">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className={cn(
            'kh-h-4 kh-w-4 kh-rounded-sm kh-border kh-border-border-300 kh-text-navy-900',
            'kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600',
            'disabled:kh-cursor-not-allowed disabled:kh-opacity-60',
            className
          )}
          {...rest}
        />
        {label ? (
          <label htmlFor={inputId} className="kh-text-sm kh-text-ink-900">
            {label}
          </label>
        ) : null}
      </div>
    );
  }
);
Checkbox.displayName = 'Checkbox';

export default Checkbox;

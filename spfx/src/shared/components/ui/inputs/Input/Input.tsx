import * as React from 'react';
import { cn } from '@utils/cn';

export interface IInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

let idCounter = 0;
function useGeneratedId(providedId?: string): string {
  const ref = React.useRef<string>();
  if (!ref.current) {
    idCounter += 1;
    ref.current = providedId ?? `kh-input-${idCounter}`;
  }
  return providedId ?? ref.current;
}

export const Input = React.forwardRef<HTMLInputElement, IInputProps>(
  ({ label, error, className, id, ...rest }, ref) => {
    const inputId = useGeneratedId(id);
    const errorId = `${inputId}-error`;

    return (
      <div className="kh-flex kh-flex-col kh-gap-1.5">
        {label ? (
          <label htmlFor={inputId} className="kh-text-sm kh-font-medium kh-text-navy-900">
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'kh-h-10 kh-rounded-md kh-border kh-border-border-300 kh-bg-white kh-px-3 kh-text-sm kh-text-ink-900',
            'kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600',
            'disabled:kh-cursor-not-allowed disabled:kh-opacity-60',
            error && 'kh-border-magenta-500',
            className
          )}
          {...rest}
        />
        {error ? (
          <span id={errorId} role="alert" className="kh-text-xs kh-text-magenta-500">
            {error}
          </span>
        ) : null}
      </div>
    );
  }
);
Input.displayName = 'Input';

export default Input;

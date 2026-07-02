import * as React from 'react';
import { cn } from '@utils/cn';

export interface ISearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  onSearch?: (value: string) => void;
  searchLabel?: string;
}

export const SearchInput = React.forwardRef<HTMLInputElement, ISearchInputProps>(
  ({ label, onSearch, searchLabel = 'Search', className, id, defaultValue, value, ...rest }, ref) => {
    const innerRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => innerRef.current as HTMLInputElement);

    const handleSearch = (): void => {
      onSearch?.(innerRef.current?.value ?? '');
    };

    return (
      <div className="kh-flex kh-flex-col kh-gap-1.5">
        {label ? (
          <label htmlFor={id} className="kh-text-sm kh-font-medium kh-text-navy-900">
            {label}
          </label>
        ) : null}
        <div className="kh-flex kh-items-center kh-gap-2 kh-rounded-md kh-border kh-border-border-300 kh-bg-white kh-pl-3 kh-pr-1 focus-within:kh-ring-2 focus-within:kh-ring-blue-600">
          <span aria-hidden="true" className="kh-text-slate-400">
            🔍
          </span>
          <input
            ref={innerRef}
            id={id}
            type="search"
            defaultValue={defaultValue}
            value={value}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                handleSearch();
              }
              rest.onKeyDown?.(event);
            }}
            className={cn(
              'kh-h-10 kh-flex-1 kh-border-0 kh-bg-transparent kh-text-sm kh-text-ink-900 kh-outline-none',
              className
            )}
            {...rest}
          />
          <button
            type="button"
            onClick={handleSearch}
            className="kh-h-8 kh-rounded-md kh-bg-navy-900 kh-px-3 kh-text-xs kh-font-medium kh-text-white hover:kh-bg-blue-700"
          >
            {searchLabel.toUpperCase()}
          </button>
        </div>
      </div>
    );
  }
);
SearchInput.displayName = 'SearchInput';

export default SearchInput;

import * as React from 'react';
import { cn } from '@utils/cn';

export type PaginationVariant = 'numbered' | 'dots';

export interface IPaginationProps {
  current: number;
  total: number;
  onChange: (page: number) => void;
  variant?: PaginationVariant;
  className?: string;
}

export const Pagination: React.FC<IPaginationProps> = ({
  current,
  total,
  onChange,
  variant = 'numbered',
  className,
}) => {
  const pages = Array.from({ length: total }, (_, index) => index + 1);

  return (
    <nav aria-label="Pagination" className={cn('kh-flex kh-items-center kh-gap-2', className)}>
      <button
        type="button"
        aria-label="Previous page"
        disabled={current <= 1}
        onClick={() => onChange(current - 1)}
        className="kh-inline-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-md kh-text-navy-900 disabled:kh-cursor-not-allowed disabled:kh-opacity-40 hover:kh-bg-surface-50"
      >
        ‹
      </button>

      {variant === 'numbered'
        ? pages.map((page) => (
            <button
              key={page}
              type="button"
              aria-label={`Page ${page}`}
              aria-current={page === current ? 'page' : undefined}
              onClick={() => onChange(page)}
              className={cn(
                'kh-inline-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-md kh-text-sm',
                page === current
                  ? 'kh-bg-navy-900 kh-text-white'
                  : 'kh-text-ink-700 hover:kh-bg-surface-50'
              )}
            >
              {page}
            </button>
          ))
        : pages.map((page) => (
            <button
              key={page}
              type="button"
              aria-label={`Page ${page}`}
              aria-current={page === current ? 'page' : undefined}
              onClick={() => onChange(page)}
              className={cn(
                'kh-h-2 kh-w-2 kh-rounded-pill',
                page === current ? 'kh-bg-navy-900' : 'kh-bg-border-300'
              )}
            />
          ))}

      <button
        type="button"
        aria-label="Next page"
        disabled={current >= total}
        onClick={() => onChange(current + 1)}
        className="kh-inline-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-md kh-text-navy-900 disabled:kh-cursor-not-allowed disabled:kh-opacity-40 hover:kh-bg-surface-50"
      >
        ›
      </button>
    </nav>
  );
};

export default Pagination;

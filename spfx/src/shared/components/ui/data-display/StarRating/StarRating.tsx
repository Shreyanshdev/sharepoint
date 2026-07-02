import * as React from 'react';
import { cn } from '@utils/cn';

export interface IStarRatingProps {
  value: number;
  max?: number;
  onChange?: (value: number) => void;
  className?: string;
}

export const StarRating: React.FC<IStarRatingProps> = ({ value, max = 5, onChange, className }) => {
  const interactive = Boolean(onChange);
  const stars = Array.from({ length: max }, (_, index) => index + 1);

  if (!interactive) {
    return (
      <div
        className={cn('kh-inline-flex kh-items-center kh-gap-1', className)}
        aria-label={`Rated ${value.toFixed(1)} out of ${max}`}
      >
        <span className="kh-text-sm kh-font-medium kh-text-navy-900">{value.toFixed(1)}</span>
        <span aria-hidden="true" className="kh-flex kh-gap-0.5 kh-text-gold-500">
          {stars.map((star) => (
            <span key={star}>{star <= Math.round(value) ? '★' : '☆'}</span>
          ))}
        </span>
      </div>
    );
  }

  return (
    <div role="radiogroup" aria-label="Rating" className={cn('kh-inline-flex kh-gap-0.5', className)}>
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={star === Math.round(value)}
          aria-label={`${star} star${star > 1 ? 's' : ''}`}
          onClick={() => onChange?.(star)}
          className={cn(
            'kh-text-lg kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600',
            star <= Math.round(value) ? 'kh-text-gold-500' : 'kh-text-border-300'
          )}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default StarRating;

import * as React from 'react';
import { cn } from '@utils/cn';

export type SkeletonVariant = 'card' | 'list' | 'grid';

export interface ISkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  count?: number;
}

const block = (key: string | number, className: string): React.ReactElement => (
  <div key={key} className={cn('kh-animate-pulse kh-rounded-md kh-bg-surface-50', className)} />
);

function renderVariant(variant: SkeletonVariant, count: number): React.ReactElement {
  if (variant === 'list') {
    return (
      <div className="kh-flex kh-flex-col kh-gap-3">
        {Array.from({ length: count }, (_, index) =>
          block(index, 'kh-h-12 kh-w-full')
        )}
      </div>
    );
  }
  if (variant === 'grid') {
    return (
      <div className="kh-grid kh-grid-cols-3 kh-gap-4">
        {Array.from({ length: count }, (_, index) =>
          block(index, 'kh-aspect-square kh-w-full')
        )}
      </div>
    );
  }
  return (
    <div className="kh-flex kh-flex-col kh-gap-3 kh-rounded-lg kh-border kh-border-border-200 kh-p-4">
      {block('media', 'kh-h-32 kh-w-full')}
      {block('title', 'kh-h-4 kh-w-3/4')}
      {block('subtitle', 'kh-h-4 kh-w-1/2')}
    </div>
  );
}

export const Skeleton = React.forwardRef<HTMLDivElement, ISkeletonProps>(
  ({ variant = 'card', count = 3, className, ...rest }, ref) => (
    <div ref={ref} aria-hidden="true" className={cn(className)} {...rest}>
      {renderVariant(variant, count)}
    </div>
  )
);
Skeleton.displayName = 'Skeleton';

export default Skeleton;

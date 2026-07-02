import * as React from 'react';
import { cn } from '@utils/cn';

export type TagVariant = 'category' | 'doc-type' | 'tag';

export interface ITagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: TagVariant;
}

const VARIANT_CLASSES: Record<TagVariant, string> = {
  category: 'kh-bg-blue-700 kh-text-white',
  'doc-type': 'kh-bg-surface-50 kh-text-ink-700 kh-border kh-border-border-300',
  tag: 'kh-bg-surface-25 kh-text-ink-500 kh-border kh-border-border-200',
};

export const Tag = React.forwardRef<HTMLSpanElement, ITagProps>(
  ({ variant = 'tag', className, children, ...rest }, ref) => (
    <span
      ref={ref}
      className={cn(
        'kh-inline-flex kh-items-center kh-rounded-pill kh-px-3 kh-py-1 kh-text-xs kh-font-medium',
        VARIANT_CLASSES[variant],
        className
      )}
      {...rest}
    >
      {children}
    </span>
  )
);
Tag.displayName = 'Tag';

export default Tag;

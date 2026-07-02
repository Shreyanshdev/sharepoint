import * as React from 'react';
import { cn } from '@utils/cn';

export type CardVariant = 'base' | 'elevated' | 'interactive';

export interface ICardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  base: 'kh-shadow-card',
  elevated: 'kh-shadow-elevated',
  interactive: 'kh-shadow-card kh-cursor-pointer kh-transition-shadow hover:kh-shadow-elevated',
};

export const Card = React.forwardRef<HTMLDivElement, ICardProps>(
  ({ variant = 'base', className, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={cn(
        'kh-rounded-lg kh-border kh-border-border-200 kh-bg-white kh-p-4',
        VARIANT_CLASSES[variant],
        className
      )}
      {...rest}
    >
      {children}
    </div>
  )
);
Card.displayName = 'Card';

export default Card;

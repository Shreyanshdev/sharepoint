import * as React from 'react';
import { cn } from '@utils/cn';

export type AvatarSize = 'sm' | 'md' | 'lg';

export interface IAvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  src?: string;
  alt?: string;
  size?: AvatarSize;
}

const SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: 'kh-h-8 kh-w-8 kh-text-xs',
  md: 'kh-h-10 kh-w-10 kh-text-sm',
  lg: 'kh-h-14 kh-w-14 kh-text-base',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return '';
  }
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export const Avatar = React.forwardRef<HTMLSpanElement, IAvatarProps>(
  ({ name, src, alt, size = 'md', className, ...rest }, ref) => (
    <span
      ref={ref}
      className={cn(
        'kh-inline-flex kh-items-center kh-justify-center kh-overflow-hidden kh-rounded-pill kh-bg-navy-900 kh-font-medium kh-text-white',
        SIZE_CLASSES[size],
        className
      )}
      {...rest}
    >
      {src ? (
        <img src={src} alt={alt ?? name} className="kh-h-full kh-w-full kh-object-cover" />
      ) : (
        <span aria-hidden="true">{getInitials(name)}</span>
      )}
    </span>
  )
);
Avatar.displayName = 'Avatar';

export interface IUserBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  meta?: string;
  src?: string;
  size?: AvatarSize;
}

export const UserBadge = React.forwardRef<HTMLDivElement, IUserBadgeProps>(
  ({ name, meta, src, size = 'md', className, ...rest }, ref) => (
    <div ref={ref} className={cn('kh-flex kh-items-center kh-gap-3', className)} {...rest}>
      <Avatar name={name} src={src} size={size} />
      <div className="kh-flex kh-flex-col">
        <span className="kh-text-sm kh-font-medium kh-text-navy-900">{name}</span>
        {meta ? <span className="kh-text-xs kh-text-ink-500">{meta}</span> : null}
      </div>
    </div>
  )
);
UserBadge.displayName = 'UserBadge';

export default Avatar;

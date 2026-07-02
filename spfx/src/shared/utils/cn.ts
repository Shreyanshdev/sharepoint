/*
 * Conditional className helper (planning doc 02 TW-1). Thin wrapper over clsx.
 * Usage: cn('kh-p-4', isActive && 'kh-bg-navy-900', className)
 */
import clsx, { type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export default cn;

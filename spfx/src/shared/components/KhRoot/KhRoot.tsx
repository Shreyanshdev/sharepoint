/*
 * KhRoot — the Tailwind scope wrapper (planning doc 03 §2, decision D-1).
 * EVERY React tree (each web part root + the chrome extension) MUST render inside <KhRoot>.
 * `.kh-root` gives our prefixed utilities the specificity to win over SharePoint globals
 * (Tailwind `important: '.kh-root'`) and confines the scoped reset to our subtree.
 * It also injects the precompiled Tailwind stylesheet once (runtime injection, doc 03 F-3).
 */
import * as React from 'react';
import { cn } from '../../utils/cn';
import { ensureKhStyles } from '../../styles/injectStyles';

export interface IKhRootProps {
  children: React.ReactNode;
  className?: string;
  /** Marks khChrome top/bottom mounts so duplicate extension instances can be removed. */
  'data-kh-chrome-region'?: 'top' | 'bottom';
}

export const KhRoot: React.FC<IKhRootProps> = ({ children, className, 'data-kh-chrome-region': chromeRegion }) => {
  ensureKhStyles();
  return (
    <div className={cn('kh-root', className)} data-kh-chrome-region={chromeRegion}>
      {children}
    </div>
  );
};

export default KhRoot;

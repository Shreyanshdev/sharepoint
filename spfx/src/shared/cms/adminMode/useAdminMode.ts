import * as React from 'react';
import { getAdminMode, setAdminMode, subscribeAdminMode } from './adminModeBridge';

export interface IUseAdminModeResult {
  isAdminMode: boolean;
  toggleAdminMode: () => void;
  setAdminMode: (value: boolean) => void;
}

/** Reads/writes Admin Mode (FR-AM-1/2/3) — see adminModeBridge.ts for the cross-tree mechanism. */
export function useAdminMode(): IUseAdminModeResult {
  const [isAdminMode, setIsAdminMode] = React.useState<boolean>(() => getAdminMode());

  React.useEffect(() => subscribeAdminMode(setIsAdminMode), []);

  const toggleAdminMode = React.useCallback(() => {
    setAdminMode(!getAdminMode());
  }, []);

  return { isAdminMode, toggleAdminMode, setAdminMode };
}

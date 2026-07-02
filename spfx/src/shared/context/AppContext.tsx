import * as React from 'react';
import { initSp, initGraph, type KhSpfxContext } from '@services/integration/spfi';
import { resolveRole, resetRoleCache } from '@services/security/permissions';
import { logger } from '@services/integration/logger';
import type { KhRole } from '@models/IKhRole';

export interface IAppContextValue {
  spfxContext: KhSpfxContext;
  role: KhRole | undefined;
  roleLoading: boolean;
  refreshRole: () => void;
}

const AppReactContext = React.createContext<IAppContextValue | undefined>(undefined);

export interface IAppProviderProps {
  context: KhSpfxContext;
  children: React.ReactNode;
}

/**
 * Root DI/context provider (SP-4). Initializes the shared PnPjs SPFI/GraphFI
 * instances once from whichever SPFx context mounts first (khChrome extension
 * or a page web part), then resolves and exposes the current user's role so
 * every descendant can consume it via useAppContext()/useRole() without each
 * bundle re-deriving it.
 */
export const AppProvider: React.FC<IAppProviderProps> = ({ context, children }) => {
  const [role, setRole] = React.useState<KhRole | undefined>(undefined);
  const [roleLoading, setRoleLoading] = React.useState<boolean>(true);
  const [refreshToken, setRefreshToken] = React.useState<number>(0);

  // Bind PnPjs during render, not in useEffect — child useEffects (e.g.
  // TopChrome → getChromeConfig) run before parent effects, so deferring
  // initSp here caused "SPFI not initialized" on first paint.
  initSp(context);
  initGraph(context);

  React.useEffect(() => {
    let cancelled = false;
    setRoleLoading(true);
    resolveRole()
      .then((resolved) => {
        if (!cancelled) {
          setRole(resolved);
          setRoleLoading(false);
        }
      })
      .catch((err) => {
        logger.error('AppContext', 'Role resolution failed', err);
        if (!cancelled) {
          setRole('visitor');
          setRoleLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [context, refreshToken]);

  const refreshRole = React.useCallback(() => {
    resetRoleCache();
    setRefreshToken((t) => t + 1);
  }, []);

  const value = React.useMemo<IAppContextValue>(
    () => ({ spfxContext: context, role, roleLoading, refreshRole }),
    [context, role, roleLoading, refreshRole]
  );

  return <AppReactContext.Provider value={value}>{children}</AppReactContext.Provider>;
};

export function useAppContext(): IAppContextValue {
  const ctx = React.useContext(AppReactContext);
  if (!ctx) {
    throw new Error('useAppContext() must be used within an <AppProvider>.');
  }
  return ctx;
}

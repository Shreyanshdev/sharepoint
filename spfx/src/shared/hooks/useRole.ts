import { useAppContext } from '@context/AppContext';
import type { KhRole } from '@models/IKhRole';

export interface IUseRoleResult {
  role: KhRole | undefined;
  isOwner: boolean;
  isMember: boolean;
  isVisitor: boolean;
  loading: boolean;
}

/**
 * Reads the current user's role from AppContext (resolved once via
 * services/security/permissions.ts, cached for the session).
 */
export function useRole(): IUseRoleResult {
  const { role, roleLoading } = useAppContext();
  return {
    role,
    isOwner: role === 'owner',
    isMember: role === 'member',
    isVisitor: role === 'visitor',
    loading: roleLoading,
  };
}

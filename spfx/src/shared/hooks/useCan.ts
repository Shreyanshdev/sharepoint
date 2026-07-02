import { useRole } from '@hooks/useRole';
import { canRole } from '@services/security/permissions';
import type { KhCapability } from '@models/IKhRole';

export interface IUseCanResult {
  can: boolean;
  loading: boolean;
}

/**
 * Resolves whether the current user's role grants a capability (doc 07 §2/§3).
 * Always gate on a capability, never a role string, so the role->capability
 * mapping stays centralized in services/security/permissions.ts.
 */
export function useCan(capability: KhCapability): IUseCanResult {
  const { role, loading } = useRole();
  return {
    can: role ? canRole(role, capability) : false,
    loading,
  };
}

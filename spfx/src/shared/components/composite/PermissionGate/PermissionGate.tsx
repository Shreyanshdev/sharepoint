import * as React from 'react';
import { useRole } from '@hooks/useRole';
import { canRole } from '@services/security/permissions';
import type { KhCapability, KhRole } from '@models/IKhRole';

export type PermissionGateMode = 'hide' | 'disable';

export interface IPermissionGateProps {
  /** Minimum role required (checked via a "this role or higher" ladder: owner > member > visitor). */
  role?: KhRole;
  /** Capability required (doc 07 §2/§3) — prefer this over `role` for feature-level gating. */
  can?: KhCapability;
  /** 'hide' (default) unmounts children entirely; 'disable' renders children wrapped, inert + aria-disabled. */
  mode?: PermissionGateMode;
  children: React.ReactNode;
}

const ROLE_RANK: Record<KhRole, number> = { visitor: 0, member: 1, owner: 2 };

/**
 * Gates an affordance on role or capability (doc 07 §5, component inventory
 * "PermissionGate"). This is UX-only — the server (native SharePoint
 * permissions) is always the real enforcement point (NFR-SEC-2).
 */
export const PermissionGate: React.FC<IPermissionGateProps> = ({ role, can, mode = 'hide', children }) => {
  const { role: currentRole, loading } = useRole();

  if (loading || !currentRole) return null;

  let allowed: boolean;
  if (can) {
    allowed = canRole(currentRole, can);
  } else if (role) {
    allowed = ROLE_RANK[currentRole] >= ROLE_RANK[role];
  } else {
    allowed = true;
  }

  if (allowed) return <>{children}</>;

  if (mode === 'disable') {
    return (
      <div aria-disabled="true" className="kh-pointer-events-none kh-opacity-50">
        {children}
      </div>
    );
  }

  return null;
};

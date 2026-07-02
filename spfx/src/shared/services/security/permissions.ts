import { getSp } from '@services/integration/spfi';
import { logger } from '@services/integration/logger';
import type { KhRole, KhCapability } from '@models/IKhRole';

/**
 * Mirrors @pnp/sp's PermissionKind enum (SharePoint REST/CSOM's well-known,
 * stable numeric permission-mask values — see @pnp/sp/security/types.d.ts).
 * Defined locally rather than imported so this module has no runtime
 * dependency on @pnp/sp: that package ships ESM-only with no CJS build,
 * which Heft's Jest preset (by design, transforms nothing under
 * node_modules) cannot load. The `sp.web.hasPermissions`/
 * `getCurrentUserEffectivePermissions` methods this file calls are mixed in
 * by spfi.ts's own `import '@pnp/sp/security/web'` (loaded once, real app
 * runtime only) — this module only needs the numeric masks, called through
 * getSp() (mocked in tests).
 */
const KhPermissionKind = {
  AddListItems: 2,
  EditListItems: 3,
  ManagePermissions: 26,
  ManageWeb: 31,
} as const;

/**
 * Role -> capability matrix (planning/07-permission-model.md §2/§3). Additive:
 * Owner capabilities are a superset of Member, Member a superset of Visitor,
 * except insight.view which is Owner-ONLY (Δ3 — Member/Visitor: No access).
 */
const CAPABILITY_MATRIX: Record<KhCapability, KhRole[]> = {
  'site.managePermissions': ['owner'],
  'site.manageBranding': ['owner'],
  'list.manage': ['owner'],
  'document.addEdit': ['owner', 'member'],
  'document.delete': ['owner', 'member'],
  'document.deleteVersions': ['owner', 'member'],
  'home.editSections': ['owner'],
  'home.addEvent': ['owner', 'member'],
  'sme.addProfile': ['owner', 'member'],
  'sme.manageProfiles': ['owner'],
  'cms.edit': ['owner'],
  'insight.view': ['owner'],
};

let cachedRole: KhRole | undefined;
let pendingResolve: Promise<KhRole> | undefined;

/**
 * Resolves the current user's role from their EFFECTIVE permissions on the web
 * (doc 07 §5): ManageWeb/ManagePermissions => Owner; AddListItems/EditListItems
 * => Member; else Visitor. This reflects native SharePoint authorization
 * (group membership + permission level) rather than a hard-coded group-name
 * check, so it stays correct even if group membership changes mid-session
 * only up to the cache lifetime below.
 *
 * Cached per session (page load) — call resetRoleCache() if the app needs to
 * force a re-check (e.g. after an admin changes the current user's access).
 */
export async function resolveRole(): Promise<KhRole> {
  if (cachedRole) return cachedRole;
  if (pendingResolve) return pendingResolve;

  pendingResolve = (async () => {
    try {
      const sp = getSp();
      const perms = await sp.web.getCurrentUserEffectivePermissions();

      const isOwner =
        sp.web.hasPermissions(perms, KhPermissionKind.ManageWeb) ||
        sp.web.hasPermissions(perms, KhPermissionKind.ManagePermissions);

      if (isOwner) {
        cachedRole = 'owner';
        return cachedRole;
      }

      const isMember =
        sp.web.hasPermissions(perms, KhPermissionKind.AddListItems) ||
        sp.web.hasPermissions(perms, KhPermissionKind.EditListItems);

      cachedRole = isMember ? 'member' : 'visitor';
      return cachedRole;
    } catch (err) {
      // NFR-SEC-2/defense-in-depth: on any resolution failure, fail closed to
      // the least-privileged role rather than assuming access.
      logger.error('permissions', 'Failed to resolve role — defaulting to visitor', err);
      cachedRole = 'visitor';
      return cachedRole;
    } finally {
      pendingResolve = undefined;
    }
  })();

  return pendingResolve;
}

export function resetRoleCache(): void {
  cachedRole = undefined;
  pendingResolve = undefined;
}

export function canRole(role: KhRole, capability: KhCapability): boolean {
  return CAPABILITY_MATRIX[capability].indexOf(role) !== -1;
}

export async function can(capability: KhCapability): Promise<boolean> {
  const role = await resolveRole();
  return canRole(role, capability);
}

export type KhRole = 'owner' | 'member' | 'visitor';

/**
 * Capability keys used by useCan()/<PermissionGate can="..."> — one entry per
 * gated affordance in planning/07-permission-model.md §3 (capability matrix)
 * and §3.5 (page/feature visibility). Never hard-code a role string at a call
 * site; gate on a capability so the role->capability mapping stays centralized.
 */
export type KhCapability =
  | 'site.managePermissions'
  | 'site.manageBranding'
  | 'list.manage'
  | 'document.addEdit'
  | 'document.delete'
  | 'document.deleteVersions'
  | 'home.editSections'
  | 'home.addEvent'
  | 'sme.addProfile'
  | 'sme.manageProfiles'
  | 'cms.edit'
  | 'insight.view';

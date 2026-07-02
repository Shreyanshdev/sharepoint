import '@pnp/graph/users';
import type { User } from '@microsoft/microsoft-graph-types';
import { getGraph } from '@services/integration/spfi';
import { logger } from '@services/integration/logger';
import { MAX_TOP_EXPERTS } from '@constants/home';
import type { ISmeProfile } from '@models/ISmeProfile';

const DEFAULT_CAPABILITY = 'All Capabilities';

/**
 * FR-HOM-9: capability has no real source yet (KhSmeDirectory.KhSmeCapability
 * is curation-only, Δ5/S8 scope) — every Graph-sourced profile is bucketed
 * into a single "All Capabilities" group rather than inventing a fake
 * per-jobTitle taxonomy. TopExperts renders one tab until a real capability
 * source (KhSmeDirectory curation or a Graph extension attribute) lands.
 */
function toSmeProfile(user: User): ISmeProfile {
  return {
    id: user.id ?? '',
    displayName: user.displayName ?? '',
    jobTitle: user.jobTitle ?? undefined,
    department: user.department ?? undefined,
    mail: user.mail ?? undefined,
    capability: DEFAULT_CAPABILITY,
  };
}

/**
 * FR-HOM-9 / Δ5 (M365 profile sync, early/minimal form): fetches a small set
 * of real tenant directory users via Graph. Full sync + KhSmeDirectory
 * curation (capability grouping, market/DRBU tagging) is S8 scope.
 */
export async function getTopExperts(): Promise<ISmeProfile[]> {
  try {
    const graph = getGraph();
    const users = await graph.users
      .select('id', 'displayName', 'jobTitle', 'department', 'mail')
      .top(MAX_TOP_EXPERTS)<User[]>();

    return users.filter((user) => user.mail).map(toSmeProfile);
  } catch (err) {
    logger.error('SmeService', 'Failed to load top experts from Graph — returning empty list', err);
    return [];
  }
}

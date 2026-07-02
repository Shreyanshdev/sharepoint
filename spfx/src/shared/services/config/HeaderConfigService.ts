import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import { getSp } from '@services/integration/spfi';
import { logger } from '@services/integration/logger';
import { LIST_NAMES } from '@constants/lists';
import { DEFAULT_CHROME_CONFIG } from '@constants/navigation';
import type { IChromeConfig } from '@models/IChromeConfig';

interface IConfigListItem {
  Id: number;
  IsActive: boolean;
  ConfigJson: string;
}

/**
 * Reads the active KhChromeConfig row (IsActive=true) and parses ConfigJson
 * into IChromeConfig. Falls back to DEFAULT_CHROME_CONFIG (bundled fallback,
 * FR-CHR-8) on any read/parse failure so a bad/missing config never blanks
 * the header — this is the pattern services/config/* CmsService bases on
 * (generalized in S10; Chrome is the first real consumer).
 */
export async function getChromeConfig(): Promise<IChromeConfig> {
  try {
    const sp = getSp();
    const items = await sp.web.lists
      .getByTitle(LIST_NAMES.chromeConfig)
      .items.filter('IsActive eq 1')
      .top(1)<IConfigListItem[]>();

    if (!items.length) {
      return DEFAULT_CHROME_CONFIG;
    }

    const parsed = JSON.parse(items[0].ConfigJson) as Partial<IChromeConfig>;
    return { ...DEFAULT_CHROME_CONFIG, ...parsed };
  } catch (err) {
    logger.error('HeaderConfigService', 'Failed to load KhChromeConfig — using bundled default', err);
    return DEFAULT_CHROME_CONFIG;
  }
}

/**
 * Persists a full IChromeConfig back to the active KhChromeConfig row (creates
 * one if none is active yet — e.g. first save after 08-cms-config-seed.ps1
 * hasn't run). Server-side permissions (06-cms-config-permissions.ps1) are the
 * real enforcement — this call simply fails for non-Owners, this is UX-only.
 */
export async function saveChromeConfig(config: IChromeConfig): Promise<void> {
  const sp = getSp();
  const list = sp.web.lists.getByTitle(LIST_NAMES.chromeConfig);
  const configJson = JSON.stringify(config);

  const items = await list.items.filter('IsActive eq 1').top(1)<IConfigListItem[]>();

  if (items.length) {
    await list.items.getById(items[0].Id).update({ ConfigJson: configJson });
  } else {
    await list.items.add({ Title: 'Default', IsActive: true, ConfigJson: configJson });
  }
}

import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import { getSp } from '@services/integration/spfi';
import { logger } from '@services/integration/logger';
import { LIST_NAMES } from '@constants/lists';
import { DEFAULT_HOME_CONFIG } from '@constants/home';
import type { IHomeConfig } from '@models/IHomeConfig';

interface IConfigListItem {
  Id: number;
  IsActive: boolean;
  ConfigJson: string;
}

/** Avoid "Welcome to" + "Welcome to the Knowledge Hub" when CMS stores the full headline in heroTitle. */
function normalizeHomeConfig(config: IHomeConfig): IHomeConfig {
  const highlight = config.heroHighlightText.trim();
  let title = config.heroTitle.trim();

  if (highlight && title.toLowerCase().startsWith(highlight.toLowerCase())) {
    title = title.slice(highlight.length).trim();
  }

  return title === config.heroTitle ? config : { ...config, heroTitle: title };
}

/**
 * Reads the active KhHomeConfig row (IsActive=true) and parses ConfigJson into
 * IHomeConfig. Falls back to DEFAULT_HOME_CONFIG on any read/parse failure so a
 * bad/missing config never blanks the Home page — mirrors HeaderConfigService's
 * pattern (Chrome's KhChromeConfig), generalized for Home's own config list.
 */
export async function getHomeConfig(): Promise<IHomeConfig> {
  try {
    const sp = getSp();
    const items = await sp.web.lists
      .getByTitle(LIST_NAMES.homeConfig)
      .items.filter('IsActive eq 1')
      .top(1)<IConfigListItem[]>();

    if (!items.length) {
      return DEFAULT_HOME_CONFIG;
    }

    const parsed = JSON.parse(items[0].ConfigJson) as Partial<IHomeConfig>;
    return normalizeHomeConfig({ ...DEFAULT_HOME_CONFIG, ...parsed });
  } catch (err) {
    logger.error('HomeConfigService', 'Failed to load KhHomeConfig — using bundled default', err);
    return DEFAULT_HOME_CONFIG;
  }
}

/**
 * Persists a full IHomeConfig back to the active KhHomeConfig row (creates one
 * if none is active yet). Server-side permissions are the real enforcement —
 * this call simply fails for non-Owners, this is UX-only (home.editSections).
 */
export async function saveHomeConfig(config: IHomeConfig): Promise<void> {
  const sp = getSp();
  const list = sp.web.lists.getByTitle(LIST_NAMES.homeConfig);
  const configJson = JSON.stringify(config);

  const items = await list.items.filter('IsActive eq 1').top(1)<IConfigListItem[]>();

  if (items.length) {
    await list.items.getById(items[0].Id).update({ ConfigJson: configJson });
  } else {
    await list.items.add({ Title: 'Default', IsActive: true, ConfigJson: configJson });
  }
}

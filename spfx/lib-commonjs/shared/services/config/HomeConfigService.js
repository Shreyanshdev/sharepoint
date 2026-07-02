"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveHomeConfig = exports.getHomeConfig = void 0;
require("@pnp/sp/webs");
require("@pnp/sp/lists");
require("@pnp/sp/items");
const spfi_1 = require("@services/integration/spfi");
const logger_1 = require("@services/integration/logger");
const lists_1 = require("@constants/lists");
const home_1 = require("@constants/home");
/** Avoid "Welcome to" + "Welcome to the Knowledge Hub" when CMS stores the full headline in heroTitle. */
function normalizeHomeConfig(config) {
    const highlight = config.heroHighlightText.trim();
    let title = config.heroTitle.trim();
    if (highlight && title.toLowerCase().startsWith(highlight.toLowerCase())) {
        title = title.slice(highlight.length).trim();
    }
    return title === config.heroTitle ? config : Object.assign(Object.assign({}, config), { heroTitle: title });
}
/**
 * Reads the active KhHomeConfig row (IsActive=true) and parses ConfigJson into
 * IHomeConfig. Falls back to DEFAULT_HOME_CONFIG on any read/parse failure so a
 * bad/missing config never blanks the Home page — mirrors HeaderConfigService's
 * pattern (Chrome's KhChromeConfig), generalized for Home's own config list.
 */
async function getHomeConfig() {
    try {
        const sp = (0, spfi_1.getSp)();
        const items = await sp.web.lists
            .getByTitle(lists_1.LIST_NAMES.homeConfig)
            .items.filter('IsActive eq 1')
            .top(1)();
        if (!items.length) {
            return home_1.DEFAULT_HOME_CONFIG;
        }
        const parsed = JSON.parse(items[0].ConfigJson);
        return normalizeHomeConfig(Object.assign(Object.assign({}, home_1.DEFAULT_HOME_CONFIG), parsed));
    }
    catch (err) {
        logger_1.logger.error('HomeConfigService', 'Failed to load KhHomeConfig — using bundled default', err);
        return home_1.DEFAULT_HOME_CONFIG;
    }
}
exports.getHomeConfig = getHomeConfig;
/**
 * Persists a full IHomeConfig back to the active KhHomeConfig row (creates one
 * if none is active yet). Server-side permissions are the real enforcement —
 * this call simply fails for non-Owners, this is UX-only (home.editSections).
 */
async function saveHomeConfig(config) {
    const sp = (0, spfi_1.getSp)();
    const list = sp.web.lists.getByTitle(lists_1.LIST_NAMES.homeConfig);
    const configJson = JSON.stringify(config);
    const items = await list.items.filter('IsActive eq 1').top(1)();
    if (items.length) {
        await list.items.getById(items[0].Id).update({ ConfigJson: configJson });
    }
    else {
        await list.items.add({ Title: 'Default', IsActive: true, ConfigJson: configJson });
    }
}
exports.saveHomeConfig = saveHomeConfig;
//# sourceMappingURL=HomeConfigService.js.map
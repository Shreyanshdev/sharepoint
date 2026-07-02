"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveChromeConfig = exports.getChromeConfig = void 0;
require("@pnp/sp/webs");
require("@pnp/sp/lists");
require("@pnp/sp/items");
const spfi_1 = require("@services/integration/spfi");
const logger_1 = require("@services/integration/logger");
const lists_1 = require("@constants/lists");
const navigation_1 = require("@constants/navigation");
/**
 * Reads the active KhChromeConfig row (IsActive=true) and parses ConfigJson
 * into IChromeConfig. Falls back to DEFAULT_CHROME_CONFIG (bundled fallback,
 * FR-CHR-8) on any read/parse failure so a bad/missing config never blanks
 * the header — this is the pattern services/config/* CmsService bases on
 * (generalized in S10; Chrome is the first real consumer).
 */
async function getChromeConfig() {
    try {
        const sp = (0, spfi_1.getSp)();
        const items = await sp.web.lists
            .getByTitle(lists_1.LIST_NAMES.chromeConfig)
            .items.filter('IsActive eq 1')
            .top(1)();
        if (!items.length) {
            return navigation_1.DEFAULT_CHROME_CONFIG;
        }
        const parsed = JSON.parse(items[0].ConfigJson);
        return Object.assign(Object.assign({}, navigation_1.DEFAULT_CHROME_CONFIG), parsed);
    }
    catch (err) {
        logger_1.logger.error('HeaderConfigService', 'Failed to load KhChromeConfig — using bundled default', err);
        return navigation_1.DEFAULT_CHROME_CONFIG;
    }
}
exports.getChromeConfig = getChromeConfig;
/**
 * Persists a full IChromeConfig back to the active KhChromeConfig row (creates
 * one if none is active yet — e.g. first save after 08-cms-config-seed.ps1
 * hasn't run). Server-side permissions (06-cms-config-permissions.ps1) are the
 * real enforcement — this call simply fails for non-Owners, this is UX-only.
 */
async function saveChromeConfig(config) {
    const sp = (0, spfi_1.getSp)();
    const list = sp.web.lists.getByTitle(lists_1.LIST_NAMES.chromeConfig);
    const configJson = JSON.stringify(config);
    const items = await list.items.filter('IsActive eq 1').top(1)();
    if (items.length) {
        await list.items.getById(items[0].Id).update({ ConfigJson: configJson });
    }
    else {
        await list.items.add({ Title: 'Default', IsActive: true, ConfigJson: configJson });
    }
}
exports.saveChromeConfig = saveChromeConfig;
//# sourceMappingURL=HeaderConfigService.js.map
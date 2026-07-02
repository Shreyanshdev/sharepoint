"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTopExperts = void 0;
require("@pnp/graph/users");
const spfi_1 = require("@services/integration/spfi");
const logger_1 = require("@services/integration/logger");
const home_1 = require("@constants/home");
const DEFAULT_CAPABILITY = 'All Capabilities';
/**
 * FR-HOM-9: capability has no real source yet (KhSmeDirectory.KhSmeCapability
 * is curation-only, Δ5/S8 scope) — every Graph-sourced profile is bucketed
 * into a single "All Capabilities" group rather than inventing a fake
 * per-jobTitle taxonomy. TopExperts renders one tab until a real capability
 * source (KhSmeDirectory curation or a Graph extension attribute) lands.
 */
function toSmeProfile(user) {
    var _a, _b, _c, _d, _e;
    return {
        id: (_a = user.id) !== null && _a !== void 0 ? _a : '',
        displayName: (_b = user.displayName) !== null && _b !== void 0 ? _b : '',
        jobTitle: (_c = user.jobTitle) !== null && _c !== void 0 ? _c : undefined,
        department: (_d = user.department) !== null && _d !== void 0 ? _d : undefined,
        mail: (_e = user.mail) !== null && _e !== void 0 ? _e : undefined,
        capability: DEFAULT_CAPABILITY,
    };
}
/**
 * FR-HOM-9 / Δ5 (M365 profile sync, early/minimal form): fetches a small set
 * of real tenant directory users via Graph. Full sync + KhSmeDirectory
 * curation (capability grouping, market/DRBU tagging) is S8 scope.
 */
async function getTopExperts() {
    try {
        const graph = (0, spfi_1.getGraph)();
        const users = await graph.users
            .select('id', 'displayName', 'jobTitle', 'department', 'mail')
            .top(home_1.MAX_TOP_EXPERTS)();
        return users.filter((user) => user.mail).map(toSmeProfile);
    }
    catch (err) {
        logger_1.logger.error('SmeService', 'Failed to load top experts from Graph — returning empty list', err);
        return [];
    }
}
exports.getTopExperts = getTopExperts;
//# sourceMappingURL=SmeService.js.map
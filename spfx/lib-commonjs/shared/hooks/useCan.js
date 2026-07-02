"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useCan = void 0;
const useRole_1 = require("@hooks/useRole");
const permissions_1 = require("@services/security/permissions");
/**
 * Resolves whether the current user's role grants a capability (doc 07 §2/§3).
 * Always gate on a capability, never a role string, so the role->capability
 * mapping stays centralized in services/security/permissions.ts.
 */
function useCan(capability) {
    const { role, loading } = (0, useRole_1.useRole)();
    return {
        can: role ? (0, permissions_1.canRole)(role, capability) : false,
        loading,
    };
}
exports.useCan = useCan;
//# sourceMappingURL=useCan.js.map
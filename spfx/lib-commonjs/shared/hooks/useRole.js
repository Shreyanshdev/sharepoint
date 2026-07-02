"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useRole = void 0;
const AppContext_1 = require("@context/AppContext");
/**
 * Reads the current user's role from AppContext (resolved once via
 * services/security/permissions.ts, cached for the session).
 */
function useRole() {
    const { role, roleLoading } = (0, AppContext_1.useAppContext)();
    return {
        role,
        isOwner: role === 'owner',
        isMember: role === 'member',
        isVisitor: role === 'visitor',
        loading: roleLoading,
    };
}
exports.useRole = useRole;
//# sourceMappingURL=useRole.js.map
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PermissionGate = void 0;
const React = __importStar(require("react"));
const useRole_1 = require("@hooks/useRole");
const permissions_1 = require("@services/security/permissions");
const ROLE_RANK = { visitor: 0, member: 1, owner: 2 };
/**
 * Gates an affordance on role or capability (doc 07 §5, component inventory
 * "PermissionGate"). This is UX-only — the server (native SharePoint
 * permissions) is always the real enforcement point (NFR-SEC-2).
 */
const PermissionGate = ({ role, can, mode = 'hide', children }) => {
    const { role: currentRole, loading } = (0, useRole_1.useRole)();
    if (loading || !currentRole)
        return null;
    let allowed;
    if (can) {
        allowed = (0, permissions_1.canRole)(currentRole, can);
    }
    else if (role) {
        allowed = ROLE_RANK[currentRole] >= ROLE_RANK[role];
    }
    else {
        allowed = true;
    }
    if (allowed)
        return React.createElement(React.Fragment, null, children);
    if (mode === 'disable') {
        return (React.createElement("div", { "aria-disabled": "true", className: "kh-pointer-events-none kh-opacity-50" }, children));
    }
    return null;
};
exports.PermissionGate = PermissionGate;
//# sourceMappingURL=PermissionGate.js.map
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
exports.AdminModeToggle = void 0;
const React = __importStar(require("react"));
const adminMode_1 = require("@shared/cms/adminMode");
const Toggle_1 = require("@shared/components/ui/inputs/Toggle");
/** FR-AM-1/2: step 1 of two-step activation — toggling this sets isAdminMode via the bridge. */
const AdminModeToggle = () => {
    const { isAdminMode, toggleAdminMode } = (0, adminMode_1.useAdminMode)();
    return (React.createElement("label", { className: "kh-inline-flex kh-items-center kh-gap-2 kh-text-xs kh-text-white" },
        React.createElement(Toggle_1.Toggle, { checked: isAdminMode, onChange: toggleAdminMode, label: "Admin Mode" }),
        "Admin Mode"));
};
exports.AdminModeToggle = AdminModeToggle;
exports.default = exports.AdminModeToggle;
//# sourceMappingURL=AdminModeToggle.js.map
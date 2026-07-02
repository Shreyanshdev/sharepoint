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
exports.useAdminMode = void 0;
const React = __importStar(require("react"));
const adminModeBridge_1 = require("./adminModeBridge");
/** Reads/writes Admin Mode (FR-AM-1/2/3) — see adminModeBridge.ts for the cross-tree mechanism. */
function useAdminMode() {
    const [isAdminMode, setIsAdminMode] = React.useState(() => (0, adminModeBridge_1.getAdminMode)());
    React.useEffect(() => (0, adminModeBridge_1.subscribeAdminMode)(setIsAdminMode), []);
    const toggleAdminMode = React.useCallback(() => {
        (0, adminModeBridge_1.setAdminMode)(!(0, adminModeBridge_1.getAdminMode)());
    }, []);
    return { isAdminMode, toggleAdminMode, setAdminMode: adminModeBridge_1.setAdminMode };
}
exports.useAdminMode = useAdminMode;
//# sourceMappingURL=useAdminMode.js.map
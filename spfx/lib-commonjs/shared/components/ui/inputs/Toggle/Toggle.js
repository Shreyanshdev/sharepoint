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
exports.Toggle = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
exports.Toggle = React.forwardRef(({ checked, onChange, label, disabled, className }, ref) => (React.createElement("button", { ref: ref, type: "button", role: "switch", "aria-checked": checked, "aria-label": label, disabled: disabled, onClick: () => onChange(!checked), className: (0, cn_1.cn)('kh-relative kh-inline-flex kh-h-6 kh-w-11 kh-items-center kh-rounded-pill kh-transition-colors', 'kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600', 'disabled:kh-cursor-not-allowed disabled:kh-opacity-60', checked ? 'kh-bg-navy-900' : 'kh-bg-border-300', className) },
    React.createElement("span", { "aria-hidden": "true", className: (0, cn_1.cn)('kh-inline-block kh-h-4 kh-w-4 kh-transform kh-rounded-pill kh-bg-white kh-transition-transform', checked ? 'kh-translate-x-6' : 'kh-translate-x-1') }))));
exports.Toggle.displayName = 'Toggle';
exports.default = exports.Toggle;
//# sourceMappingURL=Toggle.js.map
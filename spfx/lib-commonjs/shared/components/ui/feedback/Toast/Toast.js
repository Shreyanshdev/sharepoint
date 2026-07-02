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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Toast = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const VARIANT_CLASSES = {
    success: 'kh-border-green-500 kh-text-green-500',
    error: 'kh-border-magenta-500 kh-text-magenta-500',
};
const VARIANT_ICON = {
    success: '✓',
    error: '✕',
};
exports.Toast = React.forwardRef((_a, ref) => {
    var { variant, title, description, className } = _a, rest = __rest(_a, ["variant", "title", "description", "className"]);
    return (React.createElement("div", Object.assign({ ref: ref, role: "status", "aria-live": variant === 'error' ? 'assertive' : 'polite', className: (0, cn_1.cn)('kh-flex kh-w-80 kh-items-start kh-gap-3 kh-rounded-lg kh-border-l-4 kh-bg-white kh-p-4 kh-shadow-elevated', VARIANT_CLASSES[variant], className) }, rest),
        React.createElement("span", { "aria-hidden": "true", className: "kh-text-base kh-font-semibold" }, VARIANT_ICON[variant]),
        React.createElement("div", { className: "kh-flex kh-flex-col kh-gap-0.5" },
            React.createElement("span", { className: "kh-text-sm kh-font-medium kh-text-ink-900" }, title),
            description ? React.createElement("span", { className: "kh-text-xs kh-text-ink-500" }, description) : null)));
});
exports.Toast.displayName = 'Toast';
exports.default = exports.Toast;
//# sourceMappingURL=Toast.js.map
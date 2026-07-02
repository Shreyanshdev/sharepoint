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
exports.Button = void 0;
const React = __importStar(require("react"));
const cn_1 = require("../../../../utils/cn");
const VARIANT_CLASSES = {
    primary: 'kh-bg-navy-900 kh-text-white hover:kh-bg-blue-700 disabled:kh-bg-slate-400',
    outline: 'kh-border kh-border-border-300 kh-text-navy-900 kh-bg-white hover:kh-bg-surface-50',
    ghost: 'kh-text-navy-900 hover:kh-bg-surface-50',
    danger: 'kh-bg-magenta-500 kh-text-white hover:kh-bg-orange-600',
};
const SIZE_CLASSES = {
    default: 'kh-h-10 kh-px-4 kh-text-sm',
    small: 'kh-h-8 kh-px-3 kh-text-xs',
    icon: 'kh-h-10 kh-w-10 kh-p-0',
};
exports.Button = React.forwardRef((_a, ref) => {
    var { variant = 'primary', size = 'default', className, type = 'button', children } = _a, rest = __rest(_a, ["variant", "size", "className", "type", "children"]);
    return (React.createElement("button", Object.assign({ ref: ref, type: type, className: (0, cn_1.cn)('kh-inline-flex kh-items-center kh-justify-center kh-gap-2 kh-rounded-pill kh-font-medium', 'kh-transition-colors kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600', 'disabled:kh-cursor-not-allowed disabled:kh-opacity-60', VARIANT_CLASSES[variant], SIZE_CLASSES[size], className) }, rest), children));
});
exports.Button.displayName = 'Button';
exports.default = exports.Button;
//# sourceMappingURL=Button.js.map
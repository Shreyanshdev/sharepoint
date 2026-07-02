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
exports.Tag = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const VARIANT_CLASSES = {
    category: 'kh-bg-blue-700 kh-text-white',
    'doc-type': 'kh-bg-surface-50 kh-text-ink-700 kh-border kh-border-border-300',
    tag: 'kh-bg-surface-25 kh-text-ink-500 kh-border kh-border-border-200',
};
exports.Tag = React.forwardRef((_a, ref) => {
    var { variant = 'tag', className, children } = _a, rest = __rest(_a, ["variant", "className", "children"]);
    return (React.createElement("span", Object.assign({ ref: ref, className: (0, cn_1.cn)('kh-inline-flex kh-items-center kh-rounded-pill kh-px-3 kh-py-1 kh-text-xs kh-font-medium', VARIANT_CLASSES[variant], className) }, rest), children));
});
exports.Tag.displayName = 'Tag';
exports.default = exports.Tag;
//# sourceMappingURL=Tag.js.map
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
exports.Skeleton = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const block = (key, className) => (React.createElement("div", { key: key, className: (0, cn_1.cn)('kh-animate-pulse kh-rounded-md kh-bg-surface-50', className) }));
function renderVariant(variant, count) {
    if (variant === 'list') {
        return (React.createElement("div", { className: "kh-flex kh-flex-col kh-gap-3" }, Array.from({ length: count }, (_, index) => block(index, 'kh-h-12 kh-w-full'))));
    }
    if (variant === 'grid') {
        return (React.createElement("div", { className: "kh-grid kh-grid-cols-3 kh-gap-4" }, Array.from({ length: count }, (_, index) => block(index, 'kh-aspect-square kh-w-full'))));
    }
    return (React.createElement("div", { className: "kh-flex kh-flex-col kh-gap-3 kh-rounded-lg kh-border kh-border-border-200 kh-p-4" },
        block('media', 'kh-h-32 kh-w-full'),
        block('title', 'kh-h-4 kh-w-3/4'),
        block('subtitle', 'kh-h-4 kh-w-1/2')));
}
exports.Skeleton = React.forwardRef((_a, ref) => {
    var { variant = 'card', count = 3, className } = _a, rest = __rest(_a, ["variant", "count", "className"]);
    return (React.createElement("div", Object.assign({ ref: ref, "aria-hidden": "true", className: (0, cn_1.cn)(className) }, rest), renderVariant(variant, count)));
});
exports.Skeleton.displayName = 'Skeleton';
exports.default = exports.Skeleton;
//# sourceMappingURL=Skeleton.js.map
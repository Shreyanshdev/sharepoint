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
exports.UserBadge = exports.Avatar = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const SIZE_CLASSES = {
    sm: 'kh-h-8 kh-w-8 kh-text-xs',
    md: 'kh-h-10 kh-w-10 kh-text-sm',
    lg: 'kh-h-14 kh-w-14 kh-text-base',
};
function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
        return '';
    }
    if (parts.length === 1) {
        return parts[0].charAt(0).toUpperCase();
    }
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}
exports.Avatar = React.forwardRef((_a, ref) => {
    var { name, src, alt, size = 'md', className } = _a, rest = __rest(_a, ["name", "src", "alt", "size", "className"]);
    return (React.createElement("span", Object.assign({ ref: ref, className: (0, cn_1.cn)('kh-inline-flex kh-items-center kh-justify-center kh-overflow-hidden kh-rounded-pill kh-bg-navy-900 kh-font-medium kh-text-white', SIZE_CLASSES[size], className) }, rest), src ? (React.createElement("img", { src: src, alt: alt !== null && alt !== void 0 ? alt : name, className: "kh-h-full kh-w-full kh-object-cover" })) : (React.createElement("span", { "aria-hidden": "true" }, getInitials(name)))));
});
exports.Avatar.displayName = 'Avatar';
exports.UserBadge = React.forwardRef((_a, ref) => {
    var { name, meta, src, size = 'md', className } = _a, rest = __rest(_a, ["name", "meta", "src", "size", "className"]);
    return (React.createElement("div", Object.assign({ ref: ref, className: (0, cn_1.cn)('kh-flex kh-items-center kh-gap-3', className) }, rest),
        React.createElement(exports.Avatar, { name: name, src: src, size: size }),
        React.createElement("div", { className: "kh-flex kh-flex-col" },
            React.createElement("span", { className: "kh-text-sm kh-font-medium kh-text-navy-900" }, name),
            meta ? React.createElement("span", { className: "kh-text-xs kh-text-ink-500" }, meta) : null)));
});
exports.UserBadge.displayName = 'UserBadge';
exports.default = exports.Avatar;
//# sourceMappingURL=Avatar.js.map
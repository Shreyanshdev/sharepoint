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
exports.Spinner = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const SIZE_CLASSES = {
    small: 'kh-h-4 kh-w-4 kh-border-2',
    default: 'kh-h-6 kh-w-6 kh-border-2',
    large: 'kh-h-10 kh-w-10 kh-border-4',
};
exports.Spinner = React.forwardRef((_a, ref) => {
    var { size = 'default', label = 'Loading…', className } = _a, rest = __rest(_a, ["size", "label", "className"]);
    return (React.createElement("div", Object.assign({ ref: ref, role: "status", className: (0, cn_1.cn)('kh-inline-flex kh-items-center', className) }, rest),
        React.createElement("span", { "aria-hidden": "true", className: (0, cn_1.cn)('kh-animate-spin kh-rounded-pill kh-border-border-300 kh-border-t-navy-900', SIZE_CLASSES[size]) }),
        React.createElement("span", { className: "kh-sr-only" }, label)));
});
exports.Spinner.displayName = 'Spinner';
exports.default = exports.Spinner;
//# sourceMappingURL=Spinner.js.map
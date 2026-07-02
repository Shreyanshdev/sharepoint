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
exports.Card = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const VARIANT_CLASSES = {
    base: 'kh-shadow-card',
    elevated: 'kh-shadow-elevated',
    interactive: 'kh-shadow-card kh-cursor-pointer kh-transition-shadow hover:kh-shadow-elevated',
};
exports.Card = React.forwardRef((_a, ref) => {
    var { variant = 'base', className, children } = _a, rest = __rest(_a, ["variant", "className", "children"]);
    return (React.createElement("div", Object.assign({ ref: ref, className: (0, cn_1.cn)('kh-rounded-lg kh-border kh-border-border-200 kh-bg-white kh-p-4', VARIANT_CLASSES[variant], className) }, rest), children));
});
exports.Card.displayName = 'Card';
exports.default = exports.Card;
//# sourceMappingURL=Card.js.map
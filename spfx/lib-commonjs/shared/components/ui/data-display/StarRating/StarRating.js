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
exports.StarRating = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const StarRating = ({ value, max = 5, onChange, className }) => {
    const interactive = Boolean(onChange);
    const stars = Array.from({ length: max }, (_, index) => index + 1);
    if (!interactive) {
        return (React.createElement("div", { className: (0, cn_1.cn)('kh-inline-flex kh-items-center kh-gap-1', className), "aria-label": `Rated ${value.toFixed(1)} out of ${max}` },
            React.createElement("span", { className: "kh-text-sm kh-font-medium kh-text-navy-900" }, value.toFixed(1)),
            React.createElement("span", { "aria-hidden": "true", className: "kh-flex kh-gap-0.5 kh-text-gold-500" }, stars.map((star) => (React.createElement("span", { key: star }, star <= Math.round(value) ? '★' : '☆'))))));
    }
    return (React.createElement("div", { role: "radiogroup", "aria-label": "Rating", className: (0, cn_1.cn)('kh-inline-flex kh-gap-0.5', className) }, stars.map((star) => (React.createElement("button", { key: star, type: "button", role: "radio", "aria-checked": star === Math.round(value), "aria-label": `${star} star${star > 1 ? 's' : ''}`, onClick: () => onChange === null || onChange === void 0 ? void 0 : onChange(star), className: (0, cn_1.cn)('kh-text-lg kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600', star <= Math.round(value) ? 'kh-text-gold-500' : 'kh-text-border-300') }, "\u2605")))));
};
exports.StarRating = StarRating;
exports.default = exports.StarRating;
//# sourceMappingURL=StarRating.js.map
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
exports.Pagination = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const Pagination = ({ current, total, onChange, variant = 'numbered', className, }) => {
    const pages = Array.from({ length: total }, (_, index) => index + 1);
    return (React.createElement("nav", { "aria-label": "Pagination", className: (0, cn_1.cn)('kh-flex kh-items-center kh-gap-2', className) },
        React.createElement("button", { type: "button", "aria-label": "Previous page", disabled: current <= 1, onClick: () => onChange(current - 1), className: "kh-inline-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-md kh-text-navy-900 disabled:kh-cursor-not-allowed disabled:kh-opacity-40 hover:kh-bg-surface-50" }, "\u2039"),
        variant === 'numbered'
            ? pages.map((page) => (React.createElement("button", { key: page, type: "button", "aria-label": `Page ${page}`, "aria-current": page === current ? 'page' : undefined, onClick: () => onChange(page), className: (0, cn_1.cn)('kh-inline-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-md kh-text-sm', page === current
                    ? 'kh-bg-navy-900 kh-text-white'
                    : 'kh-text-ink-700 hover:kh-bg-surface-50') }, page)))
            : pages.map((page) => (React.createElement("button", { key: page, type: "button", "aria-label": `Page ${page}`, "aria-current": page === current ? 'page' : undefined, onClick: () => onChange(page), className: (0, cn_1.cn)('kh-h-2 kh-w-2 kh-rounded-pill', page === current ? 'kh-bg-navy-900' : 'kh-bg-border-300') }))),
        React.createElement("button", { type: "button", "aria-label": "Next page", disabled: current >= total, onClick: () => onChange(current + 1), className: "kh-inline-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-md kh-text-navy-900 disabled:kh-cursor-not-allowed disabled:kh-opacity-40 hover:kh-bg-surface-50" }, "\u203A")));
};
exports.Pagination = Pagination;
exports.default = exports.Pagination;
//# sourceMappingURL=Pagination.js.map
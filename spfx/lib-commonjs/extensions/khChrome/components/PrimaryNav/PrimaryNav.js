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
exports.PrimaryNav = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
/**
 * Desktop nav row (FR-CHR-1/7/9). Active item = white underline on the navy banner
 * (Figma `Header.svg` / CDL line 39). Hidden below md — MobileNavDrawer for ≤768 px.
 */
const PrimaryNav = ({ navItems, showEdit, onEditClick, className }) => (React.createElement("nav", { "aria-label": "Primary", className: (0, cn_1.cn)('kh-hidden kh-items-center kh-gap-6 md:kh-flex', className) },
    navItems.map((item) => (React.createElement("a", { key: item.id, href: item.url, "aria-current": item.isActive ? 'page' : undefined, className: (0, cn_1.cn)('kh-border-b-2 kh-pb-0.5 kh-text-xs kh-font-semibold kh-uppercase kh-tracking-wide kh-text-white kh-transition-colors hover:kh-text-cyan-400', item.isActive ? 'kh-border-white' : 'kh-border-transparent') }, item.label))),
    showEdit && (React.createElement("button", { type: "button", onClick: onEditClick, className: "kh-border-b-2 kh-border-transparent kh-pb-0.5 kh-text-xs kh-font-medium kh-normal-case kh-text-white kh-underline kh-underline-offset-4 hover:kh-text-cyan-400" }, "Edit"))));
exports.PrimaryNav = PrimaryNav;
exports.default = exports.PrimaryNav;
//# sourceMappingURL=PrimaryNav.js.map
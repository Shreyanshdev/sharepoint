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
exports.HeaderBanner = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const BatLogo_1 = require("@shared/icons/BatLogo");
const headerBackground_1 = require("@shared/assets/headerBackground");
const PrimaryNav_1 = require("../PrimaryNav");
const Utilities_1 = require("../Utilities");
/** Figma header banner — 140 px (`Homepage/Header.svg`, CDL y=0–140). */
const HEADER_GRADIENT = 'linear-gradient(90deg, #161B3B 40.6%, rgba(14, 43, 99, 0) 63.25%)';
/**
 * FR-CHR-1/8: navy banner — logo centered, background image + gradient overlay,
 * nav + utilities pinned to the bottom edge. Logo/background are CMS-overridable.
 * Fallback background is a webpack-bundled JPG (not a data: URI) so it loads on
 * SharePoint tenants that block inline data URLs under CSP img-src.
 */
const HeaderBanner = ({ siteTitle, logoUrl, headerBackgroundUrl, navItems, showEdit, onEditClick, webAbsoluteUrl, onHamburgerClick, }) => {
    const bgUrl = (headerBackgroundUrl === null || headerBackgroundUrl === void 0 ? void 0 : headerBackgroundUrl.trim()) || headerBackground_1.HEADER_BACKGROUND_URL;
    return (React.createElement("header", { className: (0, cn_1.cn)('kh-relative kh-flex kh-min-h-[140px] kh-flex-col kh-bg-navy-900'), style: {
            backgroundImage: `${HEADER_GRADIENT}, url("${bgUrl}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        } },
        React.createElement("div", { className: "kh-relative kh-z-10 kh-flex kh-flex-1 kh-items-center kh-justify-center kh-px-10 kh-pt-4" }, logoUrl ? (React.createElement("img", { src: logoUrl, alt: siteTitle, className: "kh-h-10 kh-w-auto" })) : (React.createElement(BatLogo_1.BatLogo, { className: "kh-h-10 kh-w-auto kh-text-white" }))),
        React.createElement("div", { className: "kh-relative kh-z-10 kh-flex kh-items-end kh-justify-between kh-gap-4 kh-px-10 kh-pb-3" },
            React.createElement("button", { type: "button", onClick: onHamburgerClick, "aria-label": "Open navigation menu", className: "kh-inline-flex kh-h-8 kh-w-8 kh-shrink-0 kh-items-center kh-justify-center kh-text-white md:kh-hidden" },
                React.createElement("svg", { viewBox: "0 0 24 24", width: "22", height: "22", fill: "none", stroke: "currentColor", strokeWidth: "2", "aria-hidden": "true" },
                    React.createElement("path", { d: "M4 6h16M4 12h16M4 18h16", strokeLinecap: "round" }))),
            React.createElement(PrimaryNav_1.PrimaryNav, { navItems: navItems, showEdit: showEdit, onEditClick: onEditClick, className: "kh-flex-1 md:kh-justify-start" }),
            React.createElement(Utilities_1.Utilities, { webAbsoluteUrl: webAbsoluteUrl }))));
};
exports.HeaderBanner = HeaderBanner;
exports.default = exports.HeaderBanner;
//# sourceMappingURL=HeaderBanner.js.map
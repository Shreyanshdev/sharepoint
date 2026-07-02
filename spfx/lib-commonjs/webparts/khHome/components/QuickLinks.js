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
exports.QuickLinks = void 0;
const React = __importStar(require("react"));
const formatCount_1 = require("@utils/formatCount");
const resolveNavUrl_1 = require("@utils/resolveNavUrl");
const homeAssets_1 = require("@shared/assets/home/homeAssets");
/** Fallback gradients when no SVG tile is bundled. */
const GRADIENT_CLASSES = {
    purple: 'kh-bg-gradient-to-br kh-from-purple-700 kh-via-purple-700 kh-to-purple-500',
    blue: 'kh-bg-gradient-to-br kh-from-blue-700 kh-via-blue-700 kh-to-cyan-400',
    magenta: 'kh-bg-gradient-to-br kh-from-magenta-500 kh-via-magenta-500 kh-to-purple-500',
    orange: 'kh-bg-gradient-to-br kh-from-orange-600 kh-via-orange-600 kh-to-orange-500',
};
const ExternalLinkIcon = () => (React.createElement("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "20", height: "20", fill: "none", stroke: "currentColor", strokeWidth: "2", className: "kh-opacity-90" },
    React.createElement("path", { d: "M7 17 17 7M7 7h10v10", strokeLinecap: "round", strokeLinejoin: "round" })));
function tileBackground(link) {
    var _a;
    const url = ((_a = link.imageUrl) === null || _a === void 0 ? void 0 : _a.trim()) || homeAssets_1.QUICK_LINK_TILE_URLS[link.color];
    if (!url)
        return undefined;
    return {
        backgroundImage: `url("${url}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    };
}
/** FR-HOM-3 — 2×2 grid (Figma Homepage/QuickLinks.svg — 218×154 tiles). */
const QuickLinks = ({ quickLinks, webAbsoluteUrl }) => (React.createElement("section", { className: "kh-flex kh-flex-col kh-gap-5" },
    React.createElement("h2", { className: "kh-text-[22px] kh-font-semibold kh-text-navy-900" }, "Quick Links"),
    React.createElement("div", { className: "kh-grid kh-grid-cols-2 kh-gap-[14px]" }, quickLinks.slice(0, 4).map((link) => {
        const bgStyle = tileBackground(link);
        const hasSvgTile = Boolean(bgStyle);
        return (React.createElement("a", { key: link.id, href: (0, resolveNavUrl_1.resolveNavUrl)(link.url, webAbsoluteUrl), style: bgStyle, className: `kh-group kh-relative kh-flex kh-h-[154px] kh-min-h-[154px] kh-flex-col kh-justify-between kh-overflow-hidden kh-rounded-xl kh-p-4 kh-text-white kh-shadow-card kh-transition-shadow hover:kh-shadow-elevated ${hasSvgTile ? '' : GRADIENT_CLASSES[link.color]}` },
            React.createElement("span", { className: "kh-relative kh-z-10 kh-text-lg kh-font-semibold kh-leading-snug" }, link.label),
            React.createElement("span", { className: "kh-relative kh-z-10 kh-flex kh-items-end kh-justify-between" },
                React.createElement("span", { className: "kh-text-sm kh-font-medium" },
                    (0, formatCount_1.formatCount)(link.fileCount),
                    " files"),
                React.createElement(ExternalLinkIcon, null))));
    }))));
exports.QuickLinks = QuickLinks;
exports.default = exports.QuickLinks;
//# sourceMappingURL=QuickLinks.js.map
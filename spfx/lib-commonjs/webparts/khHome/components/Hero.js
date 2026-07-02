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
exports.Hero = exports.getHeroBackgroundStyle = void 0;
const React = __importStar(require("react"));
const homeAssets_1 = require("@shared/assets/home/homeAssets");
/** Figma CDL exact signature dimensions (mask5_1858_69378). */
const SIGNATURE_WIDTH_PX = 114.37;
const SIGNATURE_HEIGHT_PX = 46.73;
/** Left-side tint so hero copy stays readable over the SVG map texture. */
const HERO_GRADIENT = 'linear-gradient(90deg, rgba(22, 27, 59, 0.92) 0%, rgba(22, 27, 59, 0.55) 45%, rgba(14, 43, 99, 0.15) 72%, transparent 100%)';
function getHeroBackgroundStyle(config) {
    var _a;
    const bgUrl = ((_a = config.heroBackgroundUrl) === null || _a === void 0 ? void 0 : _a.trim()) || homeAssets_1.HERO_BACKGROUND_URL;
    if (!bgUrl) {
        return { backgroundColor: '#0E2B63' };
    }
    return {
        backgroundImage: `${HERO_GRADIENT}, url("${bgUrl}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
    };
}
exports.getHeroBackgroundStyle = getHeroBackgroundStyle;
/**
 * FR-HOM-1 — Figma hero executive row: 64px portrait, role + name, 114×47 signature.
 */
const Hero = ({ config }) => {
    var _a, _b;
    const paragraphs = config.heroDescription.split(/\n\n+/).filter(Boolean);
    const photoUrl = ((_a = config.execSignaturePhotoUrl) === null || _a === void 0 ? void 0 : _a.trim()) || homeAssets_1.EXEC_PHOTO_URL;
    const signatureUrl = ((_b = config.execSignatureImageUrl) === null || _b === void 0 ? void 0 : _b.trim()) || homeAssets_1.EXEC_SIGNATURE_URL;
    const hasSignature = Boolean(config.execSignatureName) ||
        Boolean(config.execSignatureTitle) ||
        Boolean(photoUrl) ||
        Boolean(signatureUrl);
    return (React.createElement("div", { className: "kh-flex kh-h-full kh-flex-col kh-justify-center kh-gap-8 kh-py-4" },
        React.createElement("div", { className: "kh-flex kh-flex-col kh-gap-5" },
            React.createElement("h1", { className: "kh-flex kh-flex-col kh-gap-1 kh-leading-tight" },
                React.createElement("span", { className: "kh-text-[32px] kh-font-semibold kh-text-gold-500 md:kh-text-[40px]" }, config.heroHighlightText),
                React.createElement("span", { className: "kh-text-[36px] kh-font-semibold kh-text-white md:kh-text-[48px]" }, config.heroTitle)),
            React.createElement("div", { className: "kh-max-w-[560px] kh-space-y-4 kh-text-[15px] kh-leading-relaxed kh-text-white/90" }, paragraphs.map((paragraph, index) => (React.createElement("p", { key: index }, paragraph))))),
        hasSignature ? (React.createElement("div", { className: "kh-flex kh-items-center kh-gap-5 kh-pt-2" },
            React.createElement("img", { src: photoUrl, alt: "", className: "kh-h-16 kh-w-16 kh-shrink-0 kh-rounded-full kh-object-cover" }),
            React.createElement("div", { className: "kh-flex kh-min-w-0 kh-flex-1 kh-items-center kh-justify-between kh-gap-6" },
                React.createElement("div", { className: "kh-flex kh-flex-col kh-gap-0.5" },
                    config.execSignatureName ? (React.createElement("p", { className: "kh-text-sm kh-font-normal kh-leading-snug kh-text-white md:kh-text-[15px]" }, config.execSignatureName)) : null,
                    config.execSignatureTitle ? (React.createElement("p", { className: "kh-text-lg kh-font-semibold kh-leading-tight kh-text-white md:kh-text-xl" }, config.execSignatureTitle)) : null),
                signatureUrl ? (React.createElement("img", { src: signatureUrl, alt: "", className: "kh-shrink-0 kh-object-contain", style: { width: SIGNATURE_WIDTH_PX, height: SIGNATURE_HEIGHT_PX } })) : null))) : null));
};
exports.Hero = Hero;
exports.default = exports.Hero;
//# sourceMappingURL=Hero.js.map
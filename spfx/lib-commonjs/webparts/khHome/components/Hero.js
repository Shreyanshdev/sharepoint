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
exports.Hero = exports.HeroBackgroundLayers = void 0;
const React = __importStar(require("react"));
const homeAssets_1 = require("@shared/assets/home/homeAssets");
/** Figma CDL exact signature dimensions (mask5_1858_69378). */
const SIGNATURE_WIDTH_PX = 114.37;
const SIGNATURE_HEIGHT_PX = 46.73;
/** Figma mask5 fill on hero — off-white signature stroke. */
const SIGNATURE_FILL = '#EBECDC';
/** Renders Figma CDL signature: image6 alpha mask + solid fill (not raw PNG colors). */
const ExecSignature = ({ url }) => (React.createElement("span", { className: "kh-ml-1 kh-inline-block kh-shrink-0", style: {
        width: SIGNATURE_WIDTH_PX,
        height: SIGNATURE_HEIGHT_PX,
        backgroundColor: SIGNATURE_FILL,
        WebkitMaskImage: `url("${url}")`,
        maskImage: `url("${url}")`,
        WebkitMaskSize: '100% 100%',
        maskSize: '100% 100%',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
    }, "aria-hidden": true }));
/** Figma CDL hero band — base + cyan multiply overlay, then 20% map texture. */
const HERO_BASE_GRADIENT = 'linear-gradient(180deg, #004F9F 0%, #0E2B63 100%)';
const HERO_CYAN_OVERLAY = 'linear-gradient(180deg, rgba(0, 79, 159, 0.5) 0%, rgba(0, 177, 235, 0.5) 100%)';
/** Layered hero backdrop matching Figma CDL stack (gradients under map at 20% opacity). */
const HeroBackgroundLayers = ({ heroBackgroundUrl, }) => {
    const mapUrl = (heroBackgroundUrl === null || heroBackgroundUrl === void 0 ? void 0 : heroBackgroundUrl.trim()) || homeAssets_1.HERO_BACKGROUND_URL;
    if (!mapUrl) {
        return (React.createElement("div", { className: "kh-pointer-events-none kh-absolute kh-inset-0", style: { background: HERO_BASE_GRADIENT }, "aria-hidden": true }));
    }
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: "kh-pointer-events-none kh-absolute kh-inset-0", style: { background: HERO_BASE_GRADIENT }, "aria-hidden": true }),
        React.createElement("div", { className: "kh-pointer-events-none kh-absolute kh-inset-0", style: { background: HERO_CYAN_OVERLAY, mixBlendMode: 'multiply' }, "aria-hidden": true }),
        React.createElement("div", { className: "kh-pointer-events-none kh-absolute kh-inset-0 kh-overflow-hidden", "aria-hidden": true },
            React.createElement("img", { src: mapUrl, alt: "", className: "kh-h-full kh-w-full kh-object-cover kh-object-top" }))));
};
exports.HeroBackgroundLayers = HeroBackgroundLayers;
/**
 * FR-HOM-1 — Figma hero: headline stack, body copy, executive row (64px photo + name block + signature).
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
    return (React.createElement("div", { className: "kh-flex kh-h-full kh-flex-col kh-justify-center kh-gap-10 kh-py-2 lg:kh-gap-12" },
        React.createElement("div", { className: "kh-flex kh-flex-col kh-gap-6" },
            React.createElement("h1", { className: "kh-flex kh-max-w-[560px] kh-flex-col kh-gap-2 kh-leading-none" },
                React.createElement("span", { className: "kh-text-[32px] kh-font-medium kh-leading-[1.1] kh-text-gold-600" }, config.heroHighlightText),
                React.createElement("span", { className: "kh-text-[48px] kh-font-semibold kh-leading-[1.05] kh-tracking-[-0.02em] kh-text-white xl:kh-text-[64px]" }, config.heroTitle)),
            React.createElement("div", { className: "kh-max-w-[600px] kh-space-y-4 kh-text-[15px] kh-leading-[1.65] kh-text-[#D7DBE4]" }, paragraphs.map((paragraph, index) => (React.createElement("p", { key: index }, paragraph))))),
        hasSignature ? (React.createElement("div", { className: "kh-flex kh-max-w-[530px] kh-items-center kh-gap-4" },
            React.createElement("img", { src: photoUrl, alt: "", className: "kh-h-16 kh-w-16 kh-shrink-0 kh-rounded-full kh-object-cover" }),
            React.createElement("div", { className: "kh-flex kh-min-w-0 kh-flex-col kh-gap-1" },
                config.execSignatureName ? (React.createElement("p", { className: "kh-text-sm kh-font-normal kh-leading-snug kh-text-white/90" }, config.execSignatureName)) : null,
                config.execSignatureTitle ? (React.createElement("p", { className: "kh-text-2xl kh-font-semibold kh-leading-tight kh-text-white" }, config.execSignatureTitle)) : null),
            signatureUrl ? React.createElement(ExecSignature, { url: signatureUrl }) : null)) : null));
};
exports.Hero = Hero;
exports.default = exports.Hero;
//# sourceMappingURL=Hero.js.map
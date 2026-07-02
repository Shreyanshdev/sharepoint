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
exports.FeaturedVideo = void 0;
const React = __importStar(require("react"));
const react_1 = require("@fluentui/react");
const Modal_1 = require("@ui/overlays/Modal");
const EmptyState_1 = require("@ui/feedback/states/EmptyState");
const cn_1 = require("@utils/cn");
const homeAssets_1 = require("@shared/assets/home/homeAssets");
/** Figma Carousel.svg inner card (680×390). */
const CARD_WIDTH_PX = 680;
const CARD_HEIGHT_PX = 390;
/** Figma content inset inside the card mask (x=44 → 24px from card edge at x=20). */
const CONTENT_PAD_X_PX = 24;
const CONTENT_PAD_TOP_PX = 44;
const CONTENT_PAD_BOTTOM_PX = 24;
const AUTOPLAY_MS = 6000;
const TRANSITION_MS = 700;
/** Figma paint1_linear — cyan at top-left + bottom-right. */
const CARD_BORDER_GRADIENT = 'linear-gradient(135deg, #4DD3FF 0%, rgba(14, 43, 99, 0) 50%, #4DD3FF 100%)';
const CARD_SHADOW = '0 0 40px rgba(14, 43, 99, 0.25)';
const FALLBACK_BG = 'linear-gradient(104deg, #004F9F 16%, rgba(14, 43, 99, 0) 74%), linear-gradient(135deg, #161B3B 0%, #0E2B63 50%, #004F9F 100%)';
const BUNDLED_SLIDE_CONTENT = [
    { ctaLabel: 'WATCH VIDEO', ctaIcon: 'View', mode: 'video' },
    { ctaLabel: 'VIEW FILE', ctaIcon: 'View', mode: 'file', showFileActions: true },
    { ctaLabel: 'VIEW FILE', ctaIcon: 'View', mode: 'file', showFileActions: true },
];
const BUNDLED_SLIDE_COPY = [
    { title: '', meta: '' },
    { title: 'Q2 2026 Product Launch Plan - Premium Range', meta: 'Latest Release • PDF' },
    { title: 'New Product Launch Plan', meta: 'Latest Release • PPTX' },
];
const pillBtnClass = 'kh-inline-flex kh-h-10 kh-shrink-0 kh-items-center kh-justify-center kh-gap-2 kh-rounded-pill kh-bg-white/90 kh-px-5 kh-text-xs kh-font-semibold kh-uppercase kh-leading-none kh-tracking-wide kh-text-[#0E2B63] kh-transition hover:kh-bg-white';
const iconBtnClass = 'kh-inline-flex kh-h-10 kh-w-10 kh-shrink-0 kh-items-center kh-justify-center kh-rounded-pill kh-bg-white/90 kh-p-0 kh-text-[#0E2B63] kh-transition hover:kh-bg-white';
const pauseButtonClass = 'kh-inline-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-[5px] kh-bg-white/25 kh-text-white/75 kh-transition hover:kh-bg-white/35';
const arrowButtonClass = 'kh-inline-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-bg-transparent kh-text-white/75 kh-transition hover:kh-text-white disabled:kh-opacity-40';
function buildSlides(config, imageUrls) {
    return imageUrls.map((_, index) => {
        var _a, _b;
        const bundled = (_a = BUNDLED_SLIDE_CONTENT[index]) !== null && _a !== void 0 ? _a : BUNDLED_SLIDE_CONTENT[0];
        const copy = (_b = BUNDLED_SLIDE_COPY[index]) !== null && _b !== void 0 ? _b : BUNDLED_SLIDE_COPY[0];
        return {
            title: index === 0 ? config.featuredVideoTitle : copy.title || config.featuredVideoTitle,
            meta: index === 0 ? config.featuredVideoMeta : copy.meta || config.featuredVideoMeta,
            ctaLabel: bundled.ctaLabel,
            ctaIcon: bundled.ctaIcon,
            mode: bundled.mode,
            showFileActions: bundled.showFileActions,
        };
    });
}
/** Stacked background — blur out / blur in crossfade (no horizontal slide). */
const SlideBackground = ({ imageUrl, isActive }) => (React.createElement("div", { className: (0, cn_1.cn)('kh-pointer-events-none kh-absolute kh-inset-0 kh-bg-[#0E2B63] kh-bg-no-repeat', 'kh-transition-all motion-reduce:kh-transition-none', isActive ? 'kh-z-10 kh-opacity-100 kh-blur-none' : 'kh-z-0 kh-opacity-0 kh-blur-xl'), style: {
        transitionDuration: `${TRANSITION_MS}ms`,
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        backgroundImage: imageUrl ? `url("${imageUrl}")` : FALLBACK_BG,
        backgroundSize: '100% 100%',
        backgroundPosition: 'center',
    }, "aria-hidden": "true" }));
const SlideActions = ({ slide, onVideoOpen }) => (React.createElement("div", { className: "kh-flex kh-items-center kh-gap-2 kh-animate-carousel-buttons-rise motion-reduce:kh-animate-none" },
    React.createElement("button", { type: "button", onClick: slide.mode === 'video' ? onVideoOpen : undefined, className: (0, cn_1.cn)(pillBtnClass, 'kh-pointer-events-auto') },
        React.createElement(react_1.Icon, { iconName: slide.ctaIcon, className: "kh-text-base kh-leading-none", "aria-hidden": "true" }),
        slide.ctaLabel),
    slide.showFileActions ? (React.createElement(React.Fragment, null,
        React.createElement("button", { type: "button", "aria-label": "Download file", className: (0, cn_1.cn)(iconBtnClass, 'kh-pointer-events-auto') },
            React.createElement(react_1.Icon, { iconName: "Download", className: "kh-text-base kh-leading-none", "aria-hidden": "true" })),
        React.createElement("button", { type: "button", "aria-label": "Share file", className: (0, cn_1.cn)(iconBtnClass, 'kh-pointer-events-auto') },
            React.createElement(react_1.Icon, { iconName: "Share", className: "kh-text-base kh-leading-none", "aria-hidden": "true" })),
        React.createElement("button", { type: "button", "aria-label": "Pin file", className: (0, cn_1.cn)(iconBtnClass, 'kh-pointer-events-auto') },
            React.createElement(react_1.Icon, { iconName: "Pinned", className: "kh-text-base kh-leading-none", "aria-hidden": "true" })))) : null));
/**
 * FR-HOM-2 — Figma Carousel.svg: gradient border, blur crossfade backgrounds,
 * copy fade, bottom-rise CTAs, pill pagination.
 */
const FeaturedVideo = ({ config }) => {
    const imageSlides = React.useMemo(() => {
        const bundled = homeAssets_1.FEATURED_VIDEO_SLIDES.filter(Boolean);
        return bundled.length ? bundled : [''];
    }, []);
    const slides = React.useMemo(() => buildSlides(config, imageSlides), [config, imageSlides]);
    const [activeIndex, setActiveIndex] = React.useState(0);
    const [isOpen, setIsOpen] = React.useState(false);
    const [isPaused, setIsPaused] = React.useState(false);
    const slideCount = Math.max(slides.length, 1);
    const safeIndex = slideCount ? activeIndex % slideCount : 0;
    const activeSlide = slides[safeIndex];
    React.useEffect(() => {
        if (isPaused || slideCount <= 1)
            return undefined;
        const timer = window.setInterval(() => {
            setActiveIndex((i) => (i + 1) % slideCount);
        }, AUTOPLAY_MS);
        return () => window.clearInterval(timer);
    }, [isPaused, slideCount]);
    const goPrev = () => setActiveIndex((i) => (i - 1 + slideCount) % slideCount);
    const goNext = () => setActiveIndex((i) => (i + 1) % slideCount);
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: "kh-flex kh-w-full kh-flex-col kh-items-center kh-gap-4" },
            React.createElement("div", { className: "kh-w-full kh-rounded-[40px] kh-p-px", style: { background: CARD_BORDER_GRADIENT, boxShadow: CARD_SHADOW } },
                React.createElement("article", { className: "kh-relative kh-w-full kh-overflow-hidden kh-rounded-[39px] kh-bg-[#0E2B63]", style: { aspectRatio: `${CARD_WIDTH_PX} / ${CARD_HEIGHT_PX}` } },
                    slides.map((slide, index) => {
                        var _a, _b;
                        return (React.createElement(SlideBackground, { key: `${(_a = imageSlides[index]) !== null && _a !== void 0 ? _a : 'empty'}-bg-${index}`, imageUrl: (_b = imageSlides[index]) !== null && _b !== void 0 ? _b : '', isActive: index === safeIndex }));
                    }),
                    React.createElement("div", { className: "kh-pointer-events-none kh-absolute kh-inset-0 kh-z-20 kh-flex kh-flex-col kh-justify-between", style: {
                            padding: `${CONTENT_PAD_TOP_PX}px ${CONTENT_PAD_X_PX}px ${CONTENT_PAD_BOTTOM_PX}px ${CONTENT_PAD_X_PX}px`,
                        } },
                        React.createElement("div", { key: `copy-${safeIndex}`, className: "kh-max-w-[78%] kh-animate-carousel-copy-fade motion-reduce:kh-animate-none" },
                            React.createElement("h3", { className: "kh-text-[28px] kh-font-semibold kh-leading-[1.2] kh-text-white" }, activeSlide.title),
                            React.createElement("p", { className: "kh-mt-2 kh-text-sm kh-font-normal kh-leading-snug kh-text-white/80" }, activeSlide.meta)),
                        React.createElement(SlideActions, { key: `actions-${safeIndex}`, slide: activeSlide, onVideoOpen: () => setIsOpen(true) })))),
            React.createElement("div", { className: "kh-flex kh-items-center kh-gap-5", role: "group", "aria-label": "Carousel controls" },
                React.createElement("button", { type: "button", "aria-label": isPaused ? 'Play carousel' : 'Pause carousel', onClick: () => setIsPaused((p) => !p), className: pauseButtonClass },
                    React.createElement("span", { className: "kh-inline-flex kh-h-[21px] kh-w-[21px] kh-items-center kh-justify-center kh-rounded-full kh-border kh-border-white/75" },
                        React.createElement(react_1.Icon, { iconName: isPaused ? 'Play' : 'Pause', className: "kh-text-[11px] kh-leading-none", "aria-hidden": "true" }))),
                React.createElement("button", { type: "button", "aria-label": "Previous slide", onClick: goPrev, disabled: slideCount <= 1, className: arrowButtonClass },
                    React.createElement(react_1.Icon, { iconName: "ChevronLeft", className: "kh-text-[18px] kh-leading-none", "aria-hidden": "true" })),
                React.createElement("div", { className: "kh-flex kh-h-6 kh-items-center kh-gap-4 kh-rounded-pill kh-bg-white/25 kh-px-3" }, Array.from({ length: slideCount }, (_, index) => (React.createElement("button", { key: index, type: "button", "aria-label": `Go to slide ${index + 1}`, "aria-current": index === safeIndex ? 'true' : undefined, onClick: () => setActiveIndex(index), className: (0, cn_1.cn)('kh-h-2 kh-rounded-pill kh-transition-all kh-duration-300', index === safeIndex ? 'kh-w-[18px] kh-bg-white/80' : 'kh-w-2 kh-bg-white/40 hover:kh-bg-white/60') })))),
                React.createElement("button", { type: "button", "aria-label": "Next slide", onClick: goNext, disabled: slideCount <= 1, className: arrowButtonClass },
                    React.createElement(react_1.Icon, { iconName: "ChevronRight", className: "kh-text-[18px] kh-leading-none", "aria-hidden": "true" })))),
        React.createElement(Modal_1.Modal, { isOpen: isOpen, onClose: () => setIsOpen(false), title: config.featuredVideoTitle }, config.featuredVideoUrl ? (React.createElement("video", { controls: true, autoPlay: true, src: config.featuredVideoUrl, className: "kh-w-full kh-rounded-md" })) : (React.createElement(EmptyState_1.EmptyState, { title: "No video available", description: "A featured video hasn't been configured yet." })))));
};
exports.FeaturedVideo = FeaturedVideo;
exports.default = exports.FeaturedVideo;
//# sourceMappingURL=FeaturedVideo.js.map
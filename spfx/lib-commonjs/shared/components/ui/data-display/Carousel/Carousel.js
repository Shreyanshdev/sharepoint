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
exports.Carousel = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const Carousel = ({ children, autoplay = false, autoplayIntervalMs = 5000, className, 'aria-label': ariaLabel = 'Carousel', }) => {
    const slides = React.Children.toArray(children);
    const [activeIndex, setActiveIndex] = React.useState(0);
    const goTo = React.useCallback((index) => {
        setActiveIndex(((index % slides.length) + slides.length) % slides.length);
    }, [slides.length]);
    const goNext = React.useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
    const goPrev = React.useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
    React.useEffect(() => {
        if (!autoplay || slides.length <= 1) {
            return;
        }
        const id = setInterval(goNext, autoplayIntervalMs);
        return () => clearInterval(id);
    }, [autoplay, autoplayIntervalMs, goNext, slides.length]);
    return (React.createElement("div", { role: "region", "aria-roledescription": "carousel", "aria-label": ariaLabel, className: (0, cn_1.cn)('kh-relative kh-flex kh-flex-col kh-gap-3', className) },
        React.createElement("div", { className: "kh-relative kh-overflow-hidden kh-rounded-lg" },
            slides.map((slide, index) => (React.createElement("div", { key: index, role: "group", "aria-roledescription": "slide", "aria-label": `${index + 1} of ${slides.length}`, hidden: index !== activeIndex }, slide))),
            React.createElement("button", { type: "button", "aria-label": "Previous slide", onClick: goPrev, className: "kh-absolute kh-left-2 kh-top-1/2 -kh-translate-y-1/2 kh-rounded-pill kh-bg-white/80 kh-p-2 kh-text-navy-900 kh-shadow-card hover:kh-bg-white" }, "\u2039"),
            React.createElement("button", { type: "button", "aria-label": "Next slide", onClick: goNext, className: "kh-absolute kh-right-2 kh-top-1/2 -kh-translate-y-1/2 kh-rounded-pill kh-bg-white/80 kh-p-2 kh-text-navy-900 kh-shadow-card hover:kh-bg-white" }, "\u203A")),
        React.createElement("div", { className: "kh-flex kh-justify-center kh-gap-2" }, slides.map((_, index) => (React.createElement("button", { key: index, type: "button", "aria-label": `Go to slide ${index + 1}`, "aria-current": index === activeIndex, onClick: () => goTo(index), className: (0, cn_1.cn)('kh-h-2 kh-w-2 kh-rounded-pill', index === activeIndex ? 'kh-bg-navy-900' : 'kh-bg-border-300') }))))));
};
exports.Carousel = Carousel;
exports.default = exports.Carousel;
//# sourceMappingURL=Carousel.js.map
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
exports.SlideOverPanel = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const SlideOverPanel = ({ isOpen, onClose, title, children, className, 'aria-label': ariaLabel, }) => {
    const panelRef = React.useRef(null);
    const titleId = React.useRef(`kh-slideover-title-${Math.random().toString(36).slice(2)}`).current;
    React.useEffect(() => {
        var _a;
        if (!isOpen) {
            return;
        }
        (_a = panelRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);
    if (!isOpen) {
        return null;
    }
    return (React.createElement("div", { className: "kh-fixed kh-inset-0 kh-z-50 kh-flex kh-justify-end" },
        React.createElement("div", { "aria-hidden": "true", onClick: onClose, className: "kh-absolute kh-inset-0 kh-bg-navy-950/60" }),
        React.createElement("div", { ref: panelRef, role: "dialog", "aria-modal": "true", "aria-label": title ? undefined : ariaLabel, "aria-labelledby": title ? titleId : undefined, tabIndex: -1, className: (0, cn_1.cn)('kh-relative kh-z-10 kh-h-full kh-w-full kh-max-w-md kh-overflow-auto kh-bg-white kh-p-6 kh-shadow-elevated kh-outline-none', className) },
            title ? (React.createElement("h2", { id: titleId, className: "kh-mb-4 kh-text-lg kh-font-semibold kh-text-navy-900" }, title)) : null,
            children)));
};
exports.SlideOverPanel = SlideOverPanel;
exports.default = exports.SlideOverPanel;
//# sourceMappingURL=SlideOverPanel.js.map
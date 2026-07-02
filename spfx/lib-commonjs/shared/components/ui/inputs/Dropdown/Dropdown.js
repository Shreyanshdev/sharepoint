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
exports.Dropdown = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const Dropdown = ({ options, value, placeholder = 'Select…', onSelect, className, 'aria-label': ariaLabel, }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [activeIndex, setActiveIndex] = React.useState(0);
    const containerRef = React.useRef(null);
    const selected = options.find((option) => option.value === value);
    React.useEffect(() => {
        if (!isOpen) {
            return;
        }
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);
    const openList = () => {
        const currentIndex = options.findIndex((option) => option.value === value);
        setActiveIndex(currentIndex >= 0 ? currentIndex : 0);
        setIsOpen(true);
    };
    const commitSelection = (index) => {
        const option = options[index];
        if (option) {
            onSelect(option.value);
        }
        setIsOpen(false);
    };
    const handleButtonKeyDown = (event) => {
        if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openList();
        }
    };
    const handleListKeyDown = (event) => {
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            setActiveIndex((index) => Math.min(index + 1, options.length - 1));
        }
        else if (event.key === 'ArrowUp') {
            event.preventDefault();
            setActiveIndex((index) => Math.max(index - 1, 0));
        }
        else if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            commitSelection(activeIndex);
        }
        else if (event.key === 'Escape') {
            event.preventDefault();
            setIsOpen(false);
        }
    };
    return (React.createElement("div", { ref: containerRef, className: (0, cn_1.cn)('kh-relative kh-inline-block', className) },
        React.createElement("button", { type: "button", "aria-haspopup": "listbox", "aria-expanded": isOpen, "aria-label": ariaLabel, onClick: () => (isOpen ? setIsOpen(false) : openList()), onKeyDown: handleButtonKeyDown, className: (0, cn_1.cn)('kh-flex kh-h-10 kh-min-w-[10rem] kh-items-center kh-justify-between kh-gap-2 kh-rounded-md', 'kh-border kh-border-border-300 kh-bg-white kh-px-3 kh-text-sm kh-text-ink-900', 'kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600') },
            React.createElement("span", null, selected ? selected.label : placeholder),
            React.createElement("span", { "aria-hidden": "true" }, "\u25BE")),
        isOpen ? (React.createElement("ul", { role: "listbox", tabIndex: -1, onKeyDown: handleListKeyDown, ref: (node) => node === null || node === void 0 ? void 0 : node.focus(), className: "kh-absolute kh-z-10 kh-mt-1 kh-max-h-60 kh-w-full kh-min-w-[10rem] kh-overflow-auto kh-rounded-md kh-border kh-border-border-300 kh-bg-white kh-py-1 kh-shadow-elevated" }, options.map((option, index) => (React.createElement("li", { key: option.value, role: "option", "aria-selected": option.value === value, onClick: () => commitSelection(index), onMouseEnter: () => setActiveIndex(index), className: (0, cn_1.cn)('kh-cursor-pointer kh-px-3 kh-py-2 kh-text-sm kh-text-ink-900', index === activeIndex && 'kh-bg-surface-50', option.value === value && 'kh-font-medium') }, option.label))))) : null));
};
exports.Dropdown = Dropdown;
exports.default = exports.Dropdown;
//# sourceMappingURL=Dropdown.js.map
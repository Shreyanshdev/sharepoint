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
exports.Tabs = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const Tabs = ({ tabs, activeIndex, onChange, className }) => {
    const tabRefs = React.useRef([]);
    const focusTab = (index) => {
        var _a;
        onChange(index);
        (_a = tabRefs.current[index]) === null || _a === void 0 ? void 0 : _a.focus();
    };
    const handleKeyDown = (event, index) => {
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            focusTab((index + 1) % tabs.length);
        }
        else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            focusTab((index - 1 + tabs.length) % tabs.length);
        }
        else if (event.key === 'Home') {
            event.preventDefault();
            focusTab(0);
        }
        else if (event.key === 'End') {
            event.preventDefault();
            focusTab(tabs.length - 1);
        }
    };
    return (React.createElement("div", { className: (0, cn_1.cn)(className) },
        React.createElement("div", { role: "tablist", className: "kh-flex kh-gap-2 kh-border-b kh-border-border-200" }, tabs.map((tab, index) => {
            const selected = index === activeIndex;
            return (React.createElement("button", { key: tab.label, ref: (node) => {
                    tabRefs.current[index] = node;
                }, role: "tab", type: "button", id: `kh-tab-${index}`, "aria-selected": selected, "aria-controls": `kh-tabpanel-${index}`, tabIndex: selected ? 0 : -1, onClick: () => onChange(index), onKeyDown: (event) => handleKeyDown(event, index), className: (0, cn_1.cn)('kh-border-b-2 kh-px-4 kh-py-2 kh-text-sm kh-font-medium kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600', selected
                    ? 'kh-border-navy-900 kh-text-navy-900'
                    : 'kh-border-transparent kh-text-ink-500 hover:kh-text-navy-900') }, tab.label));
        })),
        tabs.map((tab, index) => (React.createElement("div", { key: tab.label, role: "tabpanel", id: `kh-tabpanel-${index}`, "aria-labelledby": `kh-tab-${index}`, hidden: index !== activeIndex, className: "kh-py-4" }, tab.content)))));
};
exports.Tabs = Tabs;
exports.default = exports.Tabs;
//# sourceMappingURL=Tabs.js.map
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
exports.MobileNavDrawer = void 0;
const React = __importStar(require("react"));
const SlideOverPanel_1 = require("@shared/components/ui/overlays/SlideOverPanel");
/** ≤768px nav (FR-CHR-7) — same items + Edit as PrimaryNav, in a slide-over drawer. */
const MobileNavDrawer = ({ isOpen, onClose, navItems, showEdit, onEditClick, }) => (React.createElement(SlideOverPanel_1.SlideOverPanel, { isOpen: isOpen, onClose: onClose, title: "Menu" },
    React.createElement("nav", { "aria-label": "Primary", className: "kh-flex kh-flex-col kh-gap-4" },
        navItems.map((item) => (React.createElement("a", { key: item.id, href: item.url, "aria-current": item.isActive ? 'page' : undefined, onClick: onClose, className: item.isActive
                ? 'kh-text-base kh-font-semibold kh-text-cyan-400'
                : 'kh-text-base kh-font-semibold kh-text-navy-900' }, item.label))),
        showEdit && (React.createElement("button", { type: "button", onClick: () => {
                onEditClick();
                onClose();
            }, className: "kh-text-left kh-text-base kh-font-medium kh-text-navy-900 kh-underline kh-underline-offset-4" }, "Edit")))));
exports.MobileNavDrawer = MobileNavDrawer;
exports.default = exports.MobileNavDrawer;
//# sourceMappingURL=MobileNavDrawer.js.map
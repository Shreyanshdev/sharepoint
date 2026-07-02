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
exports.BottomChrome = void 0;
const React = __importStar(require("react"));
/**
 * FR-CHR-5/6: in-flow footer (not viewport-fixed). Figma `Footer.svg` / CDL y=3545–3610
 * — 65 px navy bar, centred copyright.
 */
const BottomChrome = ({ footerCopyright, footerLinks }) => (React.createElement("footer", { className: "kh-flex kh-min-h-[65px] kh-flex-col kh-items-center kh-justify-center kh-bg-navy-900 kh-px-6 kh-shadow-[0_3px_24px_rgba(0,0,0,0.16)]" },
    React.createElement("span", { className: "kh-text-xs kh-font-normal kh-text-white" }, footerCopyright),
    footerLinks.length > 0 && (React.createElement("nav", { "aria-label": "Footer", className: "kh-mt-2 kh-flex kh-gap-4" }, footerLinks.map((link) => (React.createElement("a", { key: link.id, href: link.url, className: "kh-text-xs kh-text-white hover:kh-text-cyan-400" }, link.label)))))));
exports.BottomChrome = BottomChrome;
exports.default = exports.BottomChrome;
//# sourceMappingURL=BottomChrome.js.map
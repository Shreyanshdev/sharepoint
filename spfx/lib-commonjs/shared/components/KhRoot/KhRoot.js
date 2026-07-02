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
exports.KhRoot = void 0;
/*
 * KhRoot — the Tailwind scope wrapper (planning doc 03 §2, decision D-1).
 * EVERY React tree (each web part root + the chrome extension) MUST render inside <KhRoot>.
 * `.kh-root` gives our prefixed utilities the specificity to win over SharePoint globals
 * (Tailwind `important: '.kh-root'`) and confines the scoped reset to our subtree.
 * It also injects the precompiled Tailwind stylesheet once (runtime injection, doc 03 F-3).
 */
const React = __importStar(require("react"));
const cn_1 = require("../../utils/cn");
const injectStyles_1 = require("../../styles/injectStyles");
const KhRoot = ({ children, className, 'data-kh-chrome-region': chromeRegion }) => {
    (0, injectStyles_1.ensureKhStyles)();
    return (React.createElement("div", { className: (0, cn_1.cn)('kh-root', className), "data-kh-chrome-region": chromeRegion }, children));
};
exports.KhRoot = KhRoot;
exports.default = exports.KhRoot;
//# sourceMappingURL=KhRoot.js.map
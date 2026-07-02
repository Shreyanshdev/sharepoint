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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileTypeIcon = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
const tokens_1 = require("@theme/tokens");
const ABBREVIATIONS = {
    word: 'DOC',
    excel: 'XLS',
    powerpoint: 'PPT',
    pdf: 'PDF',
    onenote: 'ONE',
    visio: 'VSD',
    image: 'IMG',
    video: 'VID',
    folder: 'DIR',
    generic: 'FILE',
};
/** visio/image/video have no design-tokens.json entry yet; reuse existing token hexes (not invented) until DS adds them. */
const EXTRA_COLORS = {
    visio: tokens_1.colors.purple['700'],
    image: tokens_1.colors.cyan['400'],
    video: tokens_1.colors.orange['600'],
};
exports.FileTypeIcon = React.forwardRef((_a, ref) => {
    var _b, _c;
    var { type, label, className, style } = _a, rest = __rest(_a, ["type", "label", "className", "style"]);
    const backgroundColor = (_c = (_b = tokens_1.fileTypeColors[type]) !== null && _b !== void 0 ? _b : EXTRA_COLORS[type]) !== null && _c !== void 0 ? _c : tokens_1.fileTypeColors.generic;
    return (React.createElement("span", { className: "kh-inline-flex kh-items-center kh-gap-2" },
        React.createElement("span", Object.assign({ ref: ref, "aria-hidden": "true", style: Object.assign(Object.assign({}, style), { backgroundColor }), className: (0, cn_1.cn)('kh-inline-flex kh-h-10 kh-w-10 kh-items-center kh-justify-center kh-rounded-md kh-text-[10px] kh-font-bold kh-text-white', className) }, rest), ABBREVIATIONS[type]),
        label ? React.createElement("span", { className: "kh-sr-only" }, label) : null));
});
exports.FileTypeIcon.displayName = 'FileTypeIcon';
exports.default = exports.FileTypeIcon;
//# sourceMappingURL=FileTypeIcon.js.map
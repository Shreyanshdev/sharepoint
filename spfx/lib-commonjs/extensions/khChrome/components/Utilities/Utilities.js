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
exports.Utilities = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
/** Follow / Site access utility links (FR-CHR-4) — right side of the header nav row. */
const Utilities = ({ webAbsoluteUrl, className }) => (React.createElement("div", { className: (0, cn_1.cn)('kh-hidden kh-shrink-0 kh-items-center kh-gap-5 md:kh-flex', className) },
    React.createElement("a", { href: `${webAbsoluteUrl}/_layouts/15/following.aspx`, className: "kh-inline-flex kh-items-center kh-gap-1.5 kh-text-xs kh-font-normal kh-text-white hover:kh-text-cyan-400" },
        React.createElement("svg", { viewBox: "0 0 24 24", width: "16", height: "16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true" },
            React.createElement("path", { d: "M12 3.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L12 16.9l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85L12 3.5z", strokeLinejoin: "round" })),
        "Not following"),
    React.createElement("a", { href: `${webAbsoluteUrl}/_layouts/15/user.aspx`, className: "kh-inline-flex kh-items-center kh-gap-1.5 kh-text-xs kh-font-normal kh-text-white hover:kh-text-cyan-400" },
        React.createElement("svg", { viewBox: "0 0 24 24", width: "16", height: "16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true" },
            React.createElement("circle", { cx: "9", cy: "8", r: "2.75" }),
            React.createElement("circle", { cx: "17", cy: "9", r: "2.25" }),
            React.createElement("path", { d: "M4 19c0-2.9 2.35-5 5-5s5 2.1 5 5", strokeLinecap: "round" }),
            React.createElement("path", { d: "M14.5 14.3c2.15.3 3.5 2.05 3.5 4.2", strokeLinecap: "round" })),
        "Site access")));
exports.Utilities = Utilities;
exports.default = exports.Utilities;
//# sourceMappingURL=Utilities.js.map
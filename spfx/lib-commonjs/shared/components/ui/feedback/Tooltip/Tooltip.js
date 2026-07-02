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
exports.Tooltip = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
let idCounter = 0;
const Tooltip = ({ label, children, className }) => {
    const idRef = React.useRef();
    if (!idRef.current) {
        idCounter += 1;
        idRef.current = `kh-tooltip-${idCounter}`;
    }
    const tooltipId = idRef.current;
    return (React.createElement("span", { className: (0, cn_1.cn)('kh-group kh-relative kh-inline-flex', className) },
        React.cloneElement(children, { 'aria-describedby': tooltipId }),
        React.createElement("span", { id: tooltipId, role: "tooltip", className: (0, cn_1.cn)('kh-pointer-events-none kh-absolute kh-bottom-full kh-left-1/2 kh-z-10 kh-mb-2 -kh-translate-x-1/2', 'kh-whitespace-nowrap kh-rounded-md kh-bg-navy-900 kh-px-2 kh-py-1 kh-text-xs kh-text-white', 'kh-opacity-0 kh-transition-opacity group-hover:kh-opacity-100 group-focus-within:kh-opacity-100') }, label)));
};
exports.Tooltip = Tooltip;
exports.default = exports.Tooltip;
//# sourceMappingURL=Tooltip.js.map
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
exports.Input = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
let idCounter = 0;
function useGeneratedId(providedId) {
    const ref = React.useRef();
    if (!ref.current) {
        idCounter += 1;
        ref.current = providedId !== null && providedId !== void 0 ? providedId : `kh-input-${idCounter}`;
    }
    return providedId !== null && providedId !== void 0 ? providedId : ref.current;
}
exports.Input = React.forwardRef((_a, ref) => {
    var { label, error, className, id } = _a, rest = __rest(_a, ["label", "error", "className", "id"]);
    const inputId = useGeneratedId(id);
    const errorId = `${inputId}-error`;
    return (React.createElement("div", { className: "kh-flex kh-flex-col kh-gap-1.5" },
        label ? (React.createElement("label", { htmlFor: inputId, className: "kh-text-sm kh-font-medium kh-text-navy-900" }, label)) : null,
        React.createElement("input", Object.assign({ ref: ref, id: inputId, "aria-invalid": error ? true : undefined, "aria-describedby": error ? errorId : undefined, className: (0, cn_1.cn)('kh-h-10 kh-rounded-md kh-border kh-border-border-300 kh-bg-white kh-px-3 kh-text-sm kh-text-ink-900', 'kh-outline-none focus-visible:kh-ring-2 focus-visible:kh-ring-blue-600', 'disabled:kh-cursor-not-allowed disabled:kh-opacity-60', error && 'kh-border-magenta-500', className) }, rest)),
        error ? (React.createElement("span", { id: errorId, role: "alert", className: "kh-text-xs kh-text-magenta-500" }, error)) : null));
});
exports.Input.displayName = 'Input';
exports.default = exports.Input;
//# sourceMappingURL=Input.js.map
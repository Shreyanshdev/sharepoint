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
exports.SearchInput = void 0;
const React = __importStar(require("react"));
const cn_1 = require("@utils/cn");
exports.SearchInput = React.forwardRef((_a, ref) => {
    var { label, onSearch, searchLabel = 'Search', className, id, defaultValue, value } = _a, rest = __rest(_a, ["label", "onSearch", "searchLabel", "className", "id", "defaultValue", "value"]);
    const innerRef = React.useRef(null);
    React.useImperativeHandle(ref, () => innerRef.current);
    const handleSearch = () => {
        var _a, _b;
        onSearch === null || onSearch === void 0 ? void 0 : onSearch((_b = (_a = innerRef.current) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : '');
    };
    return (React.createElement("div", { className: "kh-flex kh-flex-col kh-gap-1.5" },
        label ? (React.createElement("label", { htmlFor: id, className: "kh-text-sm kh-font-medium kh-text-navy-900" }, label)) : null,
        React.createElement("div", { className: "kh-flex kh-items-center kh-gap-2 kh-rounded-md kh-border kh-border-border-300 kh-bg-white kh-pl-3 kh-pr-1 focus-within:kh-ring-2 focus-within:kh-ring-blue-600" },
            React.createElement("span", { "aria-hidden": "true", className: "kh-text-slate-400" }, "\uD83D\uDD0D"),
            React.createElement("input", Object.assign({ ref: innerRef, id: id, type: "search", defaultValue: defaultValue, value: value, onKeyDown: (event) => {
                    var _a;
                    if (event.key === 'Enter') {
                        handleSearch();
                    }
                    (_a = rest.onKeyDown) === null || _a === void 0 ? void 0 : _a.call(rest, event);
                }, className: (0, cn_1.cn)('kh-h-10 kh-flex-1 kh-border-0 kh-bg-transparent kh-text-sm kh-text-ink-900 kh-outline-none', className) }, rest)),
            React.createElement("button", { type: "button", onClick: handleSearch, className: "kh-h-8 kh-rounded-md kh-bg-navy-900 kh-px-3 kh-text-xs kh-font-medium kh-text-white hover:kh-bg-blue-700" }, searchLabel.toUpperCase()))));
});
exports.SearchInput.displayName = 'SearchInput';
exports.default = exports.SearchInput;
//# sourceMappingURL=SearchInput.js.map
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cn = void 0;
/*
 * Conditional className helper (planning doc 02 TW-1). Thin wrapper over clsx.
 * Usage: cn('kh-p-4', isActive && 'kh-bg-navy-900', className)
 */
const clsx_1 = __importDefault(require("clsx"));
function cn(...inputs) {
    return (0, clsx_1.default)(inputs);
}
exports.cn = cn;
exports.default = cn;
//# sourceMappingURL=cn.js.map
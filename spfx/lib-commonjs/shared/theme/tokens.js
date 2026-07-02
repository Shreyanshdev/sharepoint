"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.brand = exports.fontFamily = exports.screens = exports.shadow = exports.radius = exports.chartBarGradient = exports.chartCategorical = exports.fileTypeColors = exports.colors = void 0;
/*
 * Typed re-export of the single design-token source (design-tokens.json) for JS consumers:
 * charts (@fluentui/react-charting), inline SVG fills, and the Fluent theme.
 * DS-1: do NOT hard-code hex elsewhere — import from here (or use kh- utility classes in markup).
 */
const design_tokens_json_1 = __importDefault(require("./design-tokens.json"));
exports.colors = design_tokens_json_1.default.colors;
exports.fileTypeColors = design_tokens_json_1.default.fileTypeColors;
exports.chartCategorical = design_tokens_json_1.default.chartCategorical;
exports.chartBarGradient = design_tokens_json_1.default.chartBarGradient;
exports.radius = design_tokens_json_1.default.radius;
exports.shadow = design_tokens_json_1.default.shadow;
exports.screens = design_tokens_json_1.default.screens;
exports.fontFamily = design_tokens_json_1.default.font.sans.join(', ');
// Convenience semantic aliases (mirror tailwind.preset.js)
exports.brand = {
    primary: design_tokens_json_1.default.colors.navy['900'],
    primaryDark: design_tokens_json_1.default.colors.navy['950'],
    accent: design_tokens_json_1.default.colors.gold['500'],
    accentLight: design_tokens_json_1.default.colors.gold['400'],
    info: design_tokens_json_1.default.colors.cyan['400'],
};
exports.default = design_tokens_json_1.default;
//# sourceMappingURL=tokens.js.map
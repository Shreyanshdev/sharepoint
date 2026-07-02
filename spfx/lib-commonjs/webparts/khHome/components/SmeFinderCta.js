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
exports.SmeFinderCta = void 0;
const React = __importStar(require("react"));
const Card_1 = require("@ui/data-display/Card");
const Button_1 = require("@ui/inputs/Button");
const resolveNavUrl_1 = require("@utils/resolveNavUrl");
/**
 * FR-HOM-10: single CTA card linking to /sme-finder. No Figma pixel reference
 * exists for this section — built from the written requirement.
 */
const SmeFinderCta = ({ config, webAbsoluteUrl }) => (React.createElement(Card_1.Card, { className: "kh-flex kh-flex-col kh-items-center kh-gap-4 kh-bg-navy-900 kh-p-8 kh-text-center kh-text-white" },
    React.createElement("h2", { className: "kh-text-xl kh-font-semibold" }, "Need help from an expert?"),
    React.createElement(Button_1.Button, { variant: "outline", onClick: () => window.open((0, resolveNavUrl_1.resolveNavUrl)('/sme-finder', webAbsoluteUrl), '_self'), className: "kh-border-white/40 kh-bg-white/10 kh-text-white hover:kh-bg-white/20" }, config.smeFinderCtaLabel)));
exports.SmeFinderCta = SmeFinderCta;
exports.default = exports.SmeFinderCta;
//# sourceMappingURL=SmeFinderCta.js.map
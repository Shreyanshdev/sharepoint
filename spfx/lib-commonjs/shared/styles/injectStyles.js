"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureKhStyles = void 0;
/*
 * Runtime injection of the precompiled Tailwind stylesheet (planning doc 03 — F-3 solution).
 * Called once per React tree via <KhRoot>. Avoids the SPFx css webpack pipeline entirely.
 */
const kh_styles_1 = require("./kh-styles");
let injected = false;
function ensureKhStyles() {
    if (injected || typeof document === 'undefined' || !kh_styles_1.khStyles) {
        return;
    }
    injected = true;
    const el = document.createElement('style');
    el.setAttribute('data-kh-styles', 'tailwind');
    el.textContent = kh_styles_1.khStyles;
    document.head.appendChild(el);
}
exports.ensureKhStyles = ensureKhStyles;
//# sourceMappingURL=injectStyles.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shouldRenderKhChrome = exports.isKhDebugBundle = void 0;
const STATE_KEY = '__khChromeMountState';
function getState() {
    const w = window;
    if (!w[STATE_KEY]) {
        w[STATE_KEY] = { owner: 'prod', renderCount: 0 };
    }
    return w[STATE_KEY];
}
/** True when this bundle is served from the local SPFx dev server. */
function isKhDebugBundle() {
    if (typeof document === 'undefined') {
        return false;
    }
    return [...document.scripts].some((script) => /localhost:4321/i.test(script.src));
}
exports.isKhDebugBundle = isKhDebugBundle;
/**
 * Returns false for duplicate khChrome instances (deployed .sppkg + localhost debug).
 * Debug bundle always wins when both are present on the page.
 */
function shouldRenderKhChrome() {
    const state = getState();
    const isDebug = isKhDebugBundle();
    if (state.renderCount === 0) {
        state.owner = isDebug ? 'debug' : 'prod';
        state.renderCount = 1;
        return true;
    }
    if (isDebug && state.owner === 'prod') {
        state.owner = 'debug';
        state.renderCount += 1;
        return true;
    }
    return false;
}
exports.shouldRenderKhChrome = shouldRenderKhChrome;
//# sourceMappingURL=chromeMountGuard.js.map
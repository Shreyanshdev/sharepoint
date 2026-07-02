"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.subscribeAdminMode = exports.setAdminMode = exports.getAdminMode = void 0;
const STORAGE_KEY = 'kh-admin-mode';
const EVENT_NAME = 'kh-admin-mode-change';
/**
 * Bridges Admin Mode state across the khChrome extension tree and each web
 * part's independent React tree (FR-AM-3) — SPFx extensions and web parts do
 * not share a React tree/context, so cross-tree state needs sessionStorage
 * (persistence across a page's own reloads) + a window CustomEvent (same-tab
 * live sync, since sessionStorage's own 'storage' event never fires in the
 * tab that made the write).
 */
function getAdminMode() {
    if (typeof window === 'undefined')
        return false;
    return window.sessionStorage.getItem(STORAGE_KEY) === 'true';
}
exports.getAdminMode = getAdminMode;
function setAdminMode(isAdminMode) {
    if (typeof window === 'undefined')
        return;
    window.sessionStorage.setItem(STORAGE_KEY, isAdminMode ? 'true' : 'false');
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { isAdminMode } }));
}
exports.setAdminMode = setAdminMode;
function subscribeAdminMode(callback) {
    if (typeof window === 'undefined')
        return () => undefined;
    const listener = (event) => {
        const custom = event;
        callback(custom.detail.isAdminMode);
    };
    window.addEventListener(EVENT_NAME, listener);
    return () => window.removeEventListener(EVENT_NAME, listener);
}
exports.subscribeAdminMode = subscribeAdminMode;
//# sourceMappingURL=adminModeBridge.js.map
const STORAGE_KEY = 'kh-admin-mode';
const EVENT_NAME = 'kh-admin-mode-change';

export interface IAdminModeChangeDetail {
  isAdminMode: boolean;
}

/**
 * Bridges Admin Mode state across the khChrome extension tree and each web
 * part's independent React tree (FR-AM-3) — SPFx extensions and web parts do
 * not share a React tree/context, so cross-tree state needs sessionStorage
 * (persistence across a page's own reloads) + a window CustomEvent (same-tab
 * live sync, since sessionStorage's own 'storage' event never fires in the
 * tab that made the write).
 */
export function getAdminMode(): boolean {
  if (typeof window === 'undefined') return false;
  return window.sessionStorage.getItem(STORAGE_KEY) === 'true';
}

export function setAdminMode(isAdminMode: boolean): void {
  if (typeof window === 'undefined') return;
  window.sessionStorage.setItem(STORAGE_KEY, isAdminMode ? 'true' : 'false');
  window.dispatchEvent(
    new CustomEvent<IAdminModeChangeDetail>(EVENT_NAME, { detail: { isAdminMode } })
  );
}

export function subscribeAdminMode(callback: (isAdminMode: boolean) => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const listener = (event: Event): void => {
    const custom = event as CustomEvent<IAdminModeChangeDetail>;
    callback(custom.detail.isAdminMode);
  };
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}

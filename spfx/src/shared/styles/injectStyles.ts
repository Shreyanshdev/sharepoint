/*
 * Runtime injection of the precompiled Tailwind stylesheet (planning doc 03 — F-3 solution).
 * Called once per React tree via <KhRoot>. Avoids the SPFx css webpack pipeline entirely.
 */
import { khStyles } from './kh-styles';

let injected = false;

export function ensureKhStyles(): void {
  if (injected || typeof document === 'undefined' || !khStyles) {
    return;
  }
  injected = true;
  const el = document.createElement('style');
  el.setAttribute('data-kh-styles', 'tailwind');
  el.textContent = khStyles;
  document.head.appendChild(el);
}

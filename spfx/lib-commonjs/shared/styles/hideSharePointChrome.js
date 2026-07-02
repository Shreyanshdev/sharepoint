"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureSharePointChromeHidden = void 0;
const chromeMountGuard_1 = require("../utils/chromeMountGuard");
const STYLE_ID = 'kh-hide-sp-chrome';
const OBSERVER_FLAG = 'data-kh-chrome-observer';
/** Native horizontal nav — replaced by khChrome PrimaryNav. */
const NAV_HIDE_SELECTORS = [
    '[data-automation-id="HorizontalNav"]',
    '#spTopNav',
    '.ms-HorizontalNav',
    'nav[data-automation-id="SiteNav"]',
    '.ms-HubNav',
    '#spLeftNav',
    '.nav-surface',
    '[data-automation-id="QuickLaunch"]',
];
/** Native site header branding — replaced by khChrome HeaderBanner (Top placeholder). */
const SITE_HEADER_HIDE_SELECTORS = [
    'div[data-sp-feature-tag="Site header host"]',
    '[data-automationid="SiteHeader"]',
    '#spSiteHeader',
];
/** Native site footer — replaced by khChrome BottomChrome (Bottom placeholder). */
const FOOTER_HIDE_SELECTORS = [
    '#spSiteFooter',
    '[data-automationid="SiteFooter"]',
    '[data-automation-id="SiteFooter"]',
    '.ms-siteFooter',
    'footer[data-automation-id="SiteFooter"]',
    'div[data-sp-feature-tag="Site footer host"]',
    '.simpleFooterContainer',
    '[data-automation-id="Footer"]',
];
/**
 * Page command bar (+ New, Edit, Publish, Share) — sibling of site header host,
 * NOT part of khChrome. Must stay visible for authoring.
 */
const COMMAND_BAR_SELECTORS = [
    'div[data-sp-feature-tag="Command bar host"]',
    '#spCommandBar',
    '[data-automation-id="pageCommandBar"]',
    '.commandBarWrapper',
    '#spPageCanvasToolBar',
    '[data-automation-id="SharePointCommandBar"]',
    '[data-automation-id="CanvasControlToolbar"]',
];
/**
 * Hides SharePoint native header/footer/nav so only khChrome + command bar remain.
 *
 * Page stack (top → bottom):
 *  1. M365 suite bar (untouched)
 *  2. Native site header host (hidden)
 *  3. Page command bar (visible)
 *  4. khChrome custom header (Top placeholder)
 *  5. Page content
 *  6. khChrome custom footer (Bottom placeholder)
 *  7. Native site footer host (hidden)
 */
function ensureSharePointChromeHidden() {
    if (typeof document === 'undefined') {
        return;
    }
    injectStyles();
    applyDomOverrides();
    startChromeObserver();
}
exports.ensureSharePointChromeHidden = ensureSharePointChromeHidden;
function injectStyles() {
    let style = document.getElementById(STYLE_ID);
    if (!style) {
        style = document.createElement('style');
        style.id = STYLE_ID;
        document.head.appendChild(style);
    }
    const hideSelectors = [
        ...SITE_HEADER_HIDE_SELECTORS,
        ...NAV_HIDE_SELECTORS,
        ...FOOTER_HIDE_SELECTORS,
    ];
    style.textContent = `
    /* Never hide .ms-compositeHeader — it wraps site header + command bar hosts */
    ${hideSelectors.join(',\n    ')} {
      display: none !important;
      visibility: hidden !important;
      height: 0 !important;
      min-height: 0 !important;
      max-height: 0 !important;
      overflow: hidden !important;
      margin: 0 !important;
      padding: 0 !important;
      border: none !important;
    }

    ${COMMAND_BAR_SELECTORS.join(',\n    ')} {
      display: flex !important;
      visibility: visible !important;
      opacity: 1 !important;
      height: auto !important;
      min-height: 48px !important;
      max-height: none !important;
      overflow: visible !important;
      position: relative !important;
      z-index: 100 !important;
      width: 100% !important;
      background-color: #ffffff !important;
    }

    #spTopPlaceholder,
    #spTopContentPlaceholder,
    [data-sp-placeholder="Top"],
    .spTopContentPlaceholder,
    #spBottomPlaceholder,
    [data-sp-placeholder="Bottom"] {
      margin: 0 !important;
      padding: 0 !important;
    }

    #spPageCanvasContent,
    .spPageCanvasContent,
    #workbenchPageContent,
    .CanvasComponent,
    .CanvasZone,
    .CanvasZoneSection,
    .ControlZone,
    .ControlZone--control,
    [data-automation-id="CanvasZone"],
    [data-automation-id="CanvasSection"] {
      max-width: none !important;
      margin-top: 0 !important;
      padding-top: 0 !important;
      padding-left: 0 !important;
      padding-right: 0 !important;
    }

    .CanvasZone,
    .CanvasSection {
      padding: 0 !important;
      margin: 0 !important;
    }

    #CommentsWrapper {
      display: none !important;
    }

    .kh-home-full-bleed {
      margin-left: calc(50% - 50vw) !important;
      margin-right: calc(50% - 50vw) !important;
      width: 100vw !important;
      max-width: 100vw !important;
    }
  `;
}
function hideElement(el) {
    el.style.setProperty('display', 'none', 'important');
    el.style.setProperty('visibility', 'hidden', 'important');
    el.style.setProperty('height', '0', 'important');
    el.style.setProperty('overflow', 'hidden', 'important');
}
function hideElements(selectors) {
    for (const selector of selectors) {
        document.querySelectorAll(selector).forEach(hideElement);
    }
}
function showCommandBar() {
    for (const selector of COMMAND_BAR_SELECTORS) {
        document.querySelectorAll(selector).forEach((el) => {
            el.style.removeProperty('height');
            el.style.removeProperty('overflow');
            el.style.setProperty('display', 'flex', 'important');
            el.style.setProperty('visibility', 'visible', 'important');
            el.style.setProperty('opacity', '1', 'important');
            el.style.setProperty('min-height', '48px', 'important');
            el.style.setProperty('width', '100%', 'important');
            el.style.setProperty('position', 'relative', 'important');
            el.style.setProperty('z-index', '100', 'important');
            el.style.setProperty('background-color', '#ffffff', 'important');
        });
    }
}
/** Removes duplicate khChrome when deployed + localhost debug bundles both load. */
function dedupeKhChromeRegions() {
    ['top', 'bottom'].forEach((region) => {
        const roots = [...document.querySelectorAll(`[data-kh-chrome-region="${region}"]`)];
        if (roots.length <= 1) {
            return;
        }
        // Debug bundle mounts after deployed — keep the last instance when debugging locally.
        const keepRoot = (0, chromeMountGuard_1.isKhDebugBundle)() ? roots[roots.length - 1] : roots[0];
        roots.forEach((root) => {
            if (root === keepRoot) {
                return;
            }
            const mount = root.parentElement;
            if (mount) {
                hideElement(mount);
            }
            else {
                hideElement(root);
            }
        });
    });
}
function applyDomOverrides() {
    hideElements(SITE_HEADER_HIDE_SELECTORS);
    hideElements(NAV_HIDE_SELECTORS);
    hideElements(FOOTER_HIDE_SELECTORS);
    showCommandBar();
    dedupeKhChromeRegions();
}
function startChromeObserver() {
    if (document.documentElement.hasAttribute(OBSERVER_FLAG)) {
        applyDomOverrides();
        return;
    }
    document.documentElement.setAttribute(OBSERVER_FLAG, '1');
    let scheduled = false;
    const schedule = () => {
        if (scheduled)
            return;
        scheduled = true;
        window.requestAnimationFrame(() => {
            scheduled = false;
            applyDomOverrides();
        });
    };
    const observer = new MutationObserver(schedule);
    const observeTarget = document.body || document.documentElement;
    observer.observe(observeTarget, { childList: true, subtree: true });
    schedule();
    window.setTimeout(schedule, 400);
    window.setTimeout(schedule, 1200);
}
//# sourceMappingURL=hideSharePointChrome.js.map
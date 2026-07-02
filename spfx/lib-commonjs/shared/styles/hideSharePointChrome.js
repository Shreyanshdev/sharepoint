"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureSharePointChromeHidden = void 0;
const STYLE_ID = 'kh-hide-sp-chrome';
/**
 * Hides SharePoint native chrome so khChrome + khHome render edge-to-edge.
 * Suite bar (M365 top bar) stays. Command bar stays in edit mode only.
 */
function ensureSharePointChromeHidden() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) {
        return;
    }
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
    /* Native site header + horizontal nav */
    #spSiteHeader,
    [data-automationid="SiteHeader"],
    .ms-compositeHeader,
    div[data-sp-feature-tag="Site header host"] {
      display: none !important;
    }

    /* Page command bar — hidden in read mode; restored in edit mode for + New / Edit */
    body:not(.sp-edit-mode):not(.sp-canvas-edit) #spCommandBar,
    body:not(.sp-edit-mode):not(.sp-canvas-edit) [data-automation-id="pageCommandBar"],
    body:not(.sp-edit-mode):not(.sp-canvas-edit) .commandBarWrapper {
      display: none !important;
    }

    /* Left quick-launch rail (not the O365 suite app bar) */
    #spLeftNav,
    .nav-surface,
    [data-automation-id="QuickLaunch"] {
      display: none !important;
    }

    /* Native SharePoint site footer (green/teal bar) — custom kh footer remains */
    #spSiteFooter,
    [data-automationid="SiteFooter"],
    [data-automation-id="SiteFooter"],
    .ms-siteFooter,
    footer[data-automation-id="SiteFooter"],
    div[data-sp-feature-tag="Site footer host"] {
      display: none !important;
    }

    /* Remove white gap between khChrome header and hero canvas */
    #spTopPlaceholder,
    #spTopContentPlaceholder,
    [data-sp-placeholder="Top"],
    .spTopContentPlaceholder {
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

    /* Web part host — full viewport width */
    .kh-home-full-bleed {
      margin-left: calc(50% - 50vw) !important;
      margin-right: calc(50% - 50vw) !important;
      width: 100vw !important;
      max-width: 100vw !important;
    }
  `;
    document.head.appendChild(style);
}
exports.ensureSharePointChromeHidden = ensureSharePointChromeHidden;
//# sourceMappingURL=hideSharePointChrome.js.map
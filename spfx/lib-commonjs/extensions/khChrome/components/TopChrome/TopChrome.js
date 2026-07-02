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
exports.TopChrome = void 0;
const React = __importStar(require("react"));
const AppContext_1 = require("@context/AppContext");
const useCan_1 = require("@hooks/useCan");
const adminMode_1 = require("@shared/cms/adminMode");
const HeaderConfigService_1 = require("@services/config/HeaderConfigService");
const resolveNavUrl_1 = require("@utils/resolveNavUrl");
const navigation_1 = require("@constants/navigation");
const HeaderBanner_1 = require("../HeaderBanner");
const MobileNavDrawer_1 = require("../MobileNavDrawer");
const ChromeCmsPanel_1 = require("../../cms/ChromeCmsPanel");
function withActiveState(navItems, currentPath) {
    return navItems.map((item) => (Object.assign(Object.assign({}, item), { isActive: item.url !== '/' ? currentPath.toLowerCase().indexOf(item.url.toLowerCase()) !== -1 : currentPath === '/' || /home\.aspx$/i.test(currentPath) })));
}
/**
 * Chrome root — Figma navy banner (140 px) + mobile drawer. No secondary
 * Confidential/title bar here — SharePoint's own site chrome already shows
 * classification (FR-CHR-3 dropped from custom chrome per product decision).
 */
const TopChrome = () => {
    const { spfxContext } = (0, AppContext_1.useAppContext)();
    const { can: canEditChrome } = (0, useCan_1.useCan)('cms.edit');
    const { isAdminMode, toggleAdminMode } = (0, adminMode_1.useAdminMode)();
    const [config, setConfig] = React.useState(navigation_1.DEFAULT_CHROME_CONFIG);
    const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);
    const [isCmsPanelOpen, setIsCmsPanelOpen] = React.useState(false);
    React.useEffect(() => {
        let cancelled = false;
        (0, HeaderConfigService_1.getChromeConfig)().then((loaded) => {
            if (!cancelled)
                setConfig(loaded);
        });
        return () => {
            cancelled = true;
        };
    }, []);
    const webAbsoluteUrl = spfxContext.pageContext.web.absoluteUrl;
    const currentPath = spfxContext.pageContext.site.serverRequestPath || '/';
    const navItems = withActiveState(config.navItems, currentPath).map((item) => (Object.assign(Object.assign({}, item), { url: (0, resolveNavUrl_1.resolveNavUrl)(item.url, webAbsoluteUrl) })));
    return (React.createElement(React.Fragment, null,
        React.createElement(HeaderBanner_1.HeaderBanner, { siteTitle: config.siteTitle, logoUrl: config.logoUrl, headerBackgroundUrl: config.headerBackgroundUrl, navItems: navItems, showEdit: canEditChrome, onEditClick: toggleAdminMode, webAbsoluteUrl: webAbsoluteUrl, onHamburgerClick: () => setIsDrawerOpen(true) }),
        React.createElement(MobileNavDrawer_1.MobileNavDrawer, { isOpen: isDrawerOpen, onClose: () => setIsDrawerOpen(false), navItems: navItems, showEdit: canEditChrome, onEditClick: toggleAdminMode }),
        isAdminMode && canEditChrome && (React.createElement("button", { type: "button", onClick: () => setIsCmsPanelOpen(true), className: "kh-fixed kh-bottom-6 kh-right-6 kh-z-40 kh-rounded-pill kh-bg-navy-900 kh-px-4 kh-py-2 kh-text-sm kh-font-medium kh-text-white kh-shadow-elevated" }, "Edit Chrome")),
        React.createElement(ChromeCmsPanel_1.ChromeCmsPanel, { isOpen: isCmsPanelOpen, onClose: () => setIsCmsPanelOpen(false), onSaved: setConfig })));
};
exports.TopChrome = TopChrome;
exports.default = exports.TopChrome;
//# sourceMappingURL=TopChrome.js.map
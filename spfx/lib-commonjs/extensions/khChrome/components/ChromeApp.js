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
exports.ChromeApp = void 0;
const React = __importStar(require("react"));
const AppContext_1 = require("@context/AppContext");
const KhRoot_1 = require("@shared/components/KhRoot");
const spfi_1 = require("@services/integration/spfi");
const TopChrome_1 = require("./TopChrome");
const BottomChrome_1 = require("./BottomChrome");
const HeaderConfigService_1 = require("@services/config/HeaderConfigService");
const navigation_1 = require("@constants/navigation");
/**
 * Footer region — loads KhChromeConfig inside AppProvider so PnPjs is bound
 * before getChromeConfig() runs (ChromeApp's outer useEffect ran too early).
 */
const BottomChromeWithConfig = () => {
    const [config, setConfig] = React.useState(navigation_1.DEFAULT_CHROME_CONFIG);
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
    return (React.createElement(BottomChrome_1.BottomChrome, { footerCopyright: config.footerCopyright, footerLinks: config.footerLinks }));
};
/**
 * khChrome's React root — one <AppProvider> per placeholder region (Top/Bottom
 * are separate DOM mounts, per SPFx's PlaceholderProvider).
 */
const ChromeApp = ({ context, region }) => {
    // Bind PnPjs before any child useEffect — top placeholder's TopChrome fetches
    // config on mount; AppProvider also inits (shared singleton for Home web part).
    (0, spfi_1.initSp)(context);
    (0, spfi_1.initGraph)(context);
    return (React.createElement(AppContext_1.AppProvider, { context: context },
        React.createElement(KhRoot_1.KhRoot, { "data-kh-chrome-region": region }, region === 'top' ? React.createElement(TopChrome_1.TopChrome, null) : React.createElement(BottomChromeWithConfig, null))));
};
exports.ChromeApp = ChromeApp;
exports.default = exports.ChromeApp;
//# sourceMappingURL=ChromeApp.js.map
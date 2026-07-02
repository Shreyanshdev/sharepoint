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
const React = __importStar(require("react"));
const ReactDom = __importStar(require("react-dom"));
const sp_core_library_1 = require("@microsoft/sp-core-library");
const sp_application_base_1 = require("@microsoft/sp-application-base");
const hideSharePointChrome_1 = require("@shared/styles/hideSharePointChrome");
const chromeMountGuard_1 = require("@shared/utils/chromeMountGuard");
const ChromeApp_1 = require("./components/ChromeApp");
const spfi_1 = require("@services/integration/spfi");
const LOG_SOURCE = 'KhChromeApplicationCustomizer';
/** Bump with package-solution.json — also logged to F12 console to confirm deploy. */
const KH_CHROME_BUILD = '2.0.8.0';
/**
 * Global chrome (header/nav/footer, FR-CHR-*) rendered into the Top/Bottom
 * page placeholders — one independent React tree per placeholder (Admin Mode
 * is bridged across these and the web-part trees via adminModeBridge, FR-AM-3).
 */
class KhChromeApplicationCustomizer extends sp_application_base_1.BaseApplicationCustomizer {
    constructor() {
        super(...arguments);
        this.renderPlaceHolders = () => {
            var _a, _b;
            if (!this.topPlaceholder) {
                this.topPlaceholder = this.context.placeholderProvider.tryCreateContent(sp_application_base_1.PlaceholderName.Top, {
                    onDispose: () => sp_core_library_1.Log.info(LOG_SOURCE, 'Top placeholder disposed.'),
                });
                if ((_a = this.topPlaceholder) === null || _a === void 0 ? void 0 : _a.domElement) {
                    ReactDom.render(React.createElement(ChromeApp_1.ChromeApp, { context: this.context, region: 'top' }), this.topPlaceholder.domElement);
                }
            }
            if (!this.bottomPlaceholder) {
                this.bottomPlaceholder = this.context.placeholderProvider.tryCreateContent(sp_application_base_1.PlaceholderName.Bottom, {
                    onDispose: () => sp_core_library_1.Log.info(LOG_SOURCE, 'Bottom placeholder disposed.'),
                });
                if ((_b = this.bottomPlaceholder) === null || _b === void 0 ? void 0 : _b.domElement) {
                    ReactDom.render(React.createElement(ChromeApp_1.ChromeApp, { context: this.context, region: 'bottom' }), this.bottomPlaceholder.domElement);
                }
            }
        };
    }
    onInit() {
        (0, hideSharePointChrome_1.ensureSharePointChromeHidden)();
        if (!(0, chromeMountGuard_1.shouldRenderKhChrome)()) {
            console.info(`[khChrome] duplicate instance skipped (build ${KH_CHROME_BUILD}).`);
            return Promise.resolve();
        }
        (0, spfi_1.initSp)(this.context);
        (0, spfi_1.initGraph)(this.context);
        sp_core_library_1.Log.info(LOG_SOURCE, `khChrome initialized (build ${KH_CHROME_BUILD}).`);
        console.info(`[khChrome] build ${KH_CHROME_BUILD}`);
        this.context.placeholderProvider.changedEvent.add(this, this.renderPlaceHolders);
        this.renderPlaceHolders();
        return Promise.resolve();
    }
    onDispose() {
        var _a, _b;
        if ((_a = this.topPlaceholder) === null || _a === void 0 ? void 0 : _a.domElement) {
            ReactDom.unmountComponentAtNode(this.topPlaceholder.domElement);
        }
        if ((_b = this.bottomPlaceholder) === null || _b === void 0 ? void 0 : _b.domElement) {
            ReactDom.unmountComponentAtNode(this.bottomPlaceholder.domElement);
        }
    }
}
exports.default = KhChromeApplicationCustomizer;
//# sourceMappingURL=KhChromeApplicationCustomizer.js.map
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
const sp_webpart_base_1 = require("@microsoft/sp-webpart-base");
const HomeApp_1 = require("./components/HomeApp");
// Tailwind (kh-*) utilities are injected at runtime by <KhRoot> (doc 03 F-3 — precompiled stylesheet).
/** Bump with package-solution.json — visible in F12 console to confirm deploy. */
const KH_HOME_BUILD = '2.0.8.0';
class KhHomeWebPart extends sp_webpart_base_1.BaseClientSideWebPart {
    render() {
        console.info(`[khHome] build ${KH_HOME_BUILD}`);
        this.domElement.classList.add('kh-home-full-bleed');
        const element = React.createElement(HomeApp_1.HomeApp, { context: this.context });
        ReactDom.render(element, this.domElement);
    }
    onDispose() {
        ReactDom.unmountComponentAtNode(this.domElement);
    }
    get dataVersion() {
        return sp_core_library_1.Version.parse('1.0');
    }
    getPropertyPaneConfiguration() {
        // Content is CMS-driven, not property-pane-driven (planning AP-2 / SP-6).
        return { pages: [] };
    }
}
exports.default = KhHomeWebPart;
//# sourceMappingURL=KhHomeWebPart.js.map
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
exports.ChromeCmsPanel = void 0;
const React = __importStar(require("react"));
const SlideOverPanel_1 = require("@shared/components/ui/overlays/SlideOverPanel");
const Input_1 = require("@shared/components/ui/inputs/Input");
const Button_1 = require("@shared/components/ui/inputs/Button");
const PermissionGate_1 = require("@composite/PermissionGate");
const HeaderConfigService_1 = require("@services/config/HeaderConfigService");
const logger_1 = require("@services/integration/logger");
const navigation_1 = require("@constants/navigation");
/**
 * FR-CMS-* entry point for Chrome (Owner-only; per-page Edit buttons under
 * Admin Mode — FR-AM-1 step 2). Full field-registry-driven CMS shell arrives
 * in S10; this is the real, working per-page panel Sprint 3's DoD calls for.
 */
const ChromeCmsPanel = ({ isOpen, onClose, onSaved }) => {
    var _a, _b;
    const [draft, setDraft] = React.useState(navigation_1.DEFAULT_CHROME_CONFIG);
    const [isSaving, setIsSaving] = React.useState(false);
    const [error, setError] = React.useState(undefined);
    React.useEffect(() => {
        if (!isOpen)
            return;
        (0, HeaderConfigService_1.getChromeConfig)().then(setDraft);
    }, [isOpen]);
    const handleSave = async () => {
        setIsSaving(true);
        setError(undefined);
        try {
            await (0, HeaderConfigService_1.saveChromeConfig)(draft);
            onSaved(draft);
            onClose();
        }
        catch (err) {
            logger_1.logger.error('ChromeCmsPanel', 'Failed to save KhChromeConfig', err);
            setError('Could not save changes. Please try again.');
        }
        finally {
            setIsSaving(false);
        }
    };
    return (React.createElement(PermissionGate_1.PermissionGate, { can: "cms.edit" },
        React.createElement(SlideOverPanel_1.SlideOverPanel, { isOpen: isOpen, onClose: onClose, title: "Edit Chrome" },
            React.createElement("div", { className: "kh-flex kh-flex-col kh-gap-4" },
                React.createElement(Input_1.Input, { label: "Site title", value: draft.siteTitle, onChange: (e) => setDraft(Object.assign(Object.assign({}, draft), { siteTitle: e.target.value })) }),
                React.createElement(Input_1.Input, { label: "Classification label", value: draft.classificationLabel, onChange: (e) => setDraft(Object.assign(Object.assign({}, draft), { classificationLabel: e.target.value })) }),
                React.createElement(Input_1.Input, { label: "Footer copyright", value: draft.footerCopyright, onChange: (e) => setDraft(Object.assign(Object.assign({}, draft), { footerCopyright: e.target.value })) }),
                React.createElement(Input_1.Input, { label: "Logo URL (optional \u2014 overrides bundled logo)", value: (_a = draft.logoUrl) !== null && _a !== void 0 ? _a : '', onChange: (e) => setDraft(Object.assign(Object.assign({}, draft), { logoUrl: e.target.value || undefined })) }),
                React.createElement(Input_1.Input, { label: "Header background URL (optional)", value: (_b = draft.headerBackgroundUrl) !== null && _b !== void 0 ? _b : '', onChange: (e) => setDraft(Object.assign(Object.assign({}, draft), { headerBackgroundUrl: e.target.value || undefined })) }),
                error ? (React.createElement("span", { role: "alert", className: "kh-text-xs kh-text-magenta-500" }, error)) : null,
                React.createElement("div", { className: "kh-flex kh-gap-3" },
                    React.createElement(Button_1.Button, { variant: "primary", onClick: handleSave, disabled: isSaving }, isSaving ? 'Saving…' : 'Save'),
                    React.createElement(Button_1.Button, { variant: "outline", onClick: onClose, disabled: isSaving }, "Cancel"))))));
};
exports.ChromeCmsPanel = ChromeCmsPanel;
exports.default = exports.ChromeCmsPanel;
//# sourceMappingURL=ChromeCmsPanel.js.map
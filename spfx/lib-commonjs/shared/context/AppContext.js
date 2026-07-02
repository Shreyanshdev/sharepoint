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
exports.useAppContext = exports.AppProvider = void 0;
const React = __importStar(require("react"));
const spfi_1 = require("@services/integration/spfi");
const permissions_1 = require("@services/security/permissions");
const logger_1 = require("@services/integration/logger");
const AppReactContext = React.createContext(undefined);
/**
 * Root DI/context provider (SP-4). Initializes the shared PnPjs SPFI/GraphFI
 * instances once from whichever SPFx context mounts first (khChrome extension
 * or a page web part), then resolves and exposes the current user's role so
 * every descendant can consume it via useAppContext()/useRole() without each
 * bundle re-deriving it.
 */
const AppProvider = ({ context, children }) => {
    const [role, setRole] = React.useState(undefined);
    const [roleLoading, setRoleLoading] = React.useState(true);
    const [refreshToken, setRefreshToken] = React.useState(0);
    // Bind PnPjs during render, not in useEffect — child useEffects (e.g.
    // TopChrome → getChromeConfig) run before parent effects, so deferring
    // initSp here caused "SPFI not initialized" on first paint.
    (0, spfi_1.initSp)(context);
    (0, spfi_1.initGraph)(context);
    React.useEffect(() => {
        let cancelled = false;
        setRoleLoading(true);
        (0, permissions_1.resolveRole)()
            .then((resolved) => {
            if (!cancelled) {
                setRole(resolved);
                setRoleLoading(false);
            }
        })
            .catch((err) => {
            logger_1.logger.error('AppContext', 'Role resolution failed', err);
            if (!cancelled) {
                setRole('visitor');
                setRoleLoading(false);
            }
        });
        return () => {
            cancelled = true;
        };
    }, [context, refreshToken]);
    const refreshRole = React.useCallback(() => {
        (0, permissions_1.resetRoleCache)();
        setRefreshToken((t) => t + 1);
    }, []);
    const value = React.useMemo(() => ({ spfxContext: context, role, roleLoading, refreshRole }), [context, role, roleLoading, refreshRole]);
    return React.createElement(AppReactContext.Provider, { value: value }, children);
};
exports.AppProvider = AppProvider;
function useAppContext() {
    const ctx = React.useContext(AppReactContext);
    if (!ctx) {
        throw new Error('useAppContext() must be used within an <AppProvider>.');
    }
    return ctx;
}
exports.useAppContext = useAppContext;
//# sourceMappingURL=AppContext.js.map
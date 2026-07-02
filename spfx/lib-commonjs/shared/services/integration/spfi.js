"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSpfxContext = exports.getGraph = exports.initGraph = exports.getSp = exports.initSp = void 0;
const sp_1 = require("@pnp/sp");
require("@pnp/sp/webs");
require("@pnp/sp/lists");
require("@pnp/sp/items");
require("@pnp/sp/fields");
require("@pnp/sp/security/web");
const graph_1 = require("@pnp/graph");
require("@pnp/graph/users");
let spInstance;
let graphInstance;
let contextInstance;
/**
 * Single PnPjs root per page load, bound to whichever SPFx context (web part or
 * application customizer) initializes it first. Both trees share one instance so
 * permission caching (permissions.ts) is consistent across Chrome and page web parts.
 */
function initSp(context) {
    contextInstance = context;
    spInstance = (0, sp_1.spfi)().using((0, sp_1.SPFx)(context));
    return spInstance;
}
exports.initSp = initSp;
function getSp() {
    if (!spInstance) {
        throw new Error('PnPjs SPFI not initialized — call initSp(context) before getSp().');
    }
    return spInstance;
}
exports.getSp = getSp;
function initGraph(context) {
    graphInstance = (0, graph_1.graphfi)().using((0, graph_1.SPFx)(context));
    return graphInstance;
}
exports.initGraph = initGraph;
function getGraph() {
    if (!graphInstance) {
        throw new Error('PnPjs GraphFI not initialized — call initGraph(context) before getGraph().');
    }
    return graphInstance;
}
exports.getGraph = getGraph;
function getSpfxContext() {
    if (!contextInstance) {
        throw new Error('SPFx context not initialized — call initSp(context) first.');
    }
    return contextInstance;
}
exports.getSpfxContext = getSpfxContext;
//# sourceMappingURL=spfi.js.map
import { spfi, SPFI, SPFx as spSPFx } from '@pnp/sp';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import '@pnp/sp/fields';
import '@pnp/sp/security/web';
import { graphfi, GraphFI, SPFx as graphSPFx } from '@pnp/graph';
import '@pnp/graph/users';
import type { WebPartContext } from '@microsoft/sp-webpart-base';
import type { ApplicationCustomizerContext } from '@microsoft/sp-application-base';

export type KhSpfxContext = WebPartContext | ApplicationCustomizerContext;

let spInstance: SPFI | undefined;
let graphInstance: GraphFI | undefined;
let contextInstance: KhSpfxContext | undefined;

/**
 * Single PnPjs root per page load, bound to whichever SPFx context (web part or
 * application customizer) initializes it first. Both trees share one instance so
 * permission caching (permissions.ts) is consistent across Chrome and page web parts.
 */
export function initSp(context: KhSpfxContext): SPFI {
  contextInstance = context;
  spInstance = spfi().using(spSPFx(context));
  return spInstance;
}

export function getSp(): SPFI {
  if (!spInstance) {
    throw new Error('PnPjs SPFI not initialized — call initSp(context) before getSp().');
  }
  return spInstance;
}

export function initGraph(context: KhSpfxContext): GraphFI {
  graphInstance = graphfi().using(graphSPFx(context));
  return graphInstance;
}

export function getGraph(): GraphFI {
  if (!graphInstance) {
    throw new Error('PnPjs GraphFI not initialized — call initGraph(context) before getGraph().');
  }
  return graphInstance;
}

export function getSpfxContext(): KhSpfxContext {
  if (!contextInstance) {
    throw new Error('SPFx context not initialized — call initSp(context) first.');
  }
  return contextInstance;
}

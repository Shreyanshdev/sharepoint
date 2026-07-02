"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFeaturedDocuments = void 0;
require("@pnp/sp/webs");
require("@pnp/sp/lists");
require("@pnp/sp/items");
const spfi_1 = require("@services/integration/spfi");
const logger_1 = require("@services/integration/logger");
const lists_1 = require("@constants/lists");
const home_1 = require("@constants/home");
const DOC_TYPE_TO_FILE_TYPE = {
    Word: 'word',
    Excel: 'excel',
    PowerPoint: 'powerpoint',
    PDF: 'pdf',
    OneNote: 'onenote',
    Visio: 'visio',
    Image: 'image',
    Video: 'video',
};
function toFileType(khDocType) {
    return (khDocType && DOC_TYPE_TO_FILE_TYPE[khDocType]) || 'generic';
}
function toDocumentSummary(item) {
    var _a;
    return {
        id: item.Id,
        name: item.FileLeafRef,
        url: item.FileRef,
        fileType: toFileType(item.KhDocType),
        modified: item.Modified,
        viewCount: (_a = item.KhViewCount) !== null && _a !== void 0 ? _a : undefined,
    };
}
/** FR-HOM-6: files-only filter — the standard SharePoint REST predicate excluding folders. */
const FILES_ONLY_FILTER = 'FSObjType eq 0';
const SELECT_FIELDS = ['Id', 'FileLeafRef', 'FileRef', 'KhDocType', 'Modified', 'KhViewCount'];
/**
 * FR-HOM-7: LibraryPreview documents — curated via config.featuredDocumentIds
 * when present, else an auto-selection proxy.
 *
 * KhFeatured column does not exist yet on KnowledgeLibrary (only KhCategory,
 * KhMarket, KhDocType, KhViewCount, KhDownloadCount, KhAverageRating,
 * KhIsPinned, KhTags are provisioned — see provisioning/02-knowledge-library.ps1).
 * Until a real KhFeatured boolean is provisioned, KhIsPinned desc + Modified desc
 * is used as the "auto-featured" signal.
 */
async function getFeaturedDocuments(config) {
    try {
        const sp = (0, spfi_1.getSp)();
        const list = sp.web.lists.getByTitle(lists_1.LIST_NAMES.knowledgeLibrary);
        if (config.featuredDocumentIds && config.featuredDocumentIds.length > 0) {
            const ids = config.featuredDocumentIds.slice(0, home_1.MAX_LIBRARY_PREVIEW_DOCS);
            const results = await Promise.all(ids.map((id) => list.items
                .getById(id)
                .select(...SELECT_FIELDS)()
                .catch(() => undefined)));
            return results.filter((item) => Boolean(item)).map(toDocumentSummary);
        }
        const items = await list.items
            .select(...SELECT_FIELDS)
            .filter(FILES_ONLY_FILTER)
            .orderBy('KhIsPinned', false)
            .orderBy('Modified', false)
            .top(home_1.MAX_LIBRARY_PREVIEW_DOCS)();
        return items.map(toDocumentSummary);
    }
    catch (err) {
        logger_1.logger.error('DocumentService', 'Failed to load featured documents — returning empty list', err);
        return [];
    }
}
exports.getFeaturedDocuments = getFeaturedDocuments;
//# sourceMappingURL=DocumentService.js.map
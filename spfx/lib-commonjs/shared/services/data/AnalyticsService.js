"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTrendingTags = exports.getMostViewedDocuments = void 0;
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
const FILES_ONLY_FILTER = 'FSObjType eq 0';
/**
 * FR-HOM-8 (Populars — Most Viewed): real telemetry aggregation (S9 Insights)
 * doesn't exist yet, but KhViewCount is a live, provisioned column — this is
 * a real query/sort over real data, not a stub.
 */
async function getMostViewedDocuments() {
    try {
        const sp = (0, spfi_1.getSp)();
        const items = await sp.web.lists
            .getByTitle(lists_1.LIST_NAMES.knowledgeLibrary)
            .items.select('Id', 'FileLeafRef', 'FileRef', 'KhDocType', 'Modified', 'KhViewCount')
            .filter(FILES_ONLY_FILTER)
            .orderBy('KhViewCount', false)
            .top(home_1.MAX_MOST_VIEWED)();
        return items.map(toDocumentSummary);
    }
    catch (err) {
        logger_1.logger.error('AnalyticsService', 'Failed to load most-viewed documents — returning empty list', err);
        return [];
    }
}
exports.getMostViewedDocuments = getMostViewedDocuments;
/**
 * FR-HOM-8 (Populars — Trending Tags): KhTags is a free-text, likely
 * comma-separated column — no tag taxonomy/index exists yet (out of scope
 * this sprint). Aggregation is real (client-side frequency count over live
 * KhTags values), just not backed by a proper taxonomy.
 */
async function getTrendingTags() {
    var _a;
    try {
        const sp = (0, spfi_1.getSp)();
        const items = await sp.web.lists
            .getByTitle(lists_1.LIST_NAMES.knowledgeLibrary)
            .items.select('KhTags')
            .filter(`${FILES_ONLY_FILTER} and KhTags ne null`)();
        const counts = new Map();
        for (const item of items) {
            if (!item.KhTags)
                continue;
            for (const rawTag of item.KhTags.split(',')) {
                const tag = rawTag.trim();
                if (!tag)
                    continue;
                counts.set(tag, ((_a = counts.get(tag)) !== null && _a !== void 0 ? _a : 0) + 1);
            }
        }
        return Array.from(counts.entries())
            .map(([tag, count]) => ({ tag, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, home_1.MAX_TRENDING_TAGS);
    }
    catch (err) {
        logger_1.logger.error('AnalyticsService', 'Failed to load trending tags — returning empty list', err);
        return [];
    }
}
exports.getTrendingTags = getTrendingTags;
//# sourceMappingURL=AnalyticsService.js.map
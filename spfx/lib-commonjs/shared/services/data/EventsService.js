"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEvent = exports.getUpcomingEvents = void 0;
require("@pnp/sp/webs");
require("@pnp/sp/lists");
require("@pnp/sp/items");
const spfi_1 = require("@services/integration/spfi");
const logger_1 = require("@services/integration/logger");
const lists_1 = require("@constants/lists");
const home_1 = require("@constants/home");
function toEvent(item) {
    var _a, _b, _c, _d;
    return {
        id: item.Id,
        title: item.Title,
        eventDate: item.KhEventDate,
        location: (_a = item.KhEventLocation) !== null && _a !== void 0 ? _a : undefined,
        description: (_b = item.KhEventDescription) !== null && _b !== void 0 ? _b : undefined,
        eventUrl: (_d = (_c = item.KhEventUrl) === null || _c === void 0 ? void 0 : _c.Url) !== null && _d !== void 0 ? _d : undefined,
    };
}
/**
 * FR-HOM-4: fetches upcoming (future-only) KhEvents, sorted ascending by date,
 * capped at MAX_UPCOMING_EVENTS. De-duplication is inherent (one fetch, keyed
 * by list item Id) — "no duplication of events" (dev note 4) does not require
 * a sync engine, just the standard single-fetch read this function already is.
 */
async function getUpcomingEvents() {
    try {
        const sp = (0, spfi_1.getSp)();
        const nowIso = new Date().toISOString();
        const items = await sp.web.lists
            .getByTitle(lists_1.LIST_NAMES.events)
            .items.filter(`KhEventDate ge datetime'${nowIso}'`)
            .orderBy('KhEventDate', true)
            .top(home_1.MAX_UPCOMING_EVENTS)();
        const seen = new Set();
        const events = [];
        for (const item of items) {
            if (seen.has(item.Id))
                continue;
            seen.add(item.Id);
            events.push(toEvent(item));
        }
        return events;
    }
    catch (err) {
        logger_1.logger.error('EventsService', 'Failed to load KhEvents — returning empty list', err);
        return [];
    }
}
exports.getUpcomingEvents = getUpcomingEvents;
/**
 * FR-HOM-5: creates a KhEvents item. Thumbnail upload is out of scope this
 * pass (SharePoint attachment/image upload is nontrivial) — follow-up item.
 */
async function createEvent(input) {
    var _a, _b;
    const sp = (0, spfi_1.getSp)();
    const list = sp.web.lists.getByTitle(lists_1.LIST_NAMES.events);
    const result = await list.items.add({
        Title: input.title,
        KhEventDate: input.eventDate,
        KhEventLocation: (_a = input.location) !== null && _a !== void 0 ? _a : null,
        KhEventDescription: (_b = input.description) !== null && _b !== void 0 ? _b : null,
        KhEventUrl: input.eventUrl ? { Url: input.eventUrl } : null,
    });
    const created = await list.items.getById(result.data.Id).select('Id', 'Title', 'KhEventDate', 'KhEventLocation', 'KhEventDescription', 'KhEventUrl')();
    return toEvent(created);
}
exports.createEvent = createEvent;
//# sourceMappingURL=EventsService.js.map
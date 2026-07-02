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
exports.useHomeData = void 0;
const React = __importStar(require("react"));
const HomeConfigService_1 = require("@services/config/HomeConfigService");
const EventsService_1 = require("@services/data/EventsService");
const DocumentService_1 = require("@services/data/DocumentService");
const AnalyticsService_1 = require("@services/data/AnalyticsService");
const SmeService_1 = require("@services/data/SmeService");
const home_1 = require("@constants/home");
/**
 * Loads every Home data source in parallel (each service already fails soft
 * to an empty array/bundled default on its own, per HeaderConfigService's
 * pattern) so one slow/broken list never blocks the rest of the page.
 */
function useHomeData() {
    const [config, setConfig] = React.useState(home_1.DEFAULT_HOME_CONFIG);
    const [events, setEvents] = React.useState([]);
    const [featuredDocuments, setFeaturedDocuments] = React.useState([]);
    const [mostViewed, setMostViewed] = React.useState([]);
    const [trendingTags, setTrendingTags] = React.useState([]);
    const [experts, setExperts] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    React.useEffect(() => {
        let cancelled = false;
        (async () => {
            const loadedConfig = await (0, HomeConfigService_1.getHomeConfig)();
            if (cancelled)
                return;
            setConfig(loadedConfig);
            const [loadedEvents, loadedFeatured, loadedMostViewed, loadedTags, loadedExperts] = await Promise.all([
                (0, EventsService_1.getUpcomingEvents)(),
                (0, DocumentService_1.getFeaturedDocuments)(loadedConfig),
                (0, AnalyticsService_1.getMostViewedDocuments)(),
                (0, AnalyticsService_1.getTrendingTags)(),
                (0, SmeService_1.getTopExperts)(),
            ]);
            if (cancelled)
                return;
            setEvents(loadedEvents);
            setFeaturedDocuments(loadedFeatured);
            setMostViewed(loadedMostViewed);
            setTrendingTags(loadedTags);
            setExperts(loadedExperts);
            setLoading(false);
        })();
        return () => {
            cancelled = true;
        };
    }, []);
    const addEvent = React.useCallback((event) => {
        setEvents((prev) => {
            if (prev.some((existing) => existing.id === event.id))
                return prev;
            return [...prev, event].sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());
        });
    }, []);
    return { config, events, featuredDocuments, mostViewed, trendingTags, experts, loading, addEvent };
}
exports.useHomeData = useHomeData;
//# sourceMappingURL=useHomeData.js.map
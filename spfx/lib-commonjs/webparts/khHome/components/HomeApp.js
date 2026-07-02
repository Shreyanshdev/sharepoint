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
exports.HomeApp = void 0;
const React = __importStar(require("react"));
const KhRoot_1 = require("@shared/components/KhRoot");
const AppContext_1 = require("@context/AppContext");
const home_1 = require("@constants/home");
const resolveNavUrl_1 = require("@utils/resolveNavUrl");
const useHomeData_1 = require("../hooks/useHomeData");
const Hero_1 = require("./Hero");
const FeaturedVideo_1 = require("./FeaturedVideo");
const QuickLinks_1 = require("./QuickLinks");
const UpcomingEvents_1 = require("./UpcomingEvents");
const AddEventModal_1 = require("./AddEventModal");
const LibraryPreview_1 = require("./LibraryPreview");
const Populars_1 = require("./Populars");
const TopExperts_1 = require("./TopExperts");
const SmeFinderCta_1 = require("./SmeFinderCta");
/**
 * Figma Homepage composite layout:
 *  - Full-width hero band (text left, featured video right)
 *  - White panel with rounded top overlapping hero (Quick Links | Events)
 *  - Remaining sections on white background
 */
const HomeContent = () => {
    const { spfxContext } = (0, AppContext_1.useAppContext)();
    const webAbsoluteUrl = spfxContext.pageContext.web.absoluteUrl;
    const { config, events, featuredDocuments, mostViewed, trendingTags, experts, loading, addEvent } = (0, useHomeData_1.useHomeData)();
    const [isAddEventOpen, setIsAddEventOpen] = React.useState(false);
    return (React.createElement("div", { className: "kh-relative kh-w-full kh-bg-white" },
        React.createElement("section", { className: "kh-relative kh-w-screen kh-ml-[calc(50%_-_50vw)] kh-mr-[calc(50%_-_50vw)] kh-overflow-hidden kh-bg-[#0E2B63]" },
            React.createElement(Hero_1.HeroBackgroundLayers, { heroBackgroundUrl: config.heroBackgroundUrl }),
            React.createElement("div", { className: `kh-relative kh-z-10 kh-mx-auto kh-px-6 kh-pb-20 kh-pt-8 md:kh-px-10 lg:kh-px-12 ${home_1.HOME_MAX_WIDTH_CLASS}` },
                React.createElement("div", { className: "kh-grid kh-grid-cols-1 kh-items-center kh-gap-10 xl:kh-grid-cols-[minmax(0,1fr)_680px] xl:kh-gap-8" },
                    React.createElement("div", null,
                        React.createElement(Hero_1.Hero, { config: config })),
                    React.createElement("div", { className: "xl:kh-w-full xl:kh-min-w-0 xl:kh-justify-self-end xl:kh-pt-4" },
                        React.createElement(FeaturedVideo_1.FeaturedVideo, { config: config }))))),
        React.createElement("section", { className: "kh-relative kh-z-10 kh--mt-14 kh-rounded-t-[40px] kh-bg-white kh-px-6 kh-py-10 md:kh-px-10 lg:kh-px-12" },
            React.createElement("div", { className: `kh-mx-auto ${home_1.HOME_MAX_WIDTH_CLASS}` },
                React.createElement("div", { className: "kh-grid kh-grid-cols-1 kh-gap-12 xl:kh-grid-cols-2 xl:kh-gap-10" },
                    React.createElement(QuickLinks_1.QuickLinks, { quickLinks: config.quickLinks, webAbsoluteUrl: webAbsoluteUrl }),
                    React.createElement(UpcomingEvents_1.UpcomingEvents, { events: events, loading: loading, onAddEventClick: () => setIsAddEventOpen(true), seeAllUrl: (0, resolveNavUrl_1.resolveNavUrl)('/library', webAbsoluteUrl) })))),
        React.createElement("div", { className: "kh-bg-white kh-px-6 kh-pb-16 kh-pt-4 md:kh-px-10 lg:kh-px-12" },
            React.createElement("div", { className: `kh-mx-auto kh-flex kh-flex-col kh-gap-16 ${home_1.HOME_MAX_WIDTH_CLASS}` },
                React.createElement(LibraryPreview_1.LibraryPreview, { documents: featuredDocuments, loading: loading }),
                React.createElement(Populars_1.Populars, { mostViewed: mostViewed, trendingTags: trendingTags, loading: loading }),
                React.createElement(TopExperts_1.TopExperts, { experts: experts, loading: loading }),
                React.createElement(SmeFinderCta_1.SmeFinderCta, { config: config, webAbsoluteUrl: webAbsoluteUrl }))),
        React.createElement(AddEventModal_1.AddEventModal, { isOpen: isAddEventOpen, onClose: () => setIsAddEventOpen(false), onCreated: addEvent })));
};
const HomeApp = ({ context }) => (React.createElement(AppContext_1.AppProvider, { context: context },
    React.createElement(KhRoot_1.KhRoot, { className: "kh-bg-white" },
        React.createElement(HomeContent, null))));
exports.HomeApp = HomeApp;
exports.default = exports.HomeApp;
//# sourceMappingURL=HomeApp.js.map
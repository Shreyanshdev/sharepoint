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
exports.UpcomingEvents = void 0;
const React = __importStar(require("react"));
const Button_1 = require("@ui/inputs/Button");
const EmptyState_1 = require("@ui/feedback/states/EmptyState");
const Skeleton_1 = require("@ui/feedback/states/Skeleton");
const useCan_1 = require("@hooks/useCan");
const generateIcs_1 = require("../utils/generateIcs");
const MONTH_FORMATTER = new Intl.DateTimeFormat('en-US', { month: 'short' });
const DATE_TIME_FORMATTER = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
});
const CARD_WIDTH = 280;
const EventCard = ({ event, canAdd }) => {
    const date = new Date(event.eventDate);
    const month = MONTH_FORMATTER.format(date).toUpperCase();
    const day = date.getDate();
    const imageStyle = event.imageUrl
        ? {
            backgroundImage: `linear-gradient(180deg, rgba(14,43,99,0.1) 0%, rgba(14,43,99,0.55) 100%), url(${event.imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }
        : {
            backgroundImage: 'linear-gradient(135deg, #161B3B 0%, #0E2B63 100%)',
        };
    return (React.createElement("article", { className: "kh-flex kh-h-full kh-w-[280px] kh-shrink-0 kh-flex-col kh-overflow-hidden kh-rounded-[20px] kh-bg-white kh-shadow-card", style: { scrollSnapAlign: 'start' } },
        React.createElement("div", { className: "kh-relative kh-h-[160px] kh-w-full", style: imageStyle },
            React.createElement("div", { className: "kh-absolute kh-left-4 kh-top-4 kh-flex kh-flex-col kh-text-white" },
                React.createElement("span", { className: "kh-text-xs kh-font-semibold kh-uppercase kh-tracking-wider" }, month),
                React.createElement("span", { className: "kh-text-[32px] kh-font-bold kh-leading-none" }, day))),
        React.createElement("div", { className: "kh-flex kh-flex-1 kh-flex-col kh-gap-3 kh-p-5" },
            React.createElement("h4", { className: "kh-text-base kh-font-semibold kh-leading-snug kh-text-navy-900" }, event.title),
            React.createElement("p", { className: "kh-text-sm kh-font-medium kh-text-blue-700" }, DATE_TIME_FORMATTER.format(date)),
            React.createElement("hr", { className: "kh-border-border-200" }),
            event.inviteOnly ? (React.createElement("span", { className: "kh-inline-flex kh-h-8 kh-w-fit kh-items-center kh-rounded-pill kh-border kh-border-border-300 kh-px-4 kh-text-xs kh-font-semibold kh-uppercase kh-tracking-wide kh-text-ink-500" }, "By Invite Only")) : canAdd ? (React.createElement(Button_1.Button, { variant: "outline", size: "small", onClick: () => (0, generateIcs_1.downloadIcs)(event), className: "kh-w-fit kh-rounded-pill" }, "Add to Calendar")) : null)));
};
/**
 * FR-HOM-4 — Figma Event.svg: 280×330 cards, horizontal row + dots below.
 */
const UpcomingEvents = ({ events, loading, onAddEventClick, seeAllUrl, }) => {
    const { can: canAddEvent } = (0, useCan_1.useCan)('home.addEvent');
    const scrollerRef = React.useRef(null);
    const [activeIndex, setActiveIndex] = React.useState(0);
    const pageCount = Math.max(1, Math.ceil(events.length / 3));
    const scrollToPage = (page) => {
        const el = scrollerRef.current;
        if (!el)
            return;
        const clamped = Math.max(0, Math.min(page, pageCount - 1));
        el.scrollTo({ left: clamped * CARD_WIDTH * 3, behavior: 'smooth' });
        setActiveIndex(clamped);
    };
    return (React.createElement("section", { className: "kh-flex kh-flex-col kh-gap-5" },
        React.createElement("div", { className: "kh-flex kh-flex-wrap kh-items-start kh-justify-between kh-gap-3" },
            React.createElement("div", { className: "kh-flex kh-flex-col kh-gap-1" },
                React.createElement("h2", { className: "kh-text-[22px] kh-font-semibold kh-text-navy-900" }, "Upcoming Events"),
                canAddEvent ? (React.createElement("button", { type: "button", onClick: onAddEventClick, className: "kh-w-fit kh-text-sm kh-font-medium kh-text-blue-700 hover:kh-underline" }, "+ Add Event")) : null),
            React.createElement("a", { href: seeAllUrl, className: "kh-text-sm kh-font-medium kh-text-navy-900 kh-underline hover:kh-text-blue-700" }, "See all")),
        loading ? (React.createElement(Skeleton_1.Skeleton, { variant: "grid", count: 3 })) : events.length === 0 ? (React.createElement(EmptyState_1.EmptyState, { title: "No upcoming events", description: "Check back soon for new events." })) : (React.createElement(React.Fragment, null,
            React.createElement("div", { ref: scrollerRef, className: "kh-flex kh-gap-5 kh-overflow-x-auto kh-pb-2 kh-scroll-smooth", style: { scrollSnapType: 'x mandatory' } }, events.map((event) => (React.createElement(EventCard, { key: event.id, event: event, canAdd: canAddEvent })))),
            events.length > 3 ? (React.createElement("div", { className: "kh-flex kh-items-center kh-justify-center kh-gap-3" },
                React.createElement("button", { type: "button", "aria-label": "Previous events", onClick: () => scrollToPage(activeIndex - 1), className: "kh-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-pill kh-border kh-border-border-200 kh-text-navy-900" }, "\u2039"),
                React.createElement("div", { className: "kh-flex kh-gap-2" }, Array.from({ length: pageCount }, (_, i) => (React.createElement("button", { key: i, type: "button", "aria-label": `Go to page ${i + 1}`, "aria-current": i === activeIndex, onClick: () => scrollToPage(i), className: `kh-h-2 kh-w-2 kh-rounded-pill ${i === activeIndex ? 'kh-bg-navy-900' : 'kh-bg-border-300'}` })))),
                React.createElement("button", { type: "button", "aria-label": "Next events", onClick: () => scrollToPage(activeIndex + 1), className: "kh-flex kh-h-8 kh-w-8 kh-items-center kh-justify-center kh-rounded-pill kh-border kh-border-border-200 kh-text-navy-900" }, "\u203A"))) : null))));
};
exports.UpcomingEvents = UpcomingEvents;
exports.default = exports.UpcomingEvents;
//# sourceMappingURL=UpcomingEvents.js.map
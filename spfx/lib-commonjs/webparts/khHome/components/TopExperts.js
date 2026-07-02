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
exports.TopExperts = void 0;
const React = __importStar(require("react"));
const Card_1 = require("@ui/data-display/Card");
const Avatar_1 = require("@ui/data-display/Avatar");
const Tabs_1 = require("@ui/data-display/Tabs");
const Pagination_1 = require("@ui/data-display/Pagination");
const Button_1 = require("@ui/inputs/Button");
const EmptyState_1 = require("@ui/feedback/states/EmptyState");
const Skeleton_1 = require("@ui/feedback/states/Skeleton");
const PAGE_SIZE = 4;
function teamsChatUrl(mail) {
    return `https://teams.microsoft.com/l/chat/0/0?users=${encodeURIComponent(mail)}`;
}
const ExpertCard = ({ expert }) => (React.createElement(Card_1.Card, { className: "kh-flex kh-flex-col kh-items-center kh-gap-3 kh-p-5 kh-text-center" },
    React.createElement(Avatar_1.Avatar, { name: expert.displayName, src: expert.photoUrl, size: "lg" }),
    React.createElement("div", null,
        React.createElement("p", { className: "kh-text-sm kh-font-semibold kh-text-navy-900" }, expert.displayName),
        expert.jobTitle ? React.createElement("p", { className: "kh-text-xs kh-text-ink-500" }, expert.jobTitle) : null),
    React.createElement("div", { className: "kh-flex kh-gap-2" }, expert.mail ? (React.createElement(React.Fragment, null,
        React.createElement(Button_1.Button, { variant: "outline", size: "small", onClick: () => window.open(`mailto:${expert.mail}`, '_self') }, "Email"),
        React.createElement(Button_1.Button, { variant: "outline", size: "small", onClick: () => window.open(teamsChatUrl(expert.mail), '_blank', 'noopener') }, "Teams"))) : null)));
/**
 * FR-HOM-9: capability tabs filtering ISmeProfile[]. Real capability grouping
 * has no data source yet (Graph users don't carry a capability taxonomy, and
 * KhSmeDirectory curation is S8 scope) — SmeService buckets every profile
 * into a single "All Capabilities" group, so only one tab renders today. The
 * Tabs primitive is still wired so a real capability source can add tabs
 * later without a UI rewrite.
 */
const TopExperts = ({ experts, loading }) => {
    const capabilities = React.useMemo(() => {
        const set = new Set(experts.map((expert) => { var _a; return (_a = expert.capability) !== null && _a !== void 0 ? _a : 'All Capabilities'; }));
        return Array.from(set);
    }, [experts]);
    const [activeTab, setActiveTab] = React.useState(0);
    const [page, setPage] = React.useState(1);
    const activeCapability = capabilities[activeTab];
    const filtered = experts.filter((expert) => { var _a; return ((_a = expert.capability) !== null && _a !== void 0 ? _a : 'All Capabilities') === activeCapability; });
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const tabs = capabilities.map((capability) => ({
        label: capability,
        content: (React.createElement("div", { className: "kh-grid kh-grid-cols-2 kh-gap-4 md:kh-grid-cols-4" }, paged.map((expert) => (React.createElement(ExpertCard, { key: expert.id, expert: expert }))))),
    }));
    return (React.createElement("section", { className: "kh-flex kh-flex-col kh-gap-4" },
        React.createElement("h2", { className: "kh-text-xl kh-font-semibold kh-text-navy-900" }, "Top Experts"),
        loading ? (React.createElement(Skeleton_1.Skeleton, { variant: "grid", count: 4 })) : experts.length === 0 ? (React.createElement(EmptyState_1.EmptyState, { title: "No experts found", description: "Expert profiles will appear here once synced." })) : (React.createElement(React.Fragment, null,
            React.createElement(Tabs_1.Tabs, { tabs: tabs, activeIndex: activeTab, onChange: (index) => {
                    setActiveTab(index);
                    setPage(1);
                } }),
            totalPages > 1 ? (React.createElement(Pagination_1.Pagination, { current: page, total: totalPages, onChange: setPage, variant: "numbered", className: "kh-justify-center" })) : null))));
};
exports.TopExperts = TopExperts;
exports.default = exports.TopExperts;
//# sourceMappingURL=TopExperts.js.map
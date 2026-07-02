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
exports.Populars = void 0;
const React = __importStar(require("react"));
const Card_1 = require("@ui/data-display/Card");
const FileTypeIcon_1 = require("@ui/data-display/FileTypeIcon");
const Tag_1 = require("@ui/inputs/Tag");
const EmptyState_1 = require("@ui/feedback/states/EmptyState");
const Skeleton_1 = require("@ui/feedback/states/Skeleton");
const formatCount_1 = require("@utils/formatCount");
/**
 * FR-HOM-8: "Most Viewed" ranked list + "Trending Tags" chips. No Figma pixel
 * reference exists for this section — built from the written requirement
 * with the existing Card/Tag primitives and navy/gold palette.
 */
const Populars = ({ mostViewed, trendingTags, loading }) => (React.createElement("section", { className: "kh-grid kh-grid-cols-1 kh-gap-6 lg:kh-grid-cols-2" },
    React.createElement(Card_1.Card, { className: "kh-flex kh-flex-col kh-gap-4" },
        React.createElement("h2", { className: "kh-text-xl kh-font-semibold kh-text-navy-900" }, "Most Viewed"),
        loading ? (React.createElement(Skeleton_1.Skeleton, { variant: "list", count: 5 })) : mostViewed.length === 0 ? (React.createElement(EmptyState_1.EmptyState, { title: "No view data yet", description: "Documents will rank here once viewed." })) : (React.createElement("ol", { className: "kh-flex kh-flex-col kh-gap-3" }, mostViewed.map((doc, index) => {
            var _a;
            return (React.createElement("li", { key: doc.id, className: "kh-flex kh-items-center kh-gap-3" },
                React.createElement("span", { className: "kh-w-5 kh-text-sm kh-font-semibold kh-text-slate-400" }, index + 1),
                React.createElement(FileTypeIcon_1.FileTypeIcon, { type: doc.fileType, label: doc.fileType }),
                React.createElement("span", { className: "kh-flex-1 kh-truncate kh-text-sm kh-font-medium kh-text-navy-900" }, doc.name),
                React.createElement("span", { className: "kh-text-xs kh-text-ink-500" },
                    (0, formatCount_1.formatCount)((_a = doc.viewCount) !== null && _a !== void 0 ? _a : 0),
                    " views")));
        })))),
    React.createElement(Card_1.Card, { className: "kh-flex kh-flex-col kh-gap-4" },
        React.createElement("h2", { className: "kh-text-xl kh-font-semibold kh-text-navy-900" }, "Trending Tags"),
        loading ? (React.createElement(Skeleton_1.Skeleton, { variant: "list", count: 3 })) : trendingTags.length === 0 ? (React.createElement(EmptyState_1.EmptyState, { title: "No tags yet", description: "Trending tags will appear as documents are tagged." })) : (React.createElement("div", { className: "kh-flex kh-flex-wrap kh-gap-2" }, trendingTags.map((trending) => (React.createElement(Tag_1.Tag, { key: trending.tag, variant: "tag" },
            trending.tag,
            " \u00B7 ",
            trending.count))))))));
exports.Populars = Populars;
exports.default = exports.Populars;
//# sourceMappingURL=Populars.js.map
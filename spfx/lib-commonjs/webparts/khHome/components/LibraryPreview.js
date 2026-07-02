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
exports.LibraryPreview = void 0;
const React = __importStar(require("react"));
const Card_1 = require("@ui/data-display/Card");
const Carousel_1 = require("@ui/data-display/Carousel");
const FileTypeIcon_1 = require("@ui/data-display/FileTypeIcon");
const Button_1 = require("@ui/inputs/Button");
const EmptyState_1 = require("@ui/feedback/states/EmptyState");
const Skeleton_1 = require("@ui/feedback/states/Skeleton");
const MODIFIED_FORMATTER = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
/** FR-HOM-7 — Carousel.png doc-card pattern: title, meta line, "VIEW FILE" pill. */
const DocumentCard = ({ document }) => (React.createElement(Card_1.Card, { className: "kh-flex kh-h-full kh-flex-col kh-gap-3" },
    React.createElement(FileTypeIcon_1.FileTypeIcon, { type: document.fileType, label: document.fileType }),
    React.createElement("h4", { className: "kh-text-base kh-font-semibold kh-text-navy-900" }, document.name),
    React.createElement("p", { className: "kh-text-xs kh-text-ink-500" },
        MODIFIED_FORMATTER.format(new Date(document.modified)),
        " \u00B7 ",
        document.fileType.toUpperCase()),
    React.createElement(Button_1.Button, { variant: "outline", size: "small", className: "kh-w-fit", onClick: () => window.open(document.url, '_blank', 'noopener') },
        React.createElement("span", { "aria-hidden": "true" }, "\u25CE"),
        " VIEW FILE")));
/** FR-HOM-7: curated (config.featuredDocumentIds) or auto-selected (KhIsPinned+Modified) library docs. */
const LibraryPreview = ({ documents, loading }) => (React.createElement("section", { className: "kh-flex kh-flex-col kh-gap-4" },
    React.createElement("h2", { className: "kh-text-xl kh-font-semibold kh-text-navy-900" }, "Library Preview"),
    loading ? (React.createElement(Skeleton_1.Skeleton, { variant: "grid", count: 3 })) : documents.length === 0 ? (React.createElement(EmptyState_1.EmptyState, { title: "No documents yet", description: "Featured documents will appear here once published." })) : (React.createElement(Carousel_1.Carousel, { "aria-label": "Library preview documents" }, documents.map((document) => (React.createElement(DocumentCard, { key: document.id, document: document })))))));
exports.LibraryPreview = LibraryPreview;
exports.default = exports.LibraryPreview;
//# sourceMappingURL=LibraryPreview.js.map
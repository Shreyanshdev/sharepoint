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
exports.AddEventModal = void 0;
const React = __importStar(require("react"));
const Modal_1 = require("@ui/overlays/Modal");
const Input_1 = require("@ui/inputs/Input");
const Button_1 = require("@ui/inputs/Button");
const EventsService_1 = require("@services/data/EventsService");
const logger_1 = require("@services/integration/logger");
const EMPTY_FORM = { title: '', eventDate: '', location: '', description: '', eventUrl: '' };
/**
 * FR-HOM-5: Owner+Member "Add Event" form (title/date/location/description/url).
 * Thumbnail upload is out of scope this pass — SharePoint attachment/image
 * upload is nontrivial and not part of this sprint; noted as a follow-up.
 */
const AddEventModal = ({ isOpen, onClose, onCreated }) => {
    const [form, setForm] = React.useState(EMPTY_FORM);
    const [saving, setSaving] = React.useState(false);
    const [error, setError] = React.useState(undefined);
    const handleChange = (field) => (event) => {
        setForm((prev) => (Object.assign(Object.assign({}, prev), { [field]: event.target.value })));
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!form.title || !form.eventDate) {
            setError('Title and date are required.');
            return;
        }
        setSaving(true);
        setError(undefined);
        try {
            // datetime-local inputs yield "YYYY-MM-DDTHH:mm" (no timezone/seconds) — normalize to ISO for KhEventDate.
            const created = await (0, EventsService_1.createEvent)(Object.assign(Object.assign({}, form), { eventDate: new Date(form.eventDate).toISOString() }));
            onCreated(created);
            setForm(EMPTY_FORM);
            onClose();
        }
        catch (err) {
            logger_1.logger.error('AddEventModal', 'Failed to create event', err);
            setError('Could not save the event. Please try again.');
        }
        finally {
            setSaving(false);
        }
    };
    return (React.createElement(Modal_1.Modal, { isOpen: isOpen, onClose: onClose, title: "Add Event" },
        React.createElement("form", { onSubmit: handleSubmit, className: "kh-flex kh-flex-col kh-gap-4" },
            React.createElement(Input_1.Input, { label: "Title", required: true, value: form.title, onChange: handleChange('title') }),
            React.createElement(Input_1.Input, { label: "Date & time", type: "datetime-local", required: true, value: form.eventDate, onChange: handleChange('eventDate') }),
            React.createElement(Input_1.Input, { label: "Location", value: form.location, onChange: handleChange('location') }),
            React.createElement(Input_1.Input, { label: "Description", value: form.description, onChange: handleChange('description') }),
            React.createElement(Input_1.Input, { label: "Event URL", type: "url", value: form.eventUrl, onChange: handleChange('eventUrl') }),
            error ? (React.createElement("p", { role: "alert", className: "kh-text-sm kh-text-magenta-500" }, error)) : null,
            React.createElement("div", { className: "kh-flex kh-justify-end kh-gap-3" },
                React.createElement(Button_1.Button, { type: "button", variant: "ghost", onClick: onClose, disabled: saving }, "Cancel"),
                React.createElement(Button_1.Button, { type: "submit", variant: "primary", disabled: saving }, saving ? 'Saving…' : 'Save Event')))));
};
exports.AddEventModal = AddEventModal;
exports.default = exports.AddEventModal;
//# sourceMappingURL=AddEventModal.js.map
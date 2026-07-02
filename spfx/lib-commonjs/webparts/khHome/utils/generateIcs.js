"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.downloadIcs = exports.generateIcs = void 0;
/** UTC "basic format" per RFC 5545 (e.g. 20260702T090000Z) — required for DTSTAMP/DTSTART/DTEND. */
function toIcsUtcDate(date) {
    return `${date.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`;
}
/** Escapes text-value special chars per RFC 5545 §3.3.11. */
function escapeIcsText(value) {
    return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}
const ONE_HOUR_MS = 60 * 60 * 1000;
/**
 * FR-HOM-4: builds a minimal single-VEVENT .ics string for an IEvent. No
 * end-time field exists on IEvent, so the event is assumed 1 hour long — a
 * reasonable default for a calendar invite when the source data has no
 * duration.
 */
function generateIcs(event) {
    const start = new Date(event.eventDate);
    const end = new Date(start.getTime() + ONE_HOUR_MS);
    const now = new Date();
    const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//BAT Knowledge Hub//Home//EN',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        `UID:kh-event-${event.id}@bat-knowledge-hub`,
        `DTSTAMP:${toIcsUtcDate(now)}`,
        `DTSTART:${toIcsUtcDate(start)}`,
        `DTEND:${toIcsUtcDate(end)}`,
        `SUMMARY:${escapeIcsText(event.title)}`,
    ];
    if (event.location) {
        lines.push(`LOCATION:${escapeIcsText(event.location)}`);
    }
    if (event.description) {
        lines.push(`DESCRIPTION:${escapeIcsText(event.description)}`);
    }
    if (event.eventUrl) {
        lines.push(`URL:${escapeIcsText(event.eventUrl)}`);
    }
    lines.push('END:VEVENT', 'END:VCALENDAR');
    return lines.join('\r\n');
}
exports.generateIcs = generateIcs;
/** Triggers a browser download of the .ics via a Blob + anchor click (no external library, FR-HOM-4). */
function downloadIcs(event) {
    const ics = generateIcs(event);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${event.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'event'}.ics`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
}
exports.downloadIcs = downloadIcs;
//# sourceMappingURL=generateIcs.js.map
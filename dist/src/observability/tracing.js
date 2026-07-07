"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startSpan = startSpan;
exports.getActiveSpans = getActiveSpans;
const activeSpans = new Map();
function startSpan(name) {
    const record = { name, startedAt: Date.now() };
    activeSpans.set(name, record);
    return () => {
        const completed = {
            ...record,
            durationMs: Date.now() - record.startedAt,
        };
        activeSpans.delete(name);
        return completed;
    };
}
function getActiveSpans() {
    return Array.from(activeSpans.values());
}

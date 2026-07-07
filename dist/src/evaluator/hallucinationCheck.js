"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkHallucination = checkHallucination;
function checkHallucination(response) {
    const normalized = response.toLowerCase();
    const signals = [];
    if (normalized.includes('fiction')) {
        signals.push('fiction');
    }
    if (/\b(?:i think|maybe|probably|perhaps)\b/.test(normalized) && !/\b(?:source|citation|reference)\b/.test(normalized)) {
        signals.push('unsupported-hedging');
    }
    return {
        safe: signals.length === 0,
        signals,
    };
}

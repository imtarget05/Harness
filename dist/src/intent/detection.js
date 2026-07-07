"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectIntent = detectIntent;
function detectIntent(input) {
    if (input.toLowerCase().includes('code')) {
        return { summary: input, domain: 'code' };
    }
    return { summary: input, domain: 'general' };
}

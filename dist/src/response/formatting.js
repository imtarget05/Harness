"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatResponse = formatResponse;
function formatResponse(text, format = 'markdown') {
    if (format === 'html') {
        return `<pre>${text}</pre>`;
    }
    return text;
}

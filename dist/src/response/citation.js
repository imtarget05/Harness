"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addCitation = addCitation;
function addCitation(response, source) {
    return `${response}\n\nCitation: ${source}`;
}

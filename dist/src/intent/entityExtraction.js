"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractEntities = extractEntities;
/**
 * Entity extraction placeholder.
 * Returns a list of simple tokenized words as entities.
 */
function extractEntities(input) {
    return input.split(/\\s+/).filter((t) => t.length > 2);
}

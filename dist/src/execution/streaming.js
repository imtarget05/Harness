"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeStreaming = executeStreaming;
/**
 * Streaming executor placeholder.
 * Returns an async generator yielding intermediate results.
 */
async function* executeStreaming(steps) {
    for (const step of steps) {
        const result = await step();
        yield result;
    }
}

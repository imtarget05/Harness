"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.streamResponse = streamResponse;
async function* streamResponse(message, options = {}) {
    const chunkSize = Math.max(1, options.chunkSize ?? 10);
    const delayMs = Math.max(0, options.delayMs ?? 0);
    for (let index = 0; index < message.length; index += chunkSize) {
        if (options.signal?.aborted) {
            return;
        }
        yield message.slice(index, index + chunkSize);
        if (delayMs > 0) {
            await new Promise((resolve) => setTimeout(resolve, delayMs));
        }
    }
}

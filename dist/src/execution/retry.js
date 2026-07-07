"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeWithRetry = executeWithRetry;
async function executeWithRetry(fn, maxAttempts = 3, delayMs = 200) {
    if (maxAttempts < 1) {
        throw new Error('maxAttempts must be at least 1');
    }
    let attempt = 0;
    let lastError;
    while (attempt < maxAttempts) {
        try {
            return await fn();
        }
        catch (err) {
            lastError = err;
            attempt += 1;
            if (attempt >= maxAttempts) {
                break;
            }
            await new Promise((resolve) => setTimeout(resolve, Math.max(0, delayMs)));
        }
    }
    throw lastError instanceof Error ? lastError : new Error('Retry attempts exhausted');
}

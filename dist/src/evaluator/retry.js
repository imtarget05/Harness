"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateWithRetry = evaluateWithRetry;
async function evaluateWithRetry(evalFn, maxAttempts = 2) {
    if (maxAttempts < 1) {
        throw new Error('maxAttempts must be at least 1');
    }
    let attempt = 0;
    let lastError;
    while (attempt < maxAttempts) {
        try {
            return await evalFn();
        }
        catch (error) {
            lastError = error;
            attempt += 1;
            if (attempt >= maxAttempts) {
                break;
            }
        }
    }
    throw lastError instanceof Error ? lastError : new Error('Evaluator retry exhausted');
}

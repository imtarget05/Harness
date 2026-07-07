"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeWithTimeout = executeWithTimeout;
async function executeWithTimeout(fn, timeoutMs = 5000) {
    if (timeoutMs <= 0) {
        throw new Error('timeoutMs must be greater than zero');
    }
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Operation timed out')), timeoutMs);
        fn()
            .then((result) => {
            clearTimeout(timer);
            resolve(result);
        })
            .catch((err) => {
            clearTimeout(timer);
            reject(err);
        });
    });
}

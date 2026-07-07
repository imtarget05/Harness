"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runInSandbox = runInSandbox;
/**
 * Sandbox placeholder.
 * Executes a tool function with timeout and restricted globals.
 */
async function runInSandbox(fn, timeoutMs = 5000) {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Sandbox timeout')), timeoutMs);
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

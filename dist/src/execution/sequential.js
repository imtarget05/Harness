"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeSequential = executeSequential;
async function executeSequential(steps) {
    const results = [];
    for (const step of steps) {
        results.push(await step());
    }
    return results;
}

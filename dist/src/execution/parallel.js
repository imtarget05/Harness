"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeParallel = executeParallel;
async function executeParallel(steps) {
    return Promise.all(steps.map((step) => step()));
}

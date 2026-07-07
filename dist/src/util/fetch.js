"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveFetch = resolveFetch;
function resolveFetch(fetchImpl) {
    return fetchImpl ?? globalThis.fetch?.bind(globalThis) ?? (() => {
        throw new Error('No fetch implementation available');
    });
}

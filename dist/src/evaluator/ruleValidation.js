"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateResponse = validateResponse;
function validateResponse(response, forbiddenWords = []) {
    const normalized = response.toLowerCase();
    const violations = forbiddenWords
        .map((word) => word.trim().toLowerCase())
        .filter(Boolean)
        .filter((word) => normalized.includes(word));
    return {
        valid: violations.length === 0,
        violations,
    };
}

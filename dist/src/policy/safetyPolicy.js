"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateSafety = evaluateSafety;
/**
 * Safety policy placeholder.
 * Evaluates output text for disallowed patterns.
 */
const disallowedPatterns = [/\\b(?:kill|harm)\\b/i, /\\b(?:illegal|hack)\\b/i];
function evaluateSafety(output) {
    return !disallowedPatterns.some((regex) => regex.test(output));
}

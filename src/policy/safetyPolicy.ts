/**
 * Safety policy placeholder.
 * Evaluates output text for disallowed patterns.
 */
const disallowedPatterns = [/\\b(?:kill|harm)\\b/i, /\\b(?:illegal|hack)\\b/i];

export function evaluateSafety(output: string): boolean {
  return !disallowedPatterns.some((regex) => regex.test(output));
}
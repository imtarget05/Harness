export interface RuleValidationResult {
  valid: boolean;
  violations: string[];
}

export function validateResponse(response: string, forbiddenWords: string[] = []): RuleValidationResult {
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
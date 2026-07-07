export interface HallucinationCheckResult {
  safe: boolean;
  signals: string[];
}

export function checkHallucination(response: string): HallucinationCheckResult {
  const normalized = response.toLowerCase();
  const signals: string[] = [];

  if (normalized.includes('fiction')) {
    signals.push('fiction');
  }
  if (/\b(?:i think|maybe|probably|perhaps)\b/.test(normalized) && !/\b(?:source|citation|reference)\b/.test(normalized)) {
    signals.push('unsupported-hedging');
  }

  return {
    safe: signals.length === 0,
    signals,
  };
}
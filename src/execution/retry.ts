export async function executeWithRetry<T>(
  fn: () => Promise<T>,
  maxAttempts = 3,
  delayMs = 200
): Promise<T> {
  if (maxAttempts < 1) {
    throw new Error('maxAttempts must be at least 1');
  }

  let attempt = 0;
  let lastError: unknown;
  while (attempt < maxAttempts) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      attempt += 1;
      if (attempt >= maxAttempts) {
        break;
      }
      await new Promise((resolve) => setTimeout(resolve, Math.max(0, delayMs)));
    }
  }

  throw lastError instanceof Error ? lastError : new Error('Retry attempts exhausted');
}
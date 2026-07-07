/**
 * Simple in‑memory rate limiter.
 * Allows `maxRequests` per `windowMs` per userId.
 */
type Bucket = { count: number; reset: number };

const buckets = new Map<string, Bucket>();
const maxRequests = 60;
const windowMs = 60_000;

export function checkRateLimit(userId: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(userId);
  if (!bucket) {
    buckets.set(userId, { count: 1, reset: now + windowMs });
    return true;
  }
  if (now > bucket.reset) {
    bucket.count = 1;
    bucket.reset = now + windowMs;
    return true;
  }
  if (bucket.count < maxRequests) {
    bucket.count += 1;
    return true;
  }
  return false;
}
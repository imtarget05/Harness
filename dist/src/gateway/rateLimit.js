"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkRateLimit = checkRateLimit;
const buckets = new Map();
const maxRequests = 60;
const windowMs = 60000;
function checkRateLimit(userId) {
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

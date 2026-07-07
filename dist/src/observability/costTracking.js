"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addCost = addCost;
exports.getCost = getCost;
exports.resetCosts = resetCosts;
const costByBucket = new Map();
function addCost(amount, bucket = 'default') {
    if (!Number.isFinite(amount) || amount < 0) {
        throw new Error('Cost amount must be a non-negative finite number');
    }
    const next = (costByBucket.get(bucket) ?? 0) + amount;
    costByBucket.set(bucket, next);
    return next;
}
function getCost(bucket = 'default') {
    return costByBucket.get(bucket) ?? 0;
}
function resetCosts() {
    costByBucket.clear();
}

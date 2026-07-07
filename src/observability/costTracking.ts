const costByBucket = new Map<string, number>();

export function addCost(amount: number, bucket = 'default'): number {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error('Cost amount must be a non-negative finite number');
  }

  const next = (costByBucket.get(bucket) ?? 0) + amount;
  costByBucket.set(bucket, next);
  return next;
}

export function getCost(bucket = 'default'): number {
  return costByBucket.get(bucket) ?? 0;
}

export function resetCosts(): void {
  costByBucket.clear();
}
export interface MetricSnapshot {
  counter: Record<string, number>;
  gauge: Record<string, number>;
}

const counters = new Map<string, number>();
const gauges = new Map<string, number>();

export function incCounter(name: string, delta = 1): number {
  const next = (counters.get(name) ?? 0) + delta;
  counters.set(name, next);
  return next;
}

export function setGauge(name: string, value: number): number {
  if (!Number.isFinite(value)) {
    throw new Error('Gauge value must be finite');
  }
  gauges.set(name, value);
  return value;
}

export function observeHistogram(name: string, value: number): number {
  return setGauge(`${name}.latest`, value);
}

export function getCounter(name: string): number {
  return counters.get(name) ?? 0;
}

export function getGauge(name: string): number | undefined {
  return gauges.get(name);
}

export function snapshotMetrics(): MetricSnapshot {
  return {
    counter: Object.fromEntries(counters.entries()),
    gauge: Object.fromEntries(gauges.entries()),
  };
}
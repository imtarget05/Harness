export interface SpanRecord {
  name: string;
  startedAt: number;
  durationMs?: number;
}

const activeSpans = new Map<string, SpanRecord>();

export function startSpan(name: string): () => SpanRecord {
  const record: SpanRecord = { name, startedAt: Date.now() };
  activeSpans.set(name, record);
  return () => {
    const completed: SpanRecord = {
      ...record,
      durationMs: Date.now() - record.startedAt,
    };
    activeSpans.delete(name);
    return completed;
  };
}

export function getActiveSpans(): SpanRecord[] {
  return Array.from(activeSpans.values());
}
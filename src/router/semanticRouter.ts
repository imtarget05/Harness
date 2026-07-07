/**
 * Semantic router placeholder.
 * Uses naive keyword similarity between intent summary and plugin names.
 */
import { TaskContext, Plugin } from '../types';
import { RouteDecision } from '../types';

export function semanticRoute(context: TaskContext, plugins: Plugin[]): RouteDecision {
  const query = context.intent.summary.toLowerCase();
  let best = { agent: 'fallbackAgent', score: 0 };
  for (const p of plugins) {
    const name = p.manifest.name.toLowerCase();
    const score = similarity(query, name);
    if (score > best.score) {
      best = { agent: p.manifest.agent, score };
    }
  }
  return {
    selectedAgent: best.agent,
    explanation: `Semantic router chose ${best.agent} (score ${best.score.toFixed(2)})`,
  };
}

// simple Jaccard similarity over token sets
function similarity(a: string, b: string): number {
  const setA = new Set(a.split(/\\s+/));
  const setB = new Set(b.split(/\\s+/));
  const intersect = new Set([...setA].filter((x) => setB.has(x)));
  const union = new Set([...setA, ...setB]);
  return intersect.size / union.size;
}
/**
 * Multi‑agent router placeholder.
 * Demonstrates delegating to multiple agents and aggregating responses.
 */
import { TaskContext, RouteDecision } from '../types';
import { llmRoute } from './llmRouter';
import { ruleRoute } from './ruleRouter';

export async function multiAgentRoute(context: TaskContext): Promise<RouteDecision> {
  // Run rule router first
  const ruleDecision = ruleRoute(context);
  // Run LLM router
  const llmDecision = await llmRoute(context);
  // Simple aggregation: prefer ruleDecision if not fallback
  const chosen = ruleDecision.selectedAgent !== 'fallbackAgent' ? ruleDecision : llmDecision;
  return {
    selectedAgent: chosen.selectedAgent,
    explanation: `Multi‑agent router combined decisions: ${ruleDecision.explanation}; ${llmDecision.explanation}`,
  };
}
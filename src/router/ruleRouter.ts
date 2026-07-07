/**
 * Rule‑based router placeholder.
 * Matches intent.domain against a static rule map.
 */
import { TaskContext } from '../types';
import { RouteDecision } from '../types';

const ruleMap: Record<string, string> = {
  code: 'codeAgent',
  general: 'defaultAgent',
};

export function ruleRoute(context: TaskContext): RouteDecision {
  const agent = ruleMap[context.intent.domain] ?? 'fallbackAgent';
  return {
    selectedAgent: agent,
    explanation: `Rule router selected ${agent} for domain ${context.intent.domain}`,
  };
}
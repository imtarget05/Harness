/**
 * Model router placeholder.
 * Chooses model based on intent complexity (simulated).
 */
import { TaskContext, RouteDecision } from '../types';

export function modelRoute(context: TaskContext): RouteDecision {
  const complexity = context.intent.summary.length; // naive proxy
  const model = complexity > 100 ? 'largeModel' : 'smallModel';
  return {
    selectedAgent: model,
    explanation: `Model router selected ${model} based on intent length ${complexity}`,
  };
}
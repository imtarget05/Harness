import { Orchestrator } from '../orchestrator';

export interface ReplanResult {
  decision: Awaited<ReturnType<Orchestrator['handle']>>;
  reason: string;
}

export async function triggerReplan(input: string, reason = 'evaluation-failed'): Promise<ReplanResult> {
  const orchestrator = new Orchestrator();
  const decision = await orchestrator.handle({ input });
  return { decision, reason };
}
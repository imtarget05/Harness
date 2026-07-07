/**
 * Agent registry placeholder.
 * Registers agents and retrieves by name.
 */
import { BaseAgent } from './baseAgent';

export class AgentRegistry {
  private agents = new Map<string, BaseAgent>();

  register(agent: BaseAgent): void {
    this.agents.set(agent.name, agent);
  }

  get(name: string): BaseAgent | undefined {
    return this.agents.get(name);
  }

  list(): BaseAgent[] {
    return Array.from(this.agents.values());
  }
}
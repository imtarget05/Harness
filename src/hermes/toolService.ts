import { HermesClient } from './client';
import { hermesConfig } from '../config';
import { TaskContext, InternalTool, ToolsDecision } from '../types';

/**
 * Service to discover tools via Hermes.
 * Returns internal tool representations.
 */
export class HermesToolService {
  private client: HermesClient;

  constructor() {
    this.client = new HermesClient({ config: hermesConfig });
  }

  /**
   * Discover tools for given task context.
   * If Hermes unavailable, returns empty list.
   */
  async discoverTools(context: TaskContext): Promise<InternalTool[]> {
    try {
      const decision: ToolsDecision = await this.client.discoverTools(context);
      // Map Hermes tool identifiers to internal structure
      return decision.availableTools.map((id) => ({
        id,
        name: id,
        capabilities: [], // placeholder; could be enriched from Hermes response
      }));
    } catch (err) {
      console.warn('Hermes tool discovery failed:', err);
      return [];
    }
  }
}
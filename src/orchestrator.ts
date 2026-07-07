import { TaskRequest, TaskContext, RouteDecision } from './types';
import { CapabilityRegistry } from './services/registry/capability-registry';
import { findRoute } from './services/router/9router-adapter';
import { HermesClient } from './hermes/client';
import { detectIntent } from './intent/detection';
import { hermesConfig, HermesConfig } from './config';

import { ruleRoute } from './router/ruleRouter';
import { semanticRoute } from './router/semanticRouter';
export class Orchestrator {
  private registry: CapabilityRegistry;
  private hermesConfig: HermesConfig;

  constructor(config: { hermes: HermesConfig } = { hermes: hermesConfig }) {
    this.registry = new CapabilityRegistry();
    this.hermesConfig = config.hermes;
  }

  private buildContext(request: TaskRequest): TaskContext {
    const intent = detectIntent(request.input);
    return { intent };
  }

  public async handle(request: TaskRequest): Promise<RouteDecision> {
    const context = this.buildContext(request);

    if (this.hermesConfig.enabled) {
      console.log('Using Hermes for routing...');
      const client = new HermesClient({ config: this.hermesConfig });
      try {
        const hermesDecision = await client.route(context);
        console.log('Hermes routing decision:', hermesDecision);
        // Check confidence threshold
        if (
          typeof hermesDecision.confidence === 'number' &&
          hermesDecision.confidence >= this.hermesConfig.confidenceThreshold &&
          hermesDecision.explanation
        ) {
          console.log('Hermes decision accepted (confidence >= threshold).');
          return hermesDecision;
        }
        console.warn(
          `Hermes confidence ${hermesDecision.confidence} below threshold ${this.hermesConfig.confidenceThreshold}. Falling back.`,
        );
      } catch (error) {
        console.warn('Hermes client error, falling back to routing pipeline:', error);
      }
    }

    // Fallback chain: rule router -> semantic router -> local remote router -> default fallback
    console.log('Attempting rule router...');
    const ruleDecision = ruleRoute(context);
    if (ruleDecision && ruleDecision.explanation) {
      console.log('Rule router decision:', ruleDecision);
      return ruleDecision;
    }

    console.log('Attempting semantic router...');
    const plugins = this.registry.listAvailable();
    const semanticDecision = semanticRoute(context, plugins);
    if (semanticDecision && semanticDecision.explanation) {
      console.log('Semantic router decision:', semanticDecision);
      return semanticDecision;
    }

    console.log('Using local remote router fallback...');
    const fallbackDecision = await findRoute(context, this.registry);
    console.log('Fallback router decision:', fallbackDecision);
    return fallbackDecision;
  }
}

// Example usage (can be removed in production)
if (require.main === module) {
  const orch = new Orchestrator();
  orch.handle({ input: 'Generate a hello world app' }).catch(console.error);
}
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Orchestrator = void 0;
const capability_registry_1 = require("./services/registry/capability-registry");
const _9router_adapter_1 = require("./services/router/9router-adapter");
const client_1 = require("./hermes/client");
const detection_1 = require("./intent/detection");
const config_1 = require("./config");
const ruleRouter_1 = require("./router/ruleRouter");
const semanticRouter_1 = require("./router/semanticRouter");
class Orchestrator {
    constructor(config = { hermes: config_1.hermesConfig }) {
        this.registry = new capability_registry_1.CapabilityRegistry();
        this.hermesConfig = config.hermes;
    }
    buildContext(request) {
        const intent = (0, detection_1.detectIntent)(request.input);
        return { intent };
    }
    async handle(request) {
        const context = this.buildContext(request);
        if (this.hermesConfig.enabled) {
            console.log('Using Hermes for routing...');
            const client = new client_1.HermesClient({ config: this.hermesConfig });
            try {
                const hermesDecision = await client.route(context);
                console.log('Hermes routing decision:', hermesDecision);
                // Check confidence threshold
                if (typeof hermesDecision.confidence === 'number' &&
                    hermesDecision.confidence >= this.hermesConfig.confidenceThreshold &&
                    hermesDecision.explanation) {
                    console.log('Hermes decision accepted (confidence >= threshold).');
                    return hermesDecision;
                }
                console.warn(`Hermes confidence ${hermesDecision.confidence} below threshold ${this.hermesConfig.confidenceThreshold}. Falling back.`);
            }
            catch (error) {
                console.warn('Hermes client error, falling back to routing pipeline:', error);
            }
        }
        // Fallback chain: rule router -> semantic router -> local remote router -> default fallback
        console.log('Attempting rule router...');
        const ruleDecision = (0, ruleRouter_1.ruleRoute)(context);
        if (ruleDecision && ruleDecision.explanation) {
            console.log('Rule router decision:', ruleDecision);
            return ruleDecision;
        }
        console.log('Attempting semantic router...');
        const plugins = this.registry.listAvailable();
        const semanticDecision = (0, semanticRouter_1.semanticRoute)(context, plugins);
        if (semanticDecision && semanticDecision.explanation) {
            console.log('Semantic router decision:', semanticDecision);
            return semanticDecision;
        }
        console.log('Using local remote router fallback...');
        const fallbackDecision = await (0, _9router_adapter_1.findRoute)(context, this.registry);
        console.log('Fallback router decision:', fallbackDecision);
        return fallbackDecision;
    }
}
exports.Orchestrator = Orchestrator;
// Example usage (can be removed in production)
if (require.main === module) {
    const orch = new Orchestrator();
    orch.handle({ input: 'Generate a hello world app' }).catch(console.error);
}

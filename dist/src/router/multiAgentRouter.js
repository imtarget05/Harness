"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.multiAgentRoute = multiAgentRoute;
const llmRouter_1 = require("./llmRouter");
const ruleRouter_1 = require("./ruleRouter");
async function multiAgentRoute(context) {
    // Run rule router first
    const ruleDecision = (0, ruleRouter_1.ruleRoute)(context);
    // Run LLM router
    const llmDecision = await (0, llmRouter_1.llmRoute)(context);
    // Simple aggregation: prefer ruleDecision if not fallback
    const chosen = ruleDecision.selectedAgent !== 'fallbackAgent' ? ruleDecision : llmDecision;
    return {
        selectedAgent: chosen.selectedAgent,
        explanation: `Multi‑agent router combined decisions: ${ruleDecision.explanation}; ${llmDecision.explanation}`,
    };
}

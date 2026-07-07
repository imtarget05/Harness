"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.triggerReplan = triggerReplan;
const orchestrator_1 = require("../orchestrator");
async function triggerReplan(input, reason = 'evaluation-failed') {
    const orchestrator = new orchestrator_1.Orchestrator();
    const decision = await orchestrator.handle({ input });
    return { decision, reason };
}

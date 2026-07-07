"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.modelRoute = modelRoute;
function modelRoute(context) {
    const complexity = context.intent.summary.length; // naive proxy
    const model = complexity > 100 ? 'largeModel' : 'smallModel';
    return {
        selectedAgent: model,
        explanation: `Model router selected ${model} based on intent length ${complexity}`,
    };
}

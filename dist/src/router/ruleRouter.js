"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ruleRoute = ruleRoute;
const ruleMap = {
    code: 'codeAgent',
    general: 'defaultAgent',
};
function ruleRoute(context) {
    const agent = ruleMap[context.intent.domain] ?? 'fallbackAgent';
    return {
        selectedAgent: agent,
        explanation: `Rule router selected ${agent} for domain ${context.intent.domain}`,
    };
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeToolWithPolicy = executeToolWithPolicy;
const remote_1 = require("../mcp/remote");
const config_1 = require("../config");
const logging_1 = require("../observability/logging");
const metrics_1 = require("../observability/metrics");
const permission_1 = require("../policy/permission"); // assume permission module exists
/**
 * Executes a tool only if policy permits.
 * Falls back to error if disallowed.
 */
async function executeToolWithPolicy(tool, args) {
    // Simple permission check placeholder
    const allowed = await (0, permission_1.checkPermission)('executeTool', tool.id);
    if (!allowed) {
        throw new Error(`Permission denied for tool ${tool.id}`);
    }
    // Delegate to existing remote execution logic
    const remote = new remote_1.RemoteMcp(config_1.hermesConfig.baseUrl, config_1.hermesConfig.apiKey);
    logging_1.logger.info('Invoking remote tool via Hermes', { toolId: tool.id });
    (0, metrics_1.incCounter)('hermes_tool_invocations');
    return remote.invokeTool(tool.id, args);
}

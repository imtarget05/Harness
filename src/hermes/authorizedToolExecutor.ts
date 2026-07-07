import { InternalTool } from '../types';
import { RemoteMcp } from '../mcp/remote';
import { hermesConfig } from '../config';
import { logger } from '../observability/logging';
import { incCounter } from '../observability/metrics';
import { checkPermission } from '../policy/permission'; // assume permission module exists

/**
 * Executes a tool only if policy permits.
 * Falls back to error if disallowed.
 */
export async function executeToolWithPolicy(
  tool: InternalTool,
  args: Record<string, unknown>,
): Promise<unknown> {
  // Simple permission check placeholder
  const allowed = await checkPermission('executeTool', tool.id);
  if (!allowed) {
    throw new Error(`Permission denied for tool ${tool.id}`);
  }

  // Delegate to existing remote execution logic
  const remote = new RemoteMcp(hermesConfig.baseUrl, hermesConfig.apiKey);
  logger.info('Invoking remote tool via Hermes', { toolId: tool.id });
  incCounter('hermes_tool_invocations');
  return remote.invokeTool(tool.id, args);
}
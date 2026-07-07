/**
 * Local MCP placeholder.
 * Provides simple in‑process tool registration.
 */
import { ToolRegistry } from '../tool/registry';
import { FileSystemTool, BrowserTool, GitTool, TerminalTool, SqlTool, RestApiTool, VectorDbTool, CustomTool } from '../toolRegistry';

export function startLocalMcp(): ToolRegistry {
  const registry = new ToolRegistry();
  registry.register(new FileSystemTool());
  registry.register(new BrowserTool());
  registry.register(new GitTool());
  registry.register(new TerminalTool());
  registry.register(new SqlTool());
  registry.register(new RestApiTool());
  registry.register(new VectorDbTool());
  registry.register(new CustomTool());
  return registry;
}
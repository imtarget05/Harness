"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startLocalMcp = startLocalMcp;
/**
 * Local MCP placeholder.
 * Provides simple in‑process tool registration.
 */
const registry_1 = require("../tool/registry");
const toolRegistry_1 = require("../toolRegistry");
function startLocalMcp() {
    const registry = new registry_1.ToolRegistry();
    registry.register(new toolRegistry_1.FileSystemTool());
    registry.register(new toolRegistry_1.BrowserTool());
    registry.register(new toolRegistry_1.GitTool());
    registry.register(new toolRegistry_1.TerminalTool());
    registry.register(new toolRegistry_1.SqlTool());
    registry.register(new toolRegistry_1.RestApiTool());
    registry.register(new toolRegistry_1.VectorDbTool());
    registry.register(new toolRegistry_1.CustomTool());
    return registry;
}

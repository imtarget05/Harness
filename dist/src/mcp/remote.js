"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RemoteMcp = void 0;
const mcpClient_1 = require("../tool/mcpClient");
class RemoteMcp {
    constructor(baseUrl, apiKey) {
        this.client = new mcpClient_1.McpClient(baseUrl, apiKey);
    }
    async listTools() {
        return this.client.get('tools');
    }
    async invokeTool(toolName, args) {
        return this.client.put(`tools/${toolName}/execute`, args);
    }
}
exports.RemoteMcp = RemoteMcp;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.McpClient = void 0;
class McpClient {
    constructor(baseUrl, apiKey, fetchImpl) {
        this.baseUrl = baseUrl.replace(/\/+$/, '');
        this.apiKey = apiKey;
        const globalFetch = globalThis.fetch?.bind(globalThis);
        this.fetchImpl = fetchImpl ?? globalFetch ?? (() => {
            throw new Error('No fetch implementation available for MCP client');
        });
    }
    async get(resource) {
        const res = await this.fetchImpl(`${this.baseUrl}/${resource.replace(/^\/+/, '')}`, {
            headers: { Authorization: `Bearer ${this.apiKey}` },
        });
        if (!res.ok)
            throw new Error(`MCP GET ${resource} failed`);
        return res.json();
    }
    async put(resource, data) {
        const res = await this.fetchImpl(`${this.baseUrl}/${resource.replace(/^\/+/, '')}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${this.apiKey}`,
            },
            body: JSON.stringify(data),
        });
        if (!res.ok)
            throw new Error(`MCP PUT ${resource} failed`);
        return res.json();
    }
}
exports.McpClient = McpClient;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HarnessSDK = void 0;
class HarnessSDK {
    constructor(options = {}) {
        this.baseUrl = (options.baseUrl ?? 'http://localhost:3000').replace(/\/+$/, '');
        this.fetchImpl = options.fetchImpl ?? globalThis.fetch?.bind(globalThis) ?? (() => {
            throw new Error('No fetch implementation available for the Harness SDK');
        });
    }
    async runTask(input) {
        const response = await this.fetchImpl(`${this.baseUrl}/v1/tasks`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ input }),
        });
        if (!response.ok) {
            throw new Error(`Harness task request failed: ${response.status} ${response.statusText}`);
        }
        return response.json();
    }
}
exports.HarnessSDK = HarnessSDK;

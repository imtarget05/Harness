"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const _9router_adapter_1 = require("../src/services/router/9router-adapter");
const capability_registry_1 = require("../src/services/registry/capability-registry");
class MockResponse {
    constructor(body, status, statusText) {
        this.body = body;
        this.status = status;
        this.statusText = statusText;
    }
    get ok() {
        return this.status >= 200 && this.status < 300;
    }
    async json() {
        return JSON.parse(this.body);
    }
    async text() {
        return this.body;
    }
}
const mockDecision = {
    selectedAgent: 'MockAgent',
    selectedTools: [],
    strategy: 'default',
    confidence: 0.9,
    explanation: 'Mocked decision',
};
describe('9router remote adapter', () => {
    it('returns decision on successful API call', async () => {
        const fetchImpl = jest.fn(async () => new MockResponse(JSON.stringify(mockDecision), 200, 'OK'));
        const registry = new capability_registry_1.CapabilityRegistry(); // will discover example plugin
        const context = { intent: { summary: 'test', domain: 'example' } };
        const decision = await (0, _9router_adapter_1.findRoute)(context, registry, { fetchImpl });
        expect(decision.selectedAgent).toBe('MockAgent');
        expect(decision.confidence).toBe(0.9);
    });
    it('falls back on API error', async () => {
        const fetchImpl = jest.fn(async () => new MockResponse('Error', 500, 'Internal Server Error'));
        const registry = new capability_registry_1.CapabilityRegistry();
        const context = { intent: { summary: 'test', domain: 'example' } };
        const decision = await (0, _9router_adapter_1.findRoute)(context, registry, { fetchImpl });
        expect(decision.selectedAgent).toBe('fallback-agent');
        expect(decision.explanation).toContain('Failed to get route');
    });
});

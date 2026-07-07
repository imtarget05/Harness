import { findRoute } from '../src/services/router/9router-adapter';
import { CapabilityRegistry } from '../src/services/registry/capability-registry';
import { TaskContext } from '../src/types';

class MockResponse {
  constructor(
    private readonly body: string,
    public readonly status: number,
    public readonly statusText: string
  ) { }

  get ok(): boolean {
    return this.status >= 200 && this.status < 300;
  }

  async json(): Promise<unknown> {
    return JSON.parse(this.body);
  }

  async text(): Promise<string> {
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

    const registry = new CapabilityRegistry(); // will discover example plugin
    const context: TaskContext = { intent: { summary: 'test', domain: 'example' } };

    const decision = await findRoute(context, registry, { fetchImpl });
    expect(decision.selectedAgent).toBe('MockAgent');
    expect(decision.confidence).toBe(0.9);
  });

  it('falls back on API error', async () => {
    const fetchImpl = jest.fn(async () => new MockResponse('Error', 500, 'Internal Server Error'));

    const registry = new CapabilityRegistry();
    const context: TaskContext = { intent: { summary: 'test', domain: 'example' } };

    const decision = await findRoute(context, registry, { fetchImpl });
    expect(decision.selectedAgent).toBe('fallback-agent');
    expect(decision.explanation).toContain('Failed to get route');
  });
});
export interface HarnessSdkOptions {
  fetchImpl?: FetchLike;
  baseUrl?: string;
}

export interface FetchLikeResponse {
  ok: boolean;
  status: number;
  statusText: string;
  json(): Promise<unknown>;
  text(): Promise<string>;
}

export type FetchLike = (input: string, init?: RequestInit) => Promise<FetchLikeResponse>;

export class HarnessSDK {
  private readonly baseUrl: string;
  private readonly fetchImpl: FetchLike;

  constructor(options: HarnessSdkOptions = {}) {
    this.baseUrl = (options.baseUrl ?? 'http://localhost:3000').replace(/\/+$/, '');
    this.fetchImpl = options.fetchImpl ?? (globalThis.fetch?.bind(globalThis) as FetchLike | undefined) ?? (() => {
      throw new Error('No fetch implementation available for the Harness SDK');
    });
  }

  async runTask(input: string): Promise<unknown> {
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
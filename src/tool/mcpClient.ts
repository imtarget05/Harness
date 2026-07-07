/**
 * Generic MCP client placeholder.
 * Provides get/put operations against a remote MCP service.
 */
export interface FetchLikeResponse {
  ok: boolean;
  status: number;
  statusText: string;
  json(): Promise<unknown>;
  text(): Promise<string>;
}

export type FetchLike = (input: string, init?: RequestInit) => Promise<FetchLikeResponse>;

export class McpClient {
  private baseUrl: string;
  private apiKey: string;
  private fetchImpl: FetchLike;

  constructor(baseUrl: string, apiKey: string, fetchImpl?: FetchLike) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
    this.apiKey = apiKey;
    const globalFetch = globalThis.fetch?.bind(globalThis);
    this.fetchImpl = fetchImpl ?? (globalFetch as FetchLike | undefined) ?? (() => {
      throw new Error('No fetch implementation available for MCP client');
    });
  }

  async get(resource: string): Promise<any> {
    const res = await this.fetchImpl(`${this.baseUrl}/${resource.replace(/^\/+/, '')}`, {
      headers: { Authorization: `Bearer ${this.apiKey}` },
    });
    if (!res.ok) throw new Error(`MCP GET ${resource} failed`);
    return res.json();
  }

  async put(resource: string, data: any): Promise<any> {
    const res = await this.fetchImpl(`${this.baseUrl}/${resource.replace(/^\/+/, '')}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`MCP PUT ${resource} failed`);
    return res.json();
  }
}
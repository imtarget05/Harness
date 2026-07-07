import { VectorMemory, VectorItem } from '../memory/vectorMemory';

export interface VectorDatabaseOptions {
  endpoint?: string;
  collection?: string;
  apiKey?: string;
  fetchImpl?: FetchLike;
}

export interface FetchLikeResponse {
  ok: boolean;
  status: number;
  statusText: string;
  json(): Promise<unknown>;
  text(): Promise<string>;
}

export type FetchLike = (input: string, init?: RequestInit) => Promise<FetchLikeResponse>;

export class VectorDatabase {
  private readonly endpoint?: string;
  private readonly collection: string;
  private readonly apiKey?: string;
  private readonly fetchImpl?: FetchLike;
  private readonly fallback = new VectorMemory();

  constructor(options: VectorDatabaseOptions = {}) {
    this.endpoint = options.endpoint ?? process.env.QDRANT_URL ?? process.env.VECTOR_DB_URL;
    this.collection = options.collection ?? process.env.QDRANT_COLLECTION ?? 'harness';
    this.apiKey = options.apiKey ?? process.env.QDRANT_API_KEY;
    this.fetchImpl = options.fetchImpl ?? (globalThis.fetch?.bind(globalThis) as FetchLike | undefined);
  }

  async upsert(item: VectorItem): Promise<void> {
    if (!this.endpoint || !this.fetchImpl) {
      await this.fallback.upsert(item);
      return;
    }

    const response = await this.fetchImpl(`${this.baseUrl()}/collections/${this.collection}/points?wait=true`, {
      method: 'PUT',
      headers: this.headers(),
      body: JSON.stringify({
        points: [
          {
            id: item.id,
            vector: item.embedding,
            payload: item.metadata ?? {},
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Vector DB upsert failed: ${response.status} ${response.statusText}`);
    }
  }

  async query(embedding: number[], topK = 5): Promise<VectorItem[]> {
    if (!this.endpoint || !this.fetchImpl) {
      return this.fallback.similaritySearch(embedding, topK);
    }

    const response = await this.fetchImpl(`${this.baseUrl()}/collections/${this.collection}/points/search`, {
      method: 'POST',
      headers: this.headers(),
      body: JSON.stringify({
        vector: embedding,
        limit: topK,
        with_payload: true,
      }),
    });

    if (!response.ok) {
      throw new Error(`Vector DB query failed: ${response.status} ${response.statusText}`);
    }

    const payload = (await response.json()) as { result?: Array<{ id: string; vector?: number[]; payload?: Record<string, unknown> }> };
    return (payload.result ?? []).map((item) => ({
      id: item.id,
      embedding: item.vector ?? embedding,
      metadata: item.payload,
    }));
  }

  private baseUrl(): string {
    return this.endpoint!.replace(/\/+$/, '');
  }

  private headers(): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      ...(this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {}),
    };
  }
}
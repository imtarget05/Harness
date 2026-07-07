"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VectorDatabase = void 0;
const vectorMemory_1 = require("../memory/vectorMemory");
class VectorDatabase {
    constructor(options = {}) {
        this.fallback = new vectorMemory_1.VectorMemory();
        this.endpoint = options.endpoint ?? process.env.QDRANT_URL ?? process.env.VECTOR_DB_URL;
        this.collection = options.collection ?? process.env.QDRANT_COLLECTION ?? 'harness';
        this.apiKey = options.apiKey ?? process.env.QDRANT_API_KEY;
        this.fetchImpl = options.fetchImpl ?? globalThis.fetch?.bind(globalThis);
    }
    async upsert(item) {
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
    async query(embedding, topK = 5) {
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
        const payload = (await response.json());
        return (payload.result ?? []).map((item) => ({
            id: item.id,
            embedding: item.vector ?? embedding,
            metadata: item.payload,
        }));
    }
    baseUrl() {
        return this.endpoint.replace(/\/+$/, '');
    }
    headers() {
        return {
            'Content-Type': 'application/json',
            ...(this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {}),
        };
    }
}
exports.VectorDatabase = VectorDatabase;

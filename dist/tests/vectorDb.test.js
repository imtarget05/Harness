"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vectorDb_1 = require("../src/storage/vectorDb");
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
describe('VectorDatabase', () => {
    it('falls back to in-memory storage when no endpoint is configured', async () => {
        const db = new vectorDb_1.VectorDatabase({ fetchImpl: undefined });
        await db.upsert({ id: 'a', embedding: [1, 0, 0], metadata: { label: 'a' } });
        const results = await db.query([1, 0, 0], 1);
        expect(results[0].id).toBe('a');
    });
    it('calls a remote vector service when configured', async () => {
        const fetchImpl = jest.fn(async (url) => {
            if (url.includes('/points/search')) {
                return new MockResponse(JSON.stringify({ result: [{ id: 'remote-1', vector: [1, 0], payload: { label: 'remote' } }] }), 200, 'OK');
            }
            return new MockResponse(JSON.stringify({ result: true }), 200, 'OK');
        });
        const db = new vectorDb_1.VectorDatabase({ endpoint: 'https://qdrant.example.com', fetchImpl: fetchImpl });
        await db.upsert({ id: 'remote-1', embedding: [1, 0], metadata: { label: 'remote' } });
        const results = await db.query([1, 0], 1);
        expect(fetchImpl).toHaveBeenCalled();
        expect(results[0].id).toBe('remote-1');
    });
});

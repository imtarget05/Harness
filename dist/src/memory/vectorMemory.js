"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VectorMemory = void 0;
class VectorMemory {
    constructor() {
        this.items = [];
    }
    async upsert(item) {
        assertEmbedding(item.embedding);
        const index = this.items.findIndex((i) => i.id === item.id);
        if (index >= 0)
            this.items[index] = item;
        else
            this.items.push(item);
    }
    async similaritySearch(query, topK = 5) {
        assertEmbedding(query);
        const scores = this.items.map((item) => ({
            item,
            score: cosineSimilarity(query, item.embedding),
        }));
        scores.sort((a, b) => b.score - a.score);
        return scores.slice(0, topK).map((s) => s.item);
    }
}
exports.VectorMemory = VectorMemory;
function cosineSimilarity(a, b) {
    if (a.length !== b.length || a.length === 0) {
        return 0;
    }
    let dot = 0, normA = 0, normB = 0;
    for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
    }
    const denominator = Math.sqrt(normA) * Math.sqrt(normB);
    return denominator === 0 ? 0 : dot / denominator;
}
function assertEmbedding(values) {
    if (!Array.isArray(values) || values.length === 0) {
        throw new Error('Embedding must be a non-empty numeric vector');
    }
    for (const value of values) {
        if (typeof value !== 'number' || Number.isNaN(value) || !Number.isFinite(value)) {
            throw new Error('Embedding values must be finite numbers');
        }
    }
}

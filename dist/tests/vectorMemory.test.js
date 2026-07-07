"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vectorMemory_1 = require("../src/memory/vectorMemory");
describe('VectorMemory', () => {
    it('stores vectors and returns similarity-ranked results', async () => {
        const memory = new vectorMemory_1.VectorMemory();
        await memory.upsert({ id: 'a', embedding: [1, 0, 0] });
        await memory.upsert({ id: 'b', embedding: [0, 1, 0] });
        const results = await memory.similaritySearch([1, 0, 0], 1);
        expect(results[0].id).toBe('a');
    });
    it('rejects invalid vectors', async () => {
        const memory = new vectorMemory_1.VectorMemory();
        await expect(memory.upsert({ id: 'bad', embedding: [] })).rejects.toThrow('Embedding must be a non-empty numeric vector');
    });
});

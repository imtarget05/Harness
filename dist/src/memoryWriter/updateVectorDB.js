"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.upsertVector = upsertVector;
const vectorMemory_1 = require("../memory/vectorMemory");
const node_crypto_1 = require("node:crypto");
async function upsertVector(itemId, text) {
    const embedding = await embedText(text);
    const vm = new vectorMemory_1.VectorMemory();
    await vm.upsert({ id: itemId, embedding });
}
async function embedText(_text) {
    const dim = 128;
    const digest = (0, node_crypto_1.createHash)('sha256').update(_text).digest();
    return Array.from({ length: dim }, (_, index) => digest[index % digest.length] / 255);
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LongTermMemory = void 0;
/**
 * Long‑term memory placeholder.
 * In real implementation would connect to vector DB or document store.
 */
class LongTermMemory {
    async store(key, data) {
        // stub: no persistence
        console.log(`Storing ${key} in long‑term memory (stub)`);
    }
    async retrieve(key) {
        // stub: always return null
        console.log(`Retrieving ${key} from long‑term memory (stub)`);
        return null;
    }
}
exports.LongTermMemory = LongTermMemory;

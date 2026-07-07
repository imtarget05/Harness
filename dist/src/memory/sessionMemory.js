"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionMemory = void 0;
/**
 * Session memory placeholder.
 * Stores transient key‑value pairs for a single session.
 */
class SessionMemory {
    constructor() {
        this.store = {};
    }
    get(key) {
        return this.store[key];
    }
    set(key, value) {
        this.store[key] = value;
    }
}
exports.SessionMemory = SessionMemory;

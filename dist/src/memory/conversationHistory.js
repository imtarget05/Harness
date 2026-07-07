"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConversationHistory = void 0;
class ConversationHistory {
    constructor() {
        this.history = [];
    }
    add(message) {
        this.history.push(message);
    }
    getAll() {
        return [...this.history];
    }
}
exports.ConversationHistory = ConversationHistory;

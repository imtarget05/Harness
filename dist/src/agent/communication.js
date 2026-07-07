"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageBus = void 0;
class MessageBus {
    constructor() {
        this.listeners = new Map();
    }
    register(agentName, handler) {
        this.listeners.set(agentName, handler);
    }
    send(msg) {
        const handler = this.listeners.get(msg.to);
        if (handler)
            handler(msg);
    }
}
exports.MessageBus = MessageBus;

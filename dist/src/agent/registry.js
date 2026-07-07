"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgentRegistry = void 0;
class AgentRegistry {
    constructor() {
        this.agents = new Map();
    }
    register(agent) {
        this.agents.set(agent.name, agent);
    }
    get(name) {
        return this.agents.get(name);
    }
    list() {
        return Array.from(this.agents.values());
    }
}
exports.AgentRegistry = AgentRegistry;

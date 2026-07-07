"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseAgent = void 0;
class BaseAgent {
    async init() {
        console.log(`${this.name} init`);
    }
    async execute(task) {
        console.log(`${this.name} executing task`);
        return task;
    }
    async shutdown() {
        console.log(`${this.name} shutdown`);
    }
}
exports.BaseAgent = BaseAgent;

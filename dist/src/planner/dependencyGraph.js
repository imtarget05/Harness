"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DependencyGraph = void 0;
class DependencyGraph {
    constructor() {
        this.nodes = new Map();
    }
    addNode(node) {
        if (!node.id || !node.description) {
            throw new Error('Task node requires id and description');
        }
        this.nodes.set(node.id, node);
    }
    getExecutionOrder() {
        const visited = new Set();
        const visiting = new Set();
        const order = [];
        const visit = (nodeId) => {
            if (visited.has(nodeId)) {
                return;
            }
            if (visiting.has(nodeId)) {
                throw new Error(`Circular dependency detected at ${nodeId}`);
            }
            const node = this.nodes.get(nodeId);
            if (!node) {
                throw new Error(`Unknown node ${nodeId}`);
            }
            visiting.add(nodeId);
            for (const dependency of node.dependsOn ?? []) {
                visit(dependency);
            }
            visiting.delete(nodeId);
            visited.add(nodeId);
            order.push(nodeId);
        };
        for (const nodeId of this.nodes.keys()) {
            visit(nodeId);
        }
        return order;
    }
}
exports.DependencyGraph = DependencyGraph;

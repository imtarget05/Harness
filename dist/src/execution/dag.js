"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeDag = executeDag;
async function executeDag(nodes) {
    const results = {};
    const nodeMap = new Map(nodes.map((node) => [node.id, node]));
    const pending = new Set(nodes.map((n) => n.id));
    while (pending.size > 0) {
        let progress = false;
        for (const node of nodes) {
            if (!pending.has(node.id))
                continue;
            const deps = node.dependsOn ?? [];
            if (deps.every((d) => Object.prototype.hasOwnProperty.call(results, d))) {
                results[node.id] = await node.run();
                pending.delete(node.id);
                progress = true;
            }
        }
        if (!progress)
            throw new Error('Circular dependency detected in DAG');
    }
    for (const node of nodeMap.values()) {
        for (const dependency of node.dependsOn ?? []) {
            if (!nodeMap.has(dependency)) {
                throw new Error(`Unknown dependency ${dependency} for node ${node.id}`);
            }
        }
    }
    return results;
}

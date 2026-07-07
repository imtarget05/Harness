"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.semanticRoute = semanticRoute;
function semanticRoute(context, plugins) {
    const query = context.intent.summary.toLowerCase();
    let best = { agent: 'fallbackAgent', score: 0 };
    for (const p of plugins) {
        const name = p.manifest.name.toLowerCase();
        const score = similarity(query, name);
        if (score > best.score) {
            best = { agent: p.manifest.agent, score };
        }
    }
    return {
        selectedAgent: best.agent,
        explanation: `Semantic router chose ${best.agent} (score ${best.score.toFixed(2)})`,
    };
}
// simple Jaccard similarity over token sets
function similarity(a, b) {
    const setA = new Set(a.split(/\\s+/));
    const setB = new Set(b.split(/\\s+/));
    const intersect = new Set([...setA].filter((x) => setB.has(x)));
    const union = new Set([...setA, ...setB]);
    return intersect.size / union.size;
}

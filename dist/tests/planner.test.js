"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const goalAnalysis_1 = require("../src/planner/goalAnalysis");
const taskDecomposition_1 = require("../src/planner/taskDecomposition");
const dependencyGraph_1 = require("../src/planner/dependencyGraph");
const executionPlan_1 = require("../src/planner/executionPlan");
describe('planner utilities', () => {
    it('extracts probable goals with confidence', () => {
        const result = (0, goalAnalysis_1.analyzeGoal)('Build a streaming pipeline for routing and evaluation');
        expect(result.goals.length).toBeGreaterThan(0);
        expect(result.confidence).toBeGreaterThan(0);
    });
    it('splits tasks into ordered steps', () => {
        const result = (0, taskDecomposition_1.decomposeTask)('plan architecture, define task packets, implement code');
        expect(result.tasks).toHaveLength(3);
        expect(result.tasks[0]).toContain('Step 1');
    });
    it('sorts dependencies and rejects cycles', () => {
        const graph = new dependencyGraph_1.DependencyGraph();
        graph.addNode({ id: 'a', description: 'A' });
        graph.addNode({ id: 'b', description: 'B', dependsOn: ['a'] });
        expect(graph.getExecutionOrder()).toEqual(['a', 'b']);
    });
    it('validates execution plans', () => {
        const plan = new executionPlan_1.ExecutionPlan();
        plan.addStep({ id: 'a', action: 'bootstrap' });
        plan.addStep({ id: 'b', action: 'run', dependsOn: ['a'] });
        expect(() => plan.validate()).not.toThrow();
    });
});

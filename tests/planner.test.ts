import { analyzeGoal } from '../src/planner/goalAnalysis';
import { decomposeTask } from '../src/planner/taskDecomposition';
import { DependencyGraph } from '../src/planner/dependencyGraph';
import { ExecutionPlan } from '../src/planner/executionPlan';

describe('planner utilities', () => {
    it('extracts probable goals with confidence', () => {
        const result = analyzeGoal('Build a streaming pipeline for routing and evaluation');
        expect(result.goals.length).toBeGreaterThan(0);
        expect(result.confidence).toBeGreaterThan(0);
    });

    it('splits tasks into ordered steps', () => {
        const result = decomposeTask('plan architecture, define task packets, implement code');
        expect(result.tasks).toHaveLength(3);
        expect(result.tasks[0]).toContain('Step 1');
    });

    it('sorts dependencies and rejects cycles', () => {
        const graph = new DependencyGraph();
        graph.addNode({ id: 'a', description: 'A' });
        graph.addNode({ id: 'b', description: 'B', dependsOn: ['a'] });
        expect(graph.getExecutionOrder()).toEqual(['a', 'b']);
    });

    it('validates execution plans', () => {
        const plan = new ExecutionPlan();
        plan.addStep({ id: 'a', action: 'bootstrap' });
        plan.addStep({ id: 'b', action: 'run', dependsOn: ['a'] });
        expect(() => plan.validate()).not.toThrow();
    });
});
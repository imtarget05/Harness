"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequential_1 = require("../src/execution/sequential");
const parallel_1 = require("../src/execution/parallel");
const retry_1 = require("../src/execution/retry");
const timeout_1 = require("../src/execution/timeout");
const dag_1 = require("../src/execution/dag");
const stateMachine_1 = require("../src/execution/stateMachine");
describe('execution primitives', () => {
    it('runs sequential steps in order', async () => {
        const result = await (0, sequential_1.executeSequential)([
            async () => 'a',
            async () => 'b',
        ]);
        expect(result).toEqual(['a', 'b']);
    });
    it('runs parallel steps', async () => {
        const result = await (0, parallel_1.executeParallel)([
            async () => 'a',
            async () => 'b',
        ]);
        expect(result.sort()).toEqual(['a', 'b']);
    });
    it('retries failing steps', async () => {
        let attempts = 0;
        const result = await (0, retry_1.executeWithRetry)(async () => {
            attempts += 1;
            if (attempts < 2) {
                throw new Error('retry');
            }
            return 'ok';
        }, 3, 0);
        expect(result).toBe('ok');
        expect(attempts).toBe(2);
    });
    it('enforces timeouts', async () => {
        await expect((0, timeout_1.executeWithTimeout)(() => new Promise((resolve) => setTimeout(() => resolve('slow'), 20)), 5)).rejects.toThrow('Operation timed out');
    });
    it('runs DAG nodes with dependencies', async () => {
        const result = await (0, dag_1.executeDag)([
            { id: 'a', run: async () => 'a' },
            { id: 'b', dependsOn: ['a'], run: async () => 'b' },
        ]);
        expect(result).toEqual({ a: 'a', b: 'b' });
    });
    it('detects loops in the state machine', async () => {
        const machine = new stateMachine_1.StateMachine();
        machine.addState({ name: 'a', transition: async () => 'a' });
        await expect(machine.start('a')).rejects.toThrow('State machine loop detected');
    });
});

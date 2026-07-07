import { executeSequential } from '../src/execution/sequential';
import { executeParallel } from '../src/execution/parallel';
import { executeWithRetry } from '../src/execution/retry';
import { executeWithTimeout } from '../src/execution/timeout';
import { executeDag } from '../src/execution/dag';
import { StateMachine } from '../src/execution/stateMachine';

describe('execution primitives', () => {
    it('runs sequential steps in order', async () => {
        const result = await executeSequential([
            async () => 'a',
            async () => 'b',
        ]);
        expect(result).toEqual(['a', 'b']);
    });

    it('runs parallel steps', async () => {
        const result = await executeParallel([
            async () => 'a',
            async () => 'b',
        ]);
        expect(result.sort()).toEqual(['a', 'b']);
    });

    it('retries failing steps', async () => {
        let attempts = 0;
        const result = await executeWithRetry(async () => {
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
        await expect(executeWithTimeout(() => new Promise((resolve) => setTimeout(() => resolve('slow'), 20)), 5)).rejects.toThrow('Operation timed out');
    });

    it('runs DAG nodes with dependencies', async () => {
        const result = await executeDag([
            { id: 'a', run: async () => 'a' },
            { id: 'b', dependsOn: ['a'], run: async () => 'b' },
        ]);

        expect(result).toEqual({ a: 'a', b: 'b' });
    });

    it('detects loops in the state machine', async () => {
        const machine = new StateMachine();
        machine.addState({ name: 'a', transition: async () => 'a' });
        await expect(machine.start('a')).rejects.toThrow('State machine loop detected');
    });
});